// src/pages/AuthSuccess.jsx
import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export default function AuthSuccess() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { setAuthToken, setUser } = useAuth();

  useEffect(() => {
    const token = searchParams.get('token');
    const userData = searchParams.get('user');

    if (token && userData) {
      try {
        // Set the token in auth context
        setAuthToken(token);
        
        // Parse user data
        const user = JSON.parse(decodeURIComponent(userData));
        
        // Set the user in auth context
        setUser(user);
        
        // Store user data in localStorage
        localStorage.setItem('user', JSON.stringify(user));
        
        // Redirect to dashboard
        navigate('/dashboard');
      } catch (error) {
        console.error('Error processing auth success:', error);
        navigate('/login');
      }
    } else {
      navigate('/login');
    }
  }, [searchParams, navigate, setAuthToken, setUser]);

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
          maxWidth: "400px",
          textAlign: "center"
        }}
      >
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
          Authentication Successful
        </h2>
        <p style={{ 
          color: "#9575cd", 
          margin: 0,
          fontSize: "1rem"
        }}>
          Redirecting to dashboard...
        </p>
      </motion.div>
    </div>
  );
}