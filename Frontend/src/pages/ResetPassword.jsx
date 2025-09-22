// src/pages/ResetPassword.jsx
import { useState } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { motion } from 'framer-motion';
import { Lock, Sparkles } from 'lucide-react';

export default function ResetPassword() {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [searchParams] = useSearchParams();
  const { resetPassword } = useAuth();
  const navigate = useNavigate();

  const token = searchParams.get('token');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    try {
      await resetPassword(token, password);
      setMessage('Password reset successfully. Redirecting to login...');
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to reset password');
    } finally {
      setLoading(false);
    }
  };

  if (!token) {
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
              Invalid Reset Link
            </h2>
            <p style={{ 
              color: "#9575cd", 
              margin: 0,
              fontSize: "1rem"
            }}>
              The reset link is invalid or has expired.
            </p>
          </div>

          <div style={{ textAlign: "center" }}>
            <Link 
              to="/forgot-password" 
              style={{ 
                color: "#7e5bef", 
                fontWeight: "600",
                textDecoration: "none"
              }}
            >
              Request a new reset link
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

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
            Set new password
          </h2>
          <p style={{ 
            color: "#9575cd", 
            margin: 0,
            fontSize: "1rem"
          }}>
            Please enter your new password below.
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

        {message && (
          <div style={{
            padding: "0.8rem",
            borderRadius: "10px",
            background: "rgba(72, 187, 120, 0.1)",
            border: "1px solid rgba(72, 187, 120, 0.2)",
            color: "#38a169",
            marginBottom: "1.5rem",
            fontSize: "0.9rem"
          }}>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "1.5rem" }}>
            <div style={{ 
              position: "relative",
              marginBottom: "1rem"
            }}>
              <Lock 
                size={20} 
                color="#7e5bef" 
                style={{ 
                  position: "absolute", 
                  left: "12px", 
                  top: "50%", 
                  transform: "translateY(-50%)",
                  zIndex: 1
                }} 
              />
              <input
                type="password"
                name="password"
                placeholder="New Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{
                  width: "100%",
                  padding: "0.8rem 1rem 0.8rem 40px",
                  borderRadius: "10px",
                  border: error ? "1px solid rgba(239, 68, 68, 0.5)" : "1px solid rgba(149, 117, 205, 0.3)",
                  fontSize: "1rem",
                  outline: "none",
                  background: "rgba(255, 255, 255, 0.8)",
                  color: "#7e5bef",
                  boxSizing: "border-box"
                }}
              />
            </div>

            <div style={{ 
              position: "relative",
              marginBottom: "1.5rem"
            }}>
              <Lock 
                size={20} 
                color="#7e5bef" 
                style={{ 
                  position: "absolute", 
                  left: "12px", 
                  top: "50%", 
                  transform: "translateY(-50%)",
                  zIndex: 1
                }} 
              />
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm New Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                style={{
                  width: "100%",
                  padding: "0.8rem 1rem 0.8rem 40px",
                  borderRadius: "10px",
                  border: error ? "1px solid rgba(239, 68, 68, 0.5)" : "1px solid rgba(149, 117, 205, 0.3)",
                  fontSize: "1rem",
                  outline: "none",
                  background: "rgba(255, 255, 255, 0.8)",
                  color: "#7e5bef",
                  boxSizing: "border-box"
                }}
              />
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
            {loading ? 'Resetting...' : 'Reset password'}
          </motion.button>

          <div style={{ 
            textAlign: "center", 
            color: "#9575cd",
            fontSize: "0.9rem"
          }}>
            <Link 
              to="/login" 
              style={{ 
                color: "#7e5bef", 
                fontWeight: "600",
                textDecoration: "none"
              }}
            >
              Back to sign in
            </Link>
          </div>
        </form>
      </motion.div>
    </div>
  );
}