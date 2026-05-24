import jwt from "jsonwebtoken";

// Admin Login Controller
// Credentials are stored in .env — NO database lookup needed
const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Compare with fixed admin credentials from .env
    if (
      email !== process.env.ADMIN_EMAIL ||
      password !== process.env.ADMIN_PASSWORD
    ) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // Generate JWT token valid for 7 days
    const token = jwt.sign(
      { role: "admin", email },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      success: true,
      message: "Login successful",
      token,
    });
  } catch (error) {
    console.error("Admin login error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export { adminLogin };
