import React, { useState, useContext } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { StoreContext } from '../../context/StoreContext';
import { Mail } from 'lucide-react';
import './ForgotPassword.css';

const ForgotPassword = () => {
  const { url } = useContext(StoreContext);
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email) {
      return toast.error("Please enter your email address");
    }

    setLoading(true);
    try {
      const response = await axios.post(`${url}/api/user/forgot-password`, { email });

      if (response.data.success) {
        toast.success(response.data.message || "Password reset link sent to your email");
        setEmail('');
      } else {
        toast.error(response.data.message || "Something went wrong");
      }
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Failed to send reset link");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="forgot-password-page animate-fade-in">
      <div className="forgot-password-card">
        <div className="forgot-header">
          <div className="icon-wrapper">
            <Mail size={28} className="mail-icon" />
          </div>
          <h2>Forgot Password</h2>
          <p>Enter your email address and we'll send you a link to reset your password.</p>
        </div>

        <form onSubmit={handleSubmit} className="forgot-form">
          <div className="form-group">
            <label>Email Address</label>
            <div className="forgot-input-wrapper">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your registered email"
                required
              />
            </div>
          </div>

          <button type="submit" disabled={loading} className="forgot-btn">
            {loading ? "Sending..." : "Send Reset Link"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ForgotPassword;
