import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import { Landmark, Utensils, History, Hotel, Car } from 'lucide-react';

function ItineraryDetailPage() {
  // Sample data for a single day's activities
  const dayActivities = [
    { 
      id: 1, 
      time: "09:00 AM", 
      name: "Colosseum Tour", 
      location: "Piazza del Colosseo, 1, 00184 Roma RM, Italy", 
      icon: "landmark", 
      duration: "2 hours",
      cost: "€16"
    },
    { 
      id: 2, 
      time: "12:30 PM", 
      name: "Lunch at Trattoria", 
      location: "Via dei Fori Imperiali, 45, 00186 Roma RM, Italy", 
      icon: "food", 
      duration: "1.5 hours",
      cost: "€35"
    },
    { 
      id: 3, 
      time: "03:00 PM", 
      name: "Roman Forum", 
      location: "Via della Salara Vecchia, 5/6, 00186 Roma RM, Italy", 
      icon: "history", 
      duration: "2 hours",
      cost: "€16"
    },
    { 
      id: 4, 
      time: "07:00 PM", 
      name: "Check-in Hotel", 
      location: "Hotel Artemide, Via Nazionale, 22, 00184 Roma RM, Italy", 
      icon: "hotel", 
      duration: "Overnight",
      cost: "€180"
    }
  ];

  // Function to get appropriate icon component
  const getIconComponent = (iconType) => {
    const iconMap = {
      landmark: <Landmark size={24} />,
      food: <Utensils size={24} />,
      history: <History size={24} />,
      hotel: <Hotel size={24} />,
      transport: <Car size={24} />
    };
    return iconMap[iconType] || <Landmark size={24} />;
  };

  return (
    <div style={{ 
      minHeight: "100vh",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      backgroundImage: "url('https://i.pinimg.com/1200x/6b/e9/09/6be909cd6c3a174b8767c6a069670bf5.jpg')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundAttachment: "fixed",
      position: "relative"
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

      <div style={{ position: "relative", zIndex: 1 }}>
        <Navbar />
        
        <div style={{ 
          padding: "2rem", 
          maxWidth: "1200px", 
          margin: "0 auto" 
        }}>
          {/* Sticky header */}
          <motion.div
            style={{
              background: "rgba(255, 255, 255, 0.95)",
              borderRadius: "20px",
              padding: "2rem",
              marginBottom: "2rem",
              textAlign: "center",
              boxShadow: "0 10px 30px rgba(149, 117, 205, 0.2)",
              border: "1px solid rgba(230, 214, 255, 0.7)",
              backdropFilter: "blur(10px)"
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 style={{ 
              marginBottom: "0.5rem", 
              fontSize: "2rem", 
              color: "#7e5bef",
              fontWeight: "600"
            }}>
              Day 1 - Rome Exploration
            </h1>
            <p style={{ 
              color: "#9575cd", 
              margin: 0, 
              fontSize: "1.1rem" 
            }}>
              June 12, 2023
            </p>
          </motion.div>

          {/* Timeline container */}
          <div style={{ position: "relative", marginBottom: "2rem" }}>
            <div style={{
              position: "absolute",
              left: "40px",
              top: 0,
              bottom: 0,
              width: "2px",
              background: "linear-gradient(to bottom, #9575cd, #7e5bef)",
              zIndex: 0
            }}></div>
            
            {dayActivities.map((activity, index) => (
              <motion.div 
                key={activity.id}
                style={{
                  background: "rgba(255, 255, 255, 0.95)",
                  borderRadius: "16px",
                  padding: "1.5rem",
                  marginBottom: "1.5rem",
                  display: "flex",
                  alignItems: "center",
                  boxShadow: "0 8px 20px rgba(149, 117, 205, 0.15)",
                  border: "1px solid rgba(241, 231, 255, 0.7)",
                  backdropFilter: "blur(10px)",
                  position: "relative",
                  zIndex: 1
                }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div style={{ 
                  flex: "0 0 100px", 
                  color: "#7e5bef",
                  fontWeight: "600",
                  fontSize: "1.1rem"
                }}>
                  {activity.time}
                </div>
                
                <div style={{ 
                  width: "50px",
                  height: "50px",
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #f8bbd0 0%, #f48fb1 100%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 1.5rem",
                  color: "white",
                  boxShadow: "0 5px 15px rgba(244, 143, 177, 0.3)"
                }}>
                  {getIconComponent(activity.icon)}
                </div>
                
                <div style={{ flex: 1 }}>
                  <h3 style={{ 
                    marginBottom: "0.5rem", 
                    color: "#7e5bef",
                    fontWeight: "600",
                    fontSize: "1.2rem"
                  }}>
                    {activity.name}
                  </h3>
                  <p style={{ 
                    color: "#9575cd", 
                    marginBottom: "0.5rem", 
                    fontSize: "0.95rem" 
                  }}>
                    {activity.location}
                  </p>
                  <div style={{ 
                    display: "flex", 
                    gap: "1.5rem",
                    color: "#9575cd",
                    fontSize: "0.9rem"
                  }}>
                    <span>{activity.duration}</span>
                    <span>{activity.cost}</span>
                  </div>
                </div>
                
                <div style={{ 
                  display: "flex", 
                  gap: "0.8rem",
                  marginLeft: "1rem"
                }}>
                  <motion.button 
                    style={{
                      padding: "0.7rem 1.2rem",
                      borderRadius: "8px",
                      fontSize: "0.9rem",
                      fontWeight: "600",
                      background: "linear-gradient(135deg, #9575cd 0%, #7e5bef 100%)",
                      color: "white",
                      border: "none",
                      cursor: "pointer",
                      boxShadow: "0 5px 15px rgba(126, 91, 239, 0.3)"
                    }}
                    whileHover={{ scale: 1.05, boxShadow: "0 8px 20px rgba(126, 91, 239, 0.4)" }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Edit
                  </motion.button>
                  <motion.button 
                    style={{
                      padding: "0.7rem 1.2rem",
                      borderRadius: "8px",
                      fontSize: "0.9rem",
                      fontWeight: "600",
                      background: "linear-gradient(135deg, #f8bbd0 0%, #f48fb1 100%)",
                      color: "white",
                      border: "none",
                      cursor: "pointer",
                      boxShadow: "0 5px 15px rgba(244, 143, 177, 0.3)"
                    }}
                    whileHover={{ scale: 1.05, boxShadow: "0 8px 20px rgba(244, 143, 177, 0.4)" }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Swap
                  </motion.button>
                  <motion.button 
                    style={{
                      padding: "0.7rem 1.2rem",
                      borderRadius: "8px",
                      fontSize: "0.9rem",
                      fontWeight: "600",
                      background: "linear-gradient(135deg, #ffcdd2 0%, #ef9a9a 100%)",
                      color: "white",
                      border: "none",
                      cursor: "pointer",
                      boxShadow: "0 5px 15px rgba(239, 154, 154, 0.3)"
                    }}
                    whileHover={{ scale: 1.05, boxShadow: "0 8px 20px rgba(239, 154, 154, 0.4)" }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Remove
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Action buttons */}
          <div style={{ 
            display: "flex", 
            justifyContent: "center", 
            gap: "1.5rem" 
          }}>
            <motion.button 
              style={{
                padding: "1rem 2rem",
                borderRadius: "15px",
                fontSize: "1.1rem",
                fontWeight: "600",
                background: "linear-gradient(135deg, #9575cd 0%, #7e5bef 100%)",
                color: "white",
                border: "none",
                cursor: "pointer",
                boxShadow: "0 5px 15px rgba(126, 91, 239, 0.3)"
              }}
              whileHover={{ scale: 1.05, boxShadow: "0 8px 20px rgba(126, 91, 239, 0.4)" }}
              whileTap={{ scale: 0.98 }}
            >
              Save Changes
            </motion.button>
            <motion.button 
              style={{
                padding: "1rem 2rem",
                borderRadius: "15px",
                fontSize: "1.1rem",
                fontWeight: "600",
                background: "linear-gradient(135deg, #f8bbd0 0%, #f48fb1 100%)",
                color: "white",
                border: "none",
                cursor: "pointer",
                boxShadow: "0 5px 15px rgba(244, 143, 177, 0.3)"
              }}
              whileHover={{ scale: 1.05, boxShadow: "0 8px 20px rgba(244, 143, 177, 0.4)" }}
              whileTap={{ scale: 0.98 }}
            >
              Back to Itinerary
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ItineraryDetailPage;