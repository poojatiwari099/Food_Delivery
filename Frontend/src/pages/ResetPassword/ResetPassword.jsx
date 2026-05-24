import React, { useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { StoreContext } from '../../context/StoreContext';
import { Eye, EyeOff, Lock } from 'lucide-react';
import './ResetPassword.css';

const ResetPassword = () => {
  const { token } = useParams();
  const { url } = useContext(StoreContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    password: '',
    confirmPassword: ''
  });
  const [showPass, setShowPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.password || !formData.confirmPassword) {
      return toast.error("Please fill in all fields");
    }

    if (formData.password !== formData.confirmPassword) {
      return toast.error("Passwords do not match");
    }

    if (formData.password.length < 8) {
      return toast.error("Password must be at least 8 characters long");
    }

    setLoading(true);
    try {
      const response = await axios.post(`${url}/api/user/reset-password/${token}`, {
        password: formData.password,
        confirmPassword: formData.confirmPassword
      });

      if (response.data.success) {
        toast.success(response.data.message || "Password reset successful!");
        setTimeout(() => {
          navigate('/');
        }, 3000);
      } else {
        toast.error(response.data.message || "Invalid or expired token");
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to reset password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="reset-password-page animate-fade-in">
      <div className="reset-password-card">
        <div className="reset-header">
          <div className="icon-wrapper">
            <Lock size={28} className="lock-icon" />
          </div>
          <h2>Reset Password</h2>
          <p>Create a secure new password for your account</p>
        </div>

        <form onSubmit={handleSubmit} className="reset-form">
          <div className="form-group">
            <label>New Password</label>
            <div className="reset-input-wrapper">
              <input
                type={showPass ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter at least 8 characters"
                required
              />
              <span className="reset-eye-icon" onClick={() => setShowPass(!showPass)}>
                {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
              </span>
            </div>
          </div>

          <div className="form-group">
            <label>Confirm New Password</label>
            <div className="reset-input-wrapper">
              <input
                type={showConfirmPass ? "text" : "password"}
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Re-enter your new password"
                required
              />
              <span className="reset-eye-icon" onClick={() => setShowConfirmPass(!showConfirmPass)}>
                {showConfirmPass ? <EyeOff size={18} /> : <Eye size={18} />}
              </span>
            </div>
          </div>

          <button type="submit" disabled={loading} className="reset-btn">
            {loading ? "Resetting..." : "Update Password"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ResetPassword;
