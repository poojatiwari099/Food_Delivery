import userModel from "../models/userModels.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import validator from "validator";
import dotenv from "dotenv";
import fs from "fs";
import crypto from "crypto";
import nodemailer from "nodemailer";

// login user
const loginUser = async (req, res) => {

  const { email, password } = req.body;
  try {
    const user = await userModel.findOne({ email });
    if (!user) {
      return res.send({ success: false, message: "user not found" });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.send({ success: false, message: "invalid credentials" });
    }

    const token = generateToken(user._id);
    res.send({ success: true, message: "login successful", token: token });
  } catch (error) {
    console.log(error);
    res.send({ success: false, message: "error in login" });

  }
};

//generate token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET );
};

//resgister user
const registerUser = async (req, res) => {

  const { name, email, password } = req.body;

  try {
    //checking is user already exists
    const exists = await userModel.findOne({ email });
    if (exists) {
      return res.send({ success: false, message: "user already exists" });
    }

    //validating email format & strong password

    if (!validator.isEmail(email)) {
      return res.send({
        success: false,
        message: "please enter a valid email",
      });
    }
    if (!validator.isLength(password, { min: 8 })) {
      return res.send({
        success: false,
        message: "please enter a strong password",
      });
    }

    //hashing user password

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new userModel({
      name: name,
      email: email,
      password: hashedPassword,
    });
    const user = await newUser.save();
    const token = generateToken(user._id);
    res.send({
      success: true,
      message: "user registered successfully",
      token: token,
    });
  } catch (error) {
    console.log(error);
    res.send({ success: false, message: "error in registering user" });
  }
};

const getUserProfile = async (req, res) => {
  try {
    const user = await userModel.findById(req.user.id).select("-password");
    if (!user) {
      return res.send({ success: false, message: "User not found" });
    }
    res.send({ success: true, user });
  } catch (error) {
    console.log(error);
    res.send({ success: false, message: "Error in fetching profile" });
  }
};

const updateProfilePicture = async (req, res) => {
  try {
    const userId = req.user.id;
    const image_filename = `${req.file.filename}`;

    const user = await userModel.findById(userId);
    if (user.image) {
      // Delete old image if it exists
      fs.unlink(`uploads/${user.image}`, () => {});
    }

    await userModel.findByIdAndUpdate(userId, { image: image_filename });
    res.send({ success: true, message: "Profile picture updated", image: image_filename });
  } catch (error) {
    console.log(error);
    res.send({ success: false, message: "Error in updating profile picture" });
  }
};

const updateDetails = async (req, res) => {
  try {
    const { name, phone, address, city, pincode } = req.body;
    const userId = req.user.id;

    await userModel.findByIdAndUpdate(userId, { name, phone, address, city, pincode });
    res.send({ success: true, message: "Profile details updated" });
  } catch (error) {
    console.log(error);
    res.send({ success: false, message: "Error in updating details" });
  }
};

const updateSettings = async (req, res) => {
  try {
    const { email, password, currentPassword } = req.body;
    const userId = req.user.id;

    const user = await userModel.findById(userId);
    
    if (email && email !== user.email) {
      const exists = await userModel.findOne({ email });
      if (exists) return res.send({ success: false, message: "Email already in use" });
      user.email = email;
    }

    if (password) {
      if (!currentPassword) return res.send({ success: false, message: "Current password required to change password" });
      const isMatch = await bcrypt.compare(currentPassword, user.password);
      if (!isMatch) return res.send({ success: false, message: "Incorrect current password" });
      
      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(password, salt);
    }

    await user.save();
    res.send({ success: true, message: "Account settings updated" });
  } catch (error) {
    console.log(error);
    res.send({ success: false, message: "Error updating settings" });
  }
};

export { loginUser, registerUser, getUserProfile, updateProfilePicture, updateDetails, updateSettings };

// Change Password (from profile settings page)
const changePassword = async (req, res) => {
  const { currentPassword, newPassword, confirmPassword } = req.body;

  try {
    if (!currentPassword || !newPassword || !confirmPassword) {
      return res.send({ success: false, message: "Please fill all password fields" });
    }

    if (newPassword !== confirmPassword) {
      return res.send({ success: false, message: "New passwords do not match" });
    }

    if (!validator.isLength(newPassword, { min: 8 })) {
      return res.send({ success: false, message: "New password must be at least 8 characters long" });
    }

    const user = await userModel.findById(req.user.id);
    if (!user) {
      return res.send({ success: false, message: "User not found" });
    }

    // Verify current password
    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      return res.send({ success: false, message: "Incorrect current password" });
    }

    // Hash the new password securely
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    user.password = hashedPassword;
    await user.save();

    res.send({ success: true, message: "Password updated successfully" });
  } catch (error) {
    console.error("Error in changePassword:", error);
    res.send({ success: false, message: "Error changing password" });
  }
};

