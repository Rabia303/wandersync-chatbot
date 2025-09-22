import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

function WelcomePage() {
  const navigate = useNavigate();

  return (
    <div style={{ 
      minHeight: "100vh",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      backgroundImage: "url('https://i.pinimg.com/1200x/e7/53/31/e75331837ef4056278a74458e88ca8d6.jpg')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      position: "relative",
      color: "white"
    }}>
      {/* Dark overlay for better text contrast */}
      <div style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: "rgba(0, 0, 0, 0.5)",
        zIndex: 0
      }}></div>

      {/* Hero Content */}
      <div style={{ 
        position: "relative", 
        zIndex: 1, 
        padding: "0 3rem",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        textAlign: "center"
      }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{
            maxWidth: "800px",
            width: "100%"
          }}
        >
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 1 }}
            style={{ 
              margin: "0 0 1rem 0", 
              fontSize: "2.8rem", 
              fontWeight: "800",
              letterSpacing: "3px",
              textTransform: "uppercase"
            }}
          >
            A LIFETIME EXPERIENCE
          </motion.h2>
          
          <motion.h3
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 1 }}
            style={{ 
              margin: "0 0 0.5rem 0", 
              fontSize: "3.5rem", 
              fontWeight: "700",
              textTransform: "uppercase"
            }}
          >
            Camping Events
          </motion.h3>
          
          <motion.h4
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 1 }}
            style={{ 
              margin: "0 0 2rem 0", 
              fontSize: "2.2rem", 
              fontWeight: "600",
              textTransform: "uppercase"
            }}
          >
            To Remember
          </motion.h4>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            style={{ 
              margin: "0 0 3rem 0", 
              fontSize: "1.5rem", 
              fontWeight: "400",
              lineHeight: "1.6",
              maxWidth: "600px",
              marginLeft: "auto",
              marginRight: "auto"
            }}
          >
            Camping Anywhere Anytime without hassle
          </motion.p>
          
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.5 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{
              padding: "1rem 2.5rem",
              borderRadius: "30px",
              fontSize: "1.2rem",
              fontWeight: "600",
              background: "linear-gradient(135deg, #9575cd 0%, #7e5bef 100%)",
              color: "white",
              border: "none",
              cursor: "pointer",
              boxShadow: "0 5px 15px rgba(0, 0, 0, 0.2)"
            }}
            onClick={() => navigate('/ConversationalAIPage')}
          >
            Explore Locations
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}

export default WelcomePage;