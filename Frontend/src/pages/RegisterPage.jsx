// src/pages/Signup.jsx
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { motion } from 'framer-motion';
import { Mail, Lock, User, Eye, EyeOff, Sparkles } from 'lucide-react';

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSocialLogin = (provider) => {
    window.location.href = `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/auth/${provider}`;
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    try {
      // Only send name, email, and password to backend
      const { confirmPassword, ...signupData } = formData;
      await signup(signupData);
      navigate('/otp-verification', { state: { email: formData.email } });
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to create account. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ 
      minHeight: "100vh",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      backgroundImage: "url('https://i.pinimg.com/1200/36/18/6a/36186a4d42b43ec9f712fdfef2e34fdf.jpg')",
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
            color: "#75bef",
            fontWeight: "600"
          }}>
            Create Account
          </h2>
          <p style={{ 
            color: "#9575cd", 
            margin: 0,
            fontSize: "1rem"
          }}>
            Join us to get started
          </p>
        </div>

        {/* Social Login Buttons */}
        <div style={{ marginBottom: "1.5rem" }}>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleSocialLogin('google')}
            style={{
              width: '100%',
              padding: '0.75rem',
              borderRadius: '10px',
              fontSize: '1rem',
              fontWeight: '600',
              background: '#fff',
              color: '#757575',
              border: '1px solid #ddd',
              cursor: 'pointer',
              marginBottom: '0.75rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem'
            }}
          >
            <svg viewBox="0 0 24 24" width="20" height="20">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25 12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Continue with Google
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleSocialLogin('github')}
            style={{
              width: '100%',
              padding: '0.75rem',
              borderRadius: '10px',
              fontSize: '1rem',
              fontWeight: '600',
              background: '#333',
              color: '#fff',
              border: '1px solid #333',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem'
            }}
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="#fff">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
            </svg>
            Continue with GitHub
          </motion.button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', margin: '1.5rem 0' }}>
          <div style={{ flex: 1, height: '1px', background: 'rgba(149, 117, 205, 0.3)' }} />
          <span style={{ padding: '0 1rem', color: '#9575cd', fontSize: '0.9rem' }}>
            Or sign up with email
          </span>
          <div style={{ flex: 1, height: '1px', background: 'rgba(149, 117, 205, 0.3)' }} />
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
            <div style={{ 
              position: "relative",
              marginBottom: "1rem"
            }}>
              <User 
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
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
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
              marginBottom: "1rem"
            }}>
              <Mail 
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
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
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
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                required
                style={{
                  width: "100%",
                  padding: "0.8rem 40px 0.8rem 40px",
                  borderRadius: "10px",
                  border: error ? "1px solid rgba(239, 68, 68, 0.5)" : "1px solid rgba(149, 117, 205, 0.3)",
                  fontSize: "1rem",
                  outline: "none",
                  background: "rgba(255, 255, 255, 0.8)",
                  color: "#7e5bef",
                  boxSizing: "border-box"
                }}
              />
              <div 
                onClick={() => setShowPassword(!showPassword)}
                style={{ 
                  position: "absolute", 
                  right: "12px", 
                  top: "50%", 
                  transform: "translateY(-50%)",
                  cursor: "pointer",
                  color: "#7e5bef"
                }}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </div>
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
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                placeholder="Confirm Password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                style={{
                  width: "100%",
                  padding: "0.8rem 40px 0.8rem 40px",
                  borderRadius: "10px",
                  border: error ? "1px solid rgba(239, 68, 68, 0.5)" : "1px solid rgba(149, 117, 205, 0.3)",
                  fontSize: "1rem",
                  outline: "none",
                  background: "rgba(255, 255, 255, 0.8)",
                  color: "#7e5bef",
                  boxSizing: "border-box"
                }}
              />
              <div 
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                style={{ 
                  position: "absolute", 
                  right: "12px", 
                  top: "50%", 
                  transform: "translateY(-50%)",
                  cursor: "pointer",
                  color: "#7e5bef"
                }}
              >
                {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </div>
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
            {loading ? 'Creating account...' : 'Create account'}
          </motion.button>

          <div style={{ 
            textAlign: "center", 
            color: "#9575cd",
            fontSize: "0.9rem"
          }}>
            Already have an account?{" "}
            <Link 
              to="/login" 
              style={{ 
                color: "#7e5bef", 
                fontWeight: "600",
                textDecoration: "none"
              }}
            >
              Sign in
            </Link>
          </div>
        </form>
      </motion.div>
    </div>
  );
}