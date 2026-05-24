import React, { useState, useContext } from "react";
import assets from "../../assets/assets";
import axios from "axios";
import "./LoginPopup.css";
import { StoreContext } from "../../context/StoreContext";
import { Eye, EyeOff } from "lucide-react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const LoginPopup = ({ setShowLogin }) => {
  const navigate = useNavigate();

  const { url, setToken } = useContext(StoreContext);

  const [currState, setCurrState] = useState("Login");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const onhandleChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setData({ ...data, [name]: value });
  };

  const onlogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    let newUrl = url;

    if (currState === "Login") {
      newUrl += "/api/user/login";
    } else {
      newUrl += "/api/user/register";
    }

    try {
      const response = await axios.post(newUrl, data);

      if (response.data.success) {
        setToken(response.data.token);
        localStorage.setItem("token", response.data.token);
        setShowLogin(false);
        toast.success(response.data.message || "Welcome back!");
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("Authentication failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-popup">
      <form onSubmit={onlogin} className="login-popup-container">
        
        <div className="login-popup-title">
          <h2>{currState}</h2>
          <img
            onClick={() => setShowLogin(false)}
            src={assets.x}
            alt="close"
          />
        </div>

        <div className="login-popup-inputs">

          {/* ✅ Name field only in Sign Up */}
          {currState === "Sign Up" && (
            <input
              name="name"
              onChange={onhandleChange}
              value={data.name}
              type="text"
              placeholder="Your name"
              required
            />
          )}

          <input
            name="email"
            onChange={onhandleChange}
            value={data.email}
            type="email"
            placeholder="Your email"
            required
          />

          <div className="password-input-container">
            <input
              name="password"
              onChange={onhandleChange}
              value={data.password}
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              required
            />
            <span
              className="password-toggle-icon"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </span>
          </div>

          {currState === "Login" && (
            <div style={{ textAlign: "right", marginTop: "-10px" }}>
              <span 
                style={{ color: "#ff6b6b", cursor: "pointer", fontSize: "14px", fontWeight: "500" }} 
                onClick={() => { setShowLogin(false); navigate('/forgot-password'); }}
              >
                Forgot Password?
              </span>
            </div>
          )}
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Processing..." : currState === "Sign Up" ? "Create Account" : "Login"}
        </button>

        <div className="login-popup-condition">
          <input type="checkbox" required />
          <p>
            By continuing, I agree to the terms of use & privacy policy.
          </p>
        </div>

        {/* Toggle */}
        {currState === "Login" ? (
          <p>
            Create a new account?
            <span onClick={() => setCurrState("Sign Up")}>
              {" "}Click here
            </span>
          </p>
        ) : currState === "Forgot Password" ? (
          <p>
            Remember your password?
            <span onClick={() => setCurrState("Login")}>
              {" "}Login here
            </span>
          </p>
        ) : (
          <p>
            Already have an account?
            <span onClick={() => setCurrState("Login")}>
              {" "}Login here
            </span>
          </p>
        )}
      </form>
    </div>
  );
};

export default LoginPopup;