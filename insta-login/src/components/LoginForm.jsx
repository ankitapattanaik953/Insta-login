import { useState } from "react";
import InputField from "./InputField";
import instagramLogo from "../assets/instagram-logo.png";
import "../styles/form.css";

const LoginForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="login-card">
      {/* Instagram Logo */}
      <img
        src={instagramLogo}
        alt="Instagram"
        className="instagram-logo"
      />

      {/* Email / Username */}
      <InputField
        type="text"
        label="Phone number, username, or email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      {/* Password with Show / Hide */}
      <div className="password-wrapper">
        <InputField
          type={showPassword ? "text" : "password"}
          label="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {password && (
          <span
            className="toggle-password"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? "Hide" : "Show"}
          </span>
        )}
      </div>

      {/* Login Button */}
      <button
        className="login-btn"
        disabled={!email || !password}
      >
        Log in
      </button>

      {/* Divider */}
      <div className="divider">
        <span></span>
        <p>OR</p>
        <span></span>
      </div>

      {/* Facebook login */}
      <p className="fb-login">Log in with Facebook</p>

      {/* Forgot password */}
      <p className="forgot">Forgot password?</p>

      {/* Sign up */}
      <div className="signup-box">
        <p>
          Don’t have an account? <span>Sign up</span>
        </p>
      </div>
    </div>
  );
};

export default LoginForm;