// Forgot Password (send email with reset token link)
const forgotPassword = async (req, res) => {
  const { email } = req.body;

  try {
    if (!email) {
      return res.send({ success: false, message: "Please provide an email address" });
    }

    const user = await userModel.findOne({ email });
    if (!user) {
      return res.send({ success: false, message: "No user found with that email" });
    }

    // Generate secure password reset token
    const resetToken = crypto.randomBytes(32).toString("hex");

    // Hash token and save to database
    const hashedToken = crypto.createHash("sha256").update(resetToken).digest("hex");
    user.resetPasswordToken = hashedToken;
    user.resetPasswordExpire = Date.now() + 15 * 60 * 1000; // 15 minutes validity

    await user.save();

    // Create reset URL
    const resetUrl = `${process.env.FRONTEND_URL || 'http://localhost:5173'}/reset-password/${resetToken}`;

    // Mail Message HTML Template
    const message = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e4e7eb; border-radius: 12px; background-color: #ffffff;">
        <h2 style="color: #ff4c24; text-align: center;">Password Reset Request</h2>
        <p>Hello,</p>
        <p>We received a request to reset the password for your Food Delivery account.</p>
        <p>Please click on the button below to reset your password. This link is valid for <strong>15 minutes</strong>.</p>
        <div style="text-align: center; margin: 30px 0;">
          <a href="${resetUrl}" style="background-color: #ff4c24; color: #ffffff; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold; display: inline-block;">Reset Password</a>
        </div>
        <p>If the button doesn't work, copy and paste the following link into your browser:</p>
        <p style="word-break: break-all; color: #ff4c24;"><a href="${resetUrl}" style="color: #ff4c24;">${resetUrl}</a></p>
        <hr style="border: 0; border-top: 1px solid #e4e7eb; margin: 30px 0;" />
        <p style="font-size: 12px; color: #707b8b;">If you did not request a password reset, please ignore this email.</p>
      </div>
    `;

    // Configure transporter
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: parseInt(process.env.SMTP_PORT) || 587,
      secure: false, 
      auth: {
        user: process.env.SMTP_MAIL || "test@gmail.com",
        pass: process.env.SMTP_APP_PASS || "your_app_password",
      },
    });

    try {
      await transporter.sendMail({
        from: `"Food Delivery Support" <${process.env.SMTP_MAIL || "support@fooddelivery.com"}>`,
        to: user.email,
        subject: "Password Reset Request",
        html: message,
      });

      res.send({ success: true, message: "Password reset link sent to your email" });
    } catch (mailError) {
      console.error("Nodemailer Mail Error:", mailError);
      
      // Fallback logging for easy local development testing
      console.log("\n==================================================");
      console.log("DEVELOPMENT RESET LINK FOR TESTING:");
      console.log(resetUrl);
      console.log("==================================================\n");

      res.send({ 
        success: true, 
        message: "Email sending failed, but reset link logged to console for development! Link: " + resetUrl,
        devResetUrl: resetUrl 
      });
    }

  } catch (error) {
    console.error("Error in forgotPassword:", error);
    res.send({ success: false, message: "Error in forgot password request" });
  }
};

// Reset Password (process token and update password)
const resetPassword = async (req, res) => {
  const { token } = req.params;
  const { password, confirmPassword } = req.body;

  try {
    if (!password || !confirmPassword) {
      return res.send({ success: false, message: "Please provide all password fields" });
    }

    if (password !== confirmPassword) {
      return res.send({ success: false, message: "Passwords do not match" });
    }

    if (!validator.isLength(password, { min: 8 })) {
      return res.send({ success: false, message: "Password must be at least 8 characters long" });
    }

    // Hash token received to match stored hash
    const hashedToken = crypto.createHash("sha256").update(token).digest("hex");

    // Find user with matching token and unexpired validity
    const user = await userModel.findOne({
      resetPasswordToken: hashedToken,
      resetPasswordExpire: { $gt: Date.now() },
    });

    if (!user) {
      return res.send({ success: false, message: "Invalid or expired password reset token" });
    }

    // Hash the new password securely
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    user.password = hashedPassword;
    // Clear token fields
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;

    await user.save();

    res.send({ success: true, message: "Password reset successful! You can now log in." });
  } catch (error) {
    console.error("Error in resetPassword:", error);
    res.send({ success: false, message: "Error in resetting password" });
  }
};

export { changePassword, forgotPassword, resetPassword };
