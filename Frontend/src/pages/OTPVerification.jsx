// src/pages/OTPVerification.jsx
import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export default function OTPVerification() {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { verifyOTP } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const email = location.state?.email || '';

  const handleChange = (element, index) => {
    if (isNaN(element.value)) return false;
    
    const newOtp = [...otp];
    newOtp[index] = element.value;
    setOtp(newOtp);
    
    // Focus next input
    if (element.nextSibling && element.value !== '') {
      element.nextSibling.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace' && !e.target.value && e.target.previousSibling) {
      e.target.previousSibling.focus();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const otpValue = otp.join('');
    if (otpValue.length !== 6) {
      setError('Please enter the complete 6-digit code');
      setLoading(false);
      return;
    }

    try {
      await verifyOTP(email, otpValue);
      navigate('/dashboard');
    } catch (error) {
      setError(error.response?.data?.message || 'Invalid verification code. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ 
      minHeight: "100vh",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      backgroundImage: "url('https://i.pinimg.com/1200x/36/18/6a/36186a4d42b43ec9f712fdfef2e34fdf.jpg')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundAttachment: "fixed",
      position: "relative",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "2rem"
    }}>
      {/* Overlay for better readability */}
      <div style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: "rgba(255, 255, 255, 0.85)",
        zIndex: 0
      }}></div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{
          position: "relative",
          zIndex: 1,
          background: "rgba(255, 255, 255, 0.95)",
          borderRadius: "20px",
          padding: "2.5rem",
          boxShadow: "0 20px 40px rgba(149, 117, 205, 0.2)",
          border: "1px solid rgba(230, 214, 255, 0.7)",
          backdropFilter: "blur(10px)",
          width: "100%",
          maxWidth: "400px"
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: "1rem"
            }}
          >
            <Sparkles size={32} color="#7e5bef" />
            <h1 style={{ 
              margin: "0 0 0 12px", 
              fontSize: "1.8rem", 
              color: "#7e5bef",
              fontWeight: "700",
              background: "linear-gradient(135deg, #7e5bef 0%, #f48fb1 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent"
            }}>
              AuthMaster
            </h1>
          </motion.div>
          <h2 style={{ 
            margin: "0 0 0.5rem 0", 
            fontSize: "1.5rem", 
            color: "#7e5bef",
            fontWeight: "600"
          }}>
            Verify your email
          </h2>
          <p style={{ 
            color: "#9575cd", 
            margin: 0,
            fontSize: "1rem"
          }}>
            We've sent a 6-digit code to <strong>{email}</strong>
          </p>
        </div>

        {error && (
          <div style={{
            padding: "0.8rem",
            borderRadius: "10px",
            background: "rgba(239, 68, 68, 0.1)",
            border: "1px solid rgba(239, 68, 68, 0.2)",
            color: "#dc2626",
            marginBottom: "1.5rem",
            fontSize: "0.9rem"
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "1.5rem" }}>
            <label style={{ 
              display: "block", 
              marginBottom: "0.5rem", 
              color: "#7e5bef",
              fontWeight: "500"
            }}>
              Verification code
            </label>
            <div style={{ 
              display: "flex", 
              gap: "0.5rem", 
              justifyContent: "space-between",
              marginBottom: "1.5rem"
            }}>
              {otp.map((data, index) => (
                <input
                  key={index}
                  type="text"
                  maxLength="1"
                  style={{
                    width: "40px",
                    height: "40px",
                    textAlign: "center",
                    borderRadius: "10px",
                    border: error ? "1px solid rgba(239, 68, 68, 0.5)" : "1px solid rgba(149, 117, 205, 0.3)",
                    fontSize: "1.2rem",
                    outline: "none",
                    background: "rgba(255, 255, 255, 0.8)",
                    color: "#7e5bef",
                    boxSizing: "border-box"
                  }}
                  value={data}
                  onChange={e => handleChange(e.target, index)}
                  onKeyDown={e => handleKeyDown(e, index)}
                  onFocus={e => e.target.select()}
                />
              ))}
            </div>
          </div>

          <motion.button 
            type="submit"
            disabled={loading}
            whileHover={{ scale: loading ? 1 : 1.02 }}
            whileTap={{ scale: loading ? 1 : 0.98 }}
            style={{
              width: "100%",
              padding: "1rem",
              borderRadius: "10px",
              fontSize: "1rem",
              fontWeight: "600",
              background: loading 
                ? "rgba(149, 117, 205, 0.5)" 
                : "linear-gradient(135deg, #9575cd 0%, #7e5bef 100%)",
              color: "white",
              border: "none",
              cursor: loading ? "not-allowed" : "pointer",
              boxShadow: "0 5px 15px rgba(126, 91, 239, 0.3)",
              marginBottom: "1.5rem",
              opacity: loading ? 0.7 : 1
            }}
          >
            {loading ? 'Verifying...' : 'Verify and continue'}
          </motion.button>

          <div style={{ 
            textAlign: "center", 
            color: "#9575cd",
            fontSize: "0.9rem"
          }}>
            Didn't receive the code?{" "}
            <button
              type="button"
              onClick={() => {
                // Resend OTP logic would go here
                alert('A new verification code has been sent to your email.');
              }}
              style={{ 
                color: "#7e5bef", 
                fontWeight: "600",
                textDecoration: "none",
                background: "none",
                border: "none",
                cursor: "pointer"
              }}
            >
              Resend code
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}