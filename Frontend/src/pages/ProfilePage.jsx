import { useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import { User, MapPin, Heart, Calendar, Settings, LogOut, Edit3 } from 'lucide-react';

function ProfilePage() {
  const [activeTab, setActiveTab] = useState('itineraries');

  const savedItineraries = [
    { id: 1, title: "Italy Cultural Journey", date: "June 12-19, 2023", location: "Rome, Florence, Venice", image: "https://images.unsplash.com/photo-1531572753322-ad063cecc140?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60" },
    { id: 2, title: "Japan Temple Tour", date: "April 5-12, 2023", location: "Kyoto, Tokyo, Osaka", image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60" },
    { id: 3, title: "Thai Beach Vacation", date: "February 15-22, 2023", location: "Phuket, Krabi, Phi Phi", image: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60" }
  ];

  const pastTrips = [
    { id: 1, title: "Paris Getaway", date: "December 10-17, 2022", location: "Paris, France", image: "https://images.unsplash.com/photo-1502602898536-47ad22581b52?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60" },
    { id: 2, title: "Greek Islands Cruise", date: "August 5-15, 2022", location: "Santorini, Mykonos, Crete", image: "https://images.unsplash.com/photo-1536152470836-b943b246224c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60" }
  ];

  const preferences = {
    budget: "$150-200 per day",
    accommodation: "Mid-range hotels",
    activities: ["Sightseeing", "Culinary experiences", "Cultural activities"],
    dietary: "Vegetarian",
    travelStyle: "Cultural immersion"
  };

  return (
    <div style={{ 
      minHeight: "100vh",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      backgroundImage: "url('https://i.pinimg.com/1200x/36/18/6a/36186a4d42b43ec9f712fdfef2e34fdf.jpg')",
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
          margin: "0 auto",
          paddingTop: "100px"
        }}>
          {/* Profile Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{
              background: "rgba(255, 255, 255, 0.95)",
              borderRadius: "20px",
              padding: "2rem",
              marginBottom: "2rem",
              boxShadow: "0 10px 30px rgba(149, 117, 205, 0.2)",
              border: "1px solid rgba(230, 214, 255, 0.7)",
              backdropFilter: "blur(10px)",
              display: "flex",
              alignItems: "center",
              gap: "2rem",
              flexWrap: "wrap"
            }}
          >
            <div style={{ position: "relative" }}>
              <img 
                src="https://i.pinimg.com/736x/ed/58/d4/ed58d44d81bed5f788cc49e1c9e19d08.jpg" 
                alt="Profile" 
                style={{
                  width: "120px",
                  height: "120px",
                  borderRadius: "50%",
                  objectFit: "cover",
                  border: "4px solid #7e5bef"
                }}
              />
              <motion.button 
                style={{
                  position: "absolute",
                  bottom: "5px",
                  right: "5px",
                  width: "32px",
                  height: "32px",
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #f8bbd0 0%, #f48fb1 100%)",
                  border: "2px solid white",
                  color: "white",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer"
                }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Edit3 size={14} />
              </motion.button>
            </div>
            
            <div style={{ flex: 1 }}>
              <h1 style={{ 
                margin: "0 0 0.5rem 0", 
                fontSize: "2rem", 
                color: "#7e5bef",
                fontWeight: "700"
              }}>
                Sarah Johnson
              </h1>
              <div style={{ 
                display: "flex", 
                alignItems: "center", 
                gap: "0.5rem",
                color: "#9575cd",
                marginBottom: "0.5rem"
              }}>
                <MapPin size={18} />
                <span>New York, USA</span>
              </div>
              <p style={{ 
                color: "#7e5bef", 
                margin: "0 0 1rem 0",
                maxWidth: "500px"
              }}>
                Passionate traveler who loves exploring cultural landmarks and trying local cuisine. Always planning my next adventure!
              </p>
              
              <div style={{ display: "flex", gap: "1rem" }}>
                <motion.button 
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    padding: "0.6rem 1.2rem",
                    borderRadius: "8px",
                    fontSize: "0.9rem",
                    fontWeight: "600",
                    background: "rgba(126, 91, 239, 0.1)",
                    color: "#7e5bef",
                    border: "1px solid rgba(126, 91, 239, 0.3)",
                    cursor: "pointer"
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Settings size={16} /> Edit Profile
                </motion.button>
                
                <motion.button 
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    padding: "0.6rem 1.2rem",
                    borderRadius: "8px",
                    fontSize: "0.9rem",
                    fontWeight: "600",
                    background: "rgba(244, 143, 177, 0.1)",
                    color: "#f48fb1",
                    border: "1px solid rgba(244, 143, 177, 0.3)",
                    cursor: "pointer"
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <LogOut size={16} /> Logout
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Tabs */}
          <div style={{ 
            display: "flex", 
            gap: "0.5rem", 
            marginBottom: "2rem",
            background: "rgba(255, 255, 255, 0.95)",
            borderRadius: "12px",
            padding: "0.5rem",
            boxShadow: "0 5px 15px rgba(149, 117, 205, 0.1)",
            border: "1px solid rgba(230, 214, 255, 0.5)",
            backdropFilter: "blur(10px)"
          }}>
            {['itineraries', 'trips', 'preferences'].map(tab => (
              <motion.button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  padding: "0.8rem 1.5rem",
                  borderRadius: "8px",
                  border: "none",
                  background: activeTab === tab ? "linear-gradient(135deg, #9575cd 0%, #7e5bef 100%)" : "transparent",
                  color: activeTab === tab ? "white" : "#7e5bef",
                  cursor: "pointer",
                  fontWeight: "600",
                  textTransform: "capitalize",
                  fontSize: "0.9rem"
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {tab}
              </motion.button>
            ))}
          </div>

          {/* Content based on active tab */}
          {activeTab === 'itineraries' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 style={{ 
                margin: "0 0 1.5rem 0", 
                fontSize: "1.5rem", 
                color: "#7e5bef",
                fontWeight: "600",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem"
              }}>
                <Heart size={24} /> Saved Itineraries
              </h2>
              
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "1.5rem" }}>
                {savedItineraries.map(itinerary => (
                  <motion.div 
                    key={itinerary.id}
                    whileHover={{ y: -5 }}
                    style={{
                      background: "rgba(255, 255, 255, 0.95)",
                      borderRadius: "16px",
                      overflow: "hidden",
                      boxShadow: "0 8px 20px rgba(149, 117, 205, 0.15)",
                      border: "1px solid rgba(230, 214, 255, 0.5)",
                      cursor: "pointer"
                    }}
                  >
                    <img 
                      src={itinerary.image} 
                      alt={itinerary.title}
                      style={{
                        width: "100%",
                        height: "160px",
                        objectFit: "cover"
                      }}
                    />
                    <div style={{ padding: "1.2rem" }}>
                      <h3 style={{ 
                        margin: "0 0 0.5rem 0", 
                        color: "#7e5bef",
                        fontSize: "1.1rem"
                      }}>
                        {itinerary.title}
                      </h3>
                      <div style={{ 
                        display: "flex", 
                        alignItems: "center", 
                        gap: "0.3rem",
                        color: "#9575cd",
                        fontSize: "0.9rem",
                        marginBottom: "0.5rem"
                      }}>
                        <Calendar size={14} />
                        {itinerary.date}
                      </div>
                      <div style={{ 
                        display: "flex", 
                        alignItems: "center", 
                        gap: "0.3rem",
                        color: "#7e5bef",
                        fontSize: "0.9rem"
                      }}>
                        <MapPin size={14} />
                        {itinerary.location}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'trips' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 style={{ 
                margin: "0 0 1.5rem 0", 
                fontSize: "1.5rem", 
                color: "#7e5bef",
                fontWeight: "600",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem"
              }}>
                <Calendar size={24} /> Past Trips
              </h2>
              
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "1.5rem" }}>
                {pastTrips.map(trip => (
                  <motion.div 
                    key={trip.id}
                    whileHover={{ y: -5 }}
                    style={{
                      background: "rgba(255, 255, 255, 0.95)",
                      borderRadius: "16px",
                      overflow: "hidden",
                      boxShadow: "0 8px 20px rgba(149, 117, 205, 0.15)",
                      border: "1px solid rgba(230, 214, 255, 0.5)",
                      cursor: "pointer"
                    }}
                  >
                    <img 
                      src={trip.image} 
                      alt={trip.title}
                      style={{
                        width: "100%",
                        height: "160px",
                        objectFit: "cover"
                      }}
                    />
                    <div style={{ padding: "1.2rem" }}>
                      <h3 style={{ 
                        margin: "0 0 0.5rem 0", 
                        color: "#7e5bef",
                        fontSize: "1.1rem"
                      }}>
                        {trip.title}
                      </h3>
                      <div style={{ 
                        display: "flex", 
                        alignItems: "center", 
                        gap: "0.3rem",
                        color: "#9575cd",
                        fontSize: "0.9rem",
                        marginBottom: "0.5rem"
                      }}>
                        <Calendar size={14} />
                        {trip.date}
                      </div>
                      <div style={{ 
                        display: "flex", 
                        alignItems: "center", 
                        gap: "0.3rem",
                        color: "#7e5bef",
                        fontSize: "0.9rem"
                      }}>
                        <MapPin size={14} />
                        {trip.location}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'preferences' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              style={{
                background: "rgba(255, 255, 255, 0.95)",
                borderRadius: "16px",
                padding: "2rem",
                boxShadow: "0 8px 20px rgba(149, 117, 205, 0.15)",
                border: "1px solid rgba(230, 214, 255, 0.5)"
              }}
            >
              <h2 style={{ 
                margin: "0 0 1.5rem 0", 
                fontSize: "1.5rem", 
                color: "#7e5bef",
                fontWeight: "600"
              }}>
                Travel Preferences
              </h2>
              
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: "1.5rem" }}>
                <div style={{
                  padding: "1.2rem",
                  background: "rgba(249, 245, 255, 0.7)",
                  borderRadius: "12px",
                  border: "1px solid rgba(230, 214, 255, 0.5)"
                }}>
                  <h3 style={{ 
                    margin: "0 0 0.5rem 0", 
                    color: "#7e5bef",
                    fontSize: "1rem"
                  }}>
                    Budget
                  </h3>
                  <p style={{ 
                    margin: 0, 
                    color: "#9575cd",
                    fontWeight: "500"
                  }}>
                    {preferences.budget}
                  </p>
                </div>
                
                <div style={{
                  padding: "1.2rem",
                  background: "rgba(249, 245, 255, 0.7)",
                  borderRadius: "12px",
                  border: "1px solid rgba(230, 214, 255, 0.5)"
                }}>
                  <h3 style={{ 
                    margin: "0 0 0.5rem 0", 
                    color: "#7e5bef",
                    fontSize: "1rem"
                  }}>
                    Accommodation
                  </h3>
                  <p style={{ 
                    margin: 0, 
                    color: "#9575cd",
                    fontWeight: "500"
                  }}>
                    {preferences.accommodation}
                  </p>
                </div>
                
                <div style={{
                  padding: "1.2rem",
                  background: "rgba(249, 245, 255, 0.7)",
                  borderRadius: "12px",
                  border: "1px solid rgba(230, 214, 255, 0.5)"
                }}>
                  <h3 style={{ 
                    margin: "0 0 0.5rem 0", 
                    color: "#7e5bef",
                    fontSize: "1rem"
                  }}>
                    Dietary Preferences
                  </h3>
                  <p style={{ 
                    margin: 0, 
                    color: "#9575cd",
                    fontWeight: "500"
                  }}>
                    {preferences.dietary}
                  </p>
                </div>
                
                <div style={{
                  padding: "1.2rem",
                  background: "rgba(249, 245, 255, 0.7)",
                  borderRadius: "12px",
                  border: "1px solid rgba(230, 214, 255, 0.5)"
                }}>
                  <h3 style={{ 
                    margin: "0 0 0.5rem 0", 
                    color: "#7e5bef",
                    fontSize: "1rem"
                  }}>
                    Travel Style
                  </h3>
                  <p style={{ 
                    margin: 0, 
                    color: "#9575cd",
                    fontWeight: "500"
                  }}>
                    {preferences.travelStyle}
                  </p>
                </div>
              </div>
              
              <div style={{ marginTop: "1.5rem" }}>
                <h3 style={{ 
                  margin: "0 0 0.8rem 0", 
                  color: "#7e5bef",
                  fontSize: "1.1rem"
                }}>
                  Preferred Activities
                </h3>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                  {preferences.activities.map((activity, index) => (
                    <span key={index} style={{ 
                      background: "rgba(126, 91, 239, 0.1)",
                      color: "#7e5bef",
                      padding: "0.4rem 0.8rem",
                      borderRadius: "20px",
                      fontSize: "0.9rem",
                      fontWeight: "500"
                    }}>
                      {activity}
                    </span>
                  ))}
                </div>
              </div>
              
              <motion.button 
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "0.5rem",
                  marginTop: "1.5rem",
                  padding: "0.8rem 1.5rem",
                  borderRadius: "10px",
                  background: "linear-gradient(135deg, #9575cd 0%, #7e5bef 100%)",
                  color: "white",
                  border: "none",
                  cursor: "pointer",
                  fontWeight: "600"
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Edit3 size={16} /> Edit Preferences
              </motion.button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProfilePage;