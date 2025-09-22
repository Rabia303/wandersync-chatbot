import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isActive = (path) => location.pathname === path;

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/");
    } catch (error) {
      console.error("Failed to log out", error);
    }
  };

  // Function to extract a display name from the user object
  const getDisplayName = () => {
    if (!currentUser) return "";
    
    // First try to use the user's name
    if (currentUser.name) return currentUser.name;
    
    // If no name, try to extract from email
    if (currentUser.email) {
      const emailParts = currentUser.email.split('@');
      if (emailParts.length > 0) {
        // Capitalize the first letter of the email username
        const username = emailParts[0];
        return username.charAt(0).toUpperCase() + username.slice(1);
      }
    }
    
    // Fallback to a generic welcome
    return "User";
  };

  return (
    <nav className="navbar" style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "1rem 2rem",
      background: "rgba(255, 255, 255, 0.9)",
      backdropFilter: "blur(10px)",
      borderBottom: "1px solid rgba(149, 117, 205, 0.2)",
      position: "sticky",
      top: 0,
      zIndex: 1000
    }}>
      <div className="nav-left" style={{ display: "flex", alignItems: "center" }}>
        <Link to="/" className="nav-logo" style={{ textDecoration: "none" }}>
          <h1 style={{ 
            margin: 0, 
            fontSize: "1.8rem", 
            color: "#7e5bef",
            fontWeight: "700",
            background: "linear-gradient(135deg, #7e5bef 0%, #f48fb1 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent"
          }}>
            WanderSync
          </h1>
        </Link>
      </div>

      <div className="nav-center" style={{ flex: 1, display: "flex", justifyContent: "center" }}>
        <div className="nav-links" style={{ display: "flex", gap: "1.5rem" }}>
       
          <Link 
            to="/ItineraryDetailPage" 
            style={{ 
              textDecoration: "none", 
              color: isActive("/ItineraryDetailPage") ? "#7e5bef" : "#9575cd",
              fontWeight: isActive("/ItineraryDetailPage") ? "600" : "400",
              padding: "0.5rem",
              borderRadius: "8px",
              transition: "all 0.3s ease"
            }}
            onMouseEnter={(e) => e.target.style.background = "rgba(149, 117, 205, 0.1)"}
            onMouseLeave={(e) => e.target.style.background = "transparent"}
          >
            Itinerary
          </Link>
    <Link 
            to="/profile" 
            style={{ 
              textDecoration: "none", 
              color: isActive("/profile") ? "#7e5bef" : "#9575cd",
              fontWeight: isActive("/profile") ? "600" : "400",
              padding: "0.5rem",
              borderRadius: "8px",
              transition: "all 0.3s ease"
            }}
            onMouseEnter={(e) => e.target.style.background = "rgba(149, 117, 205, 0.1)"}
            onMouseLeave={(e) => e.target.style.background = "transparent"}
          >
            Profile
          </Link>
        
     
         
        </div>
      </div>

      <div className="nav-right" style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
        {currentUser ? (
          // User is logged in - show welcome message, logout button and profile
          <>
            <div className="welcome-message" style={{
              color: "#7e5bef",
              fontWeight: "500",
              fontSize: "0.9rem",
              marginRight: "0.5rem"
            }}>
              Welcome, {getDisplayName()}!
            </div>
            
            <motion.button 
              className="logout-btn"
              onClick={handleLogout}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{
                padding: "0.5rem 1rem",
                borderRadius: "8px",
                fontSize: "0.9rem",
                fontWeight: "600",
                background: "linear-gradient(135deg, #9575cd 0%, #7e5bef 100%)",
                color: "white",
                border: "none",
                cursor: "pointer",
                boxShadow: "0 4px 12px rgba(126, 91, 239, 0.3)"
              }}
            >
              Logout
            </motion.button>
            
            <motion.div
              className="notification-bell"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              style={{ position: "relative", cursor: "pointer" }}
            >
              <div className="bell-icon" style={{ fontSize: "1.5rem" }}>🔔</div>
              <span className="notification-dot" style={{
                position: "absolute",
                top: "-5px",
                right: "-5px",
                width: "10px",
                height: "10px",
                borderRadius: "50%",
                background: "#ff4757"
              }}></span>
            </motion.div>

            <div className="profile-pic" style={{ width: "40px", height: "40px", borderRadius: "50%", overflow: "hidden" }}>
              <img
                src={currentUser.avatar || "https://i.pinimg.com/736x/ed/58/d4/ed58d44d81bed5f788cc49e1c9e19d08.jpg"}
                alt="Profile"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
          </>
        ) : (
          // User is not logged in - show login and register buttons
          <div className="auth-buttons" style={{ display: "flex", gap: "0.5rem" }}>
            <Link to="/login" style={{ textDecoration: "none" }}>
              <motion.button 
                className="login-btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  padding: "0.5rem 1rem",
                  borderRadius: "8px",
                  fontSize: "0.9rem",
                  fontWeight: "600",
                  background: "rgba(255, 255, 255, 0.8)",
                  color: "#7e5bef",
                  border: "1px solid rgba(149, 117, 205, 0.3)",
                  cursor: "pointer",
                  marginRight: "0.5rem"
                }}
              >
                Login
              </motion.button>
            </Link>
            <Link to="/register" style={{ textDecoration: "none" }}>
              <motion.button 
                className="register-btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  padding: "0.5rem 1rem",
                  borderRadius: "8px",
                  fontSize: "0.9rem",
                  fontWeight: "600",
                  background: "linear-gradient(135deg, #9575cd 0%, #7e5bef 100%)",
                  color: "white",
                  border: "none",
                  cursor: "pointer",
                  boxShadow: "0 4px 12px rgba(126, 91, 239, 0.3)"
                }}
              >
                Register
              </motion.button>
            </Link>
          </div>
        )}

        {/* Mobile menu button */}
        <div 
          className="menu-button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          style={{
            display: "none",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "24px",
            height: "18px",
            cursor: "pointer"
          }}
        >
          <span style={{ height: "2px", width: "100%", backgroundColor: "#7e5bef", borderRadius: "10px" }}></span>
          <span style={{ height: "2px", width: "100%", backgroundColor: "#7e5bef", borderRadius: "10px" }}></span>
          <span style={{ height: "2px", width: "100%", backgroundColor: "#7e5bef", borderRadius: "10px" }}></span>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <motion.div 
          className="mobile-menu"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            right: 0,
            background: "rgba(255, 255, 255, 0.98)",
            backdropFilter: "blur(10px)",
            borderTop: "1px solid rgba(149, 117, 205, 0.2)",
            display: "flex",
            flexDirection: "column",
            padding: "1rem",
            gap: "0.5rem"
          }}
        >
          {currentUser && (
            <div className="welcome-message-mobile" style={{
              color: "#7e5bef",
              fontWeight: "500",
              fontSize: "0.9rem",
              marginBottom: "1rem",
              textAlign: "center"
            }}>
              Welcome, {getDisplayName()}!
            </div>
          )}
          
       
          <Link 
            to="/ItineraryDetailPage" 
            style={{ 
              textDecoration: "none", 
              color: isActive("/ItineraryDetailPage") ? "#7e5bef" : "#9575cd",
              fontWeight: isActive("/ItineraryDetailPage") ? "600" : "400",
              padding: "0.5rem",
              borderRadius: "8px"
            }}
            onClick={() => setIsMenuOpen(false)}
          >
            Itinerary
          </Link>
  
          <div className="mobile-auth" style={{ display: "flex", flexDirection: "column", gap: "0.5rem", marginTop: "1rem" }}>
            {currentUser ? (
              <motion.button 
                className="logout-btn"
                onClick={() => {
                  handleLogout();
                  setIsMenuOpen(false);
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  padding: "0.5rem 1rem",
                  borderRadius: "8px",
                  fontSize: "0.9rem",
                  fontWeight: "600",
                  background: "linear-gradient(135deg, #9575cd 0%, #7e5bef 100%)",
                  color: "white",
                  border: "none",
                  cursor: "pointer"
                }}
              >
                Logout
              </motion.button>
            ) : (
              <>
                <Link to="/login" style={{ textDecoration: "none" }} onClick={() => setIsMenuOpen(false)}>
                  <motion.button 
                    className="login-btn"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    style={{
                      width: "100%",
                      padding: "0.5rem 1rem",
                      borderRadius: "8px",
                      fontSize: "0.9rem",
                      fontWeight: "600",
                      background: "rgba(255, 255, 255, 0.8)",
                      color: "#7e5bef",
                      border: "1px solid rgba(149, 117, 205, 0.3)",
                      cursor: "pointer",
                      marginBottom: "0.5rem"
                    }}
                  >
                    Login
                  </motion.button>
                </Link>
                <Link to="/register" style={{ textDecoration: "none" }} onClick={() => setIsMenuOpen(false)}>
                  <motion.button 
                    className="register-btn"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    style={{
                      width: "100%",
                      padding: "0.5rem 1rem",
                      borderRadius: "8px",
                      fontSize: "0.9rem",
                      fontWeight: "600",
                      background: "linear-gradient(135deg, #9575cd 0%, #7e5bef 100%)",
                      color: "white",
                      border: "none",
                      cursor: "pointer"
                    }}
                  >
                    Register
                  </motion.button>
                </Link>
              </>
            )}
          </div>
        </motion.div>
      )}
    </nav>
  );
}

export default Navbar;