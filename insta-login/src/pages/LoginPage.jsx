import LoginForm from "../components/LoginForm";
import phoneMockup from "../assets/phone-mockup.png";
import Footer from "../components/Footer";
import "../styles/login.css";
import "../styles/responsive.css";
import "../styles/instagram-polish.css";

const LoginPage = () => {
  return (
    <div className="login-page">
      {/* Left Phone Mockup */}
      <div className="phone-section">
        <img
          src={phoneMockup}
          alt="Instagram phone preview"
          className="phone-image"
        />
      </div>

      {/* Right Login Form */}
      <div className="form-section">
        <LoginForm />
        <Footer />
      </div>
      
      
    </div>
    
  );
};

export default LoginPage;
