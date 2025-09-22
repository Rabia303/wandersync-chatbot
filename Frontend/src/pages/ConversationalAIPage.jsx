import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, User, Bot, Download, Share2, X, Mic, Wand2 } from 'lucide-react';

function ConversationalAIPage() {
  // Chat state
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hi! I'm your WanderSync travel assistant. How can I help you plan your trip today?",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  // UI features state
  const [itinerary, setItinerary] = useState([]);
  const [showShare, setShowShare] = useState(false);
  const [showVoice, setShowVoice] = useState(false);

  // Scroll chat to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, itinerary]);

  // Helper: create a fake itinerary (UI-only) from a user message
  const createFakeItinerary = (prompt) => {
    const lower = prompt.toLowerCase();
    const days = lower.includes('7') ? 7 : lower.includes('5') ? 5 : 3;

    const base = [];
    for (let d = 1; d <= days; d++) {
      base.push({
        day: d,
        title: `Day ${d} - Highlights`,
        activities: [
          { id: `a-${d}-1`, text: `Visit main attraction of day ${d}` },
          { id: `a-${d}-2`, text: `Local food experience` },
          { id: `a-${d}-3`, text: `Evening walk / market` }
        ],
        note: `Estimated time: 4-${3 + d} hrs | Transit: 30-60 mins`
      });
    }

    return base;
  };

  const handleSendMessage = () => {
    if (inputText.trim() === '') return;

    const newUserMessage = {
      id: messages.length + 1,
      text: inputText,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, newUserMessage]);
    setInputText('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      let botResponse = "I'd love to help you plan your trip! Could you tell me more about dates, budget, or travel style?";

      if (inputText.toLowerCase().includes('japan')) {
        botResponse = "Japan sounds amazing — do you prefer temples and culture or modern cities?";
      } else if (inputText.toLowerCase().includes('beach')) {
        botResponse = "Beach trip! Do you want relaxation-based days or water-sport adventures?";
      } else if (inputText.toLowerCase().includes('budget')) {
        botResponse = "Budget friendly — I will prioritize hostels, local trains and cheap eats. What's your nightly budget?";
      }

      const newBotMessage = {
        id: messages.length + 2,
        text: botResponse,
        sender: 'bot',
        timestamp: new Date()
      };

      setMessages(prev => [...prev, newBotMessage]);
      setIsTyping(false);

      // Create fake itinerary UI
      const fakeItin = createFakeItinerary(inputText);
      setItinerary(fakeItin);
    }, 900);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const quickReplies = [
    '7 days in Japan with temples',
    'Europe trip on a budget',
    'Beach vacation in Southeast Asia',
    'Family-friendly US destinations'
  ];

  // Itinerary editing helpers
  const editActivity = (dayIndex, activityId, newText) => {
    setItinerary(prev => prev.map(d => {
      if (d.day === dayIndex) {
        return { ...d, activities: d.activities.map(a => a.id === activityId ? { ...a, text: newText } : a) };
      }
      return d;
    }));
  };

  const addActivity = (dayIndex) => {
    setItinerary(prev => prev.map(d => {
      if (d.day === dayIndex) {
        const nextId = `a-${dayIndex}-${d.activities.length + 1}`;
        return { ...d, activities: [...d.activities, { id: nextId, text: 'New activity (edit me)' }] };
      }
      return d;
    }));
  };

  const removeActivity = (dayIndex, activityId) => {
    setItinerary(prev => prev.map(d => d.day === dayIndex ? { ...d, activities: d.activities.filter(a => a.id !== activityId) } : d));
  };

  // Export itinerary as JSON
  const exportItineraryJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify({ itinerary, created: new Date() }, null, 2));
    const dlAnchor = document.createElement('a');
    dlAnchor.setAttribute('href', dataStr);
    dlAnchor.setAttribute('download', 'itinerary-wandersync.json');
    dlAnchor.click();
  };

  // Voice input simulation
  const handleVoiceInput = () => {
    setShowVoice(true);
    // Simulate voice recognition after a delay
    setTimeout(() => {
      setInputText("I'm looking for a 7-day trip to Japan with cultural experiences");
      setShowVoice(false);
    }, 2000);
  };

  // ItineraryDay component
  const ItineraryDay = ({ day }) => {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="itinerary-day"
      >
        <div className="itinerary-header">
          <div>
            <h3>{day.title}</h3>
            <p>{day.note}</p>
          </div>
          <div className="itinerary-actions">
            <button onClick={() => addActivity(day.day)}>
              <Wand2 size={16} /> Add Activity
            </button>
          </div>
        </div>

        <div className="activities-list">
          {day.activities.map(act => (
            <div key={act.id} className="activity-item">
              <input
                value={act.text}
                onChange={(e) => editActivity(day.day, act.id, e.target.value)}
                className="activity-input"
              />
              <button 
                onClick={() => removeActivity(day.day, act.id)}
                className="remove-activity-btn"
              >
                <X size={16} />
              </button>
            </div>
          ))}
        </div>
      </motion.div>
    );
  };

  return (
    <div className="chatbot-container">
      <div className="chatbot-header">
        <div className="header-content">
          <div className="logo-area">
            <div className="logo-icon">
              <Wand2 size={24} />
            </div>
            <div>
              <div className="app-name">WanderSync AI Assistant</div>
              <div className="app-tagline">Plan your perfect trip with AI</div>
            </div>
          </div>
          <div className="header-actions">
            <button onClick={exportItineraryJSON} className="action-btn">
              <Download size={18} /> Export
            </button>
            <button onClick={() => setShowShare(true)} className="action-btn">
              <Share2 size={18} /> Share
            </button>
          </div>
        </div>
      </div>

      <div className="chatbot-main">
        {/* Chat messages area */}
        <div className="chat-container">
          <div className="messages-container">
            {messages.map((message) => (
              <motion.div 
                key={message.id} 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`message ${message.sender}`}
              >
                <div className="message-avatar">
                  {message.sender === 'user' ? <User size={20} /> : <Bot size={20} />}
                </div>
                <div className="message-content">
                  {message.text}
                </div>
              </motion.div>
            ))}

            {isTyping && (
              <div className="message bot">
                <div className="message-avatar">
                  <Bot size={20} />
                </div>
                <div className="typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick replies */}
          <div className="quick-replies">
            {quickReplies.map((qr, i) => (
              <button 
                key={i} 
                onClick={() => setInputText(qr)}
                className="quick-reply-btn"
              >
                {qr}
              </button>
            ))}
          </div>

          {/* Input area */}
          <div className="input-container">
            <div className="input-wrapper">
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Message WanderSync..."
                rows="1"
                className="message-input"
              />
              <div className="input-actions">
                <button onClick={handleVoiceInput} className="voice-btn">
                  <Mic size={18} />
                </button>
                <button 
                  onClick={handleSendMessage} 
                  disabled={!inputText.trim()}
                  className="send-btn"
                >
                  <Send size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Itinerary panel */}
        <div className="itinerary-panel">
          <div className="panel-header">
            <h2>Your Itinerary</h2>
            {itinerary.length > 0 && (
              <button onClick={exportItineraryJSON} className="download-btn">
                <Download size={16} />
              </button>
            )}
          </div>
          
          <div className="itinerary-content">
            {itinerary.length === 0 ? (
              <div className="empty-itinerary">
                <Wand2 size={40} />
                <p>Your itinerary will appear here</p>
                <span>Start chatting with the AI to generate your travel plan</span>
              </div>
            ) : (
              <div className="itinerary-days">
                {itinerary.map(day => (
                  <ItineraryDay key={day.day} day={day} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Voice input indicator */}
      <AnimatePresence>
        {showVoice && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="voice-indicator"
          >
            <div className="voice-pulse">
              <Mic size={32} />
            </div>
            <p>Listening...</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Share modal */}
      <AnimatePresence>
        {showShare && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="modal-overlay"
            onClick={() => setShowShare(false)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="modal-content"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-header">
                <h3>Share Itinerary</h3>
                <button onClick={() => setShowShare(false)} className="close-btn">
                  <X size={20} />
                </button>
              </div>
              <div className="modal-body">
                <p>Share this itinerary with your travel companions</p>
                <div className="share-options">
                  <button className="share-option">
                    Copy Link
                  </button>
                  <button className="share-option">
                    Email
                  </button>
                  <button className="share-option">
                    WhatsApp
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        .chatbot-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #f5f7fa 0%, #e4e8f0 100%);
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, sans-serif;
        }

        .chatbot-header {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid rgba(0, 0, 0, 0.08);
          padding: 16px 0;
          position: sticky;
          top: 0;
          z-index: 100;
        }

        .header-content {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logo-area {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .logo-icon {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          background: linear-gradient(135deg, #7e5bef 0%, #6a3fb7 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }

        .app-name {
          font-weight: 700;
          color: #2d3748;
          font-size: 18px;
        }

        .app-tagline {
          font-size: 14px;
          color: #718096;
        }

        .header-actions {
          display: flex;
          gap: 12px;
        }

        .action-btn {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 10px 16px;
          border-radius: 10px;
          border: none;
          background: linear-gradient(135deg, #7e5bef 0%, #6a3fb7 100%);
          color: white;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
        }

        .action-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(126, 91, 239, 0.3);
        }

        .chatbot-main {
          max-width: 1200px;
          margin: 0 auto;
          padding: 24px 20px;
          display: grid;
          grid-template-columns: 1fr 400px;
          gap: 24px;
          height: calc(100vh - 120px);
        }

        .chat-container {
          background: white;
          border-radius: 16px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }

        .messages-container {
          flex: 1;
          padding: 20px;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .message {
          display: flex;
          gap: 12px;
          max-width: 100%;
        }

        .message.user {
          flex-direction: row-reverse;
        }

        .message-avatar {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .message.bot .message-avatar {
          background: linear-gradient(135deg, #f8bbd0 0%, #f48fb1 100%);
          color: white;
        }

        .message.user .message-avatar {
          background: linear-gradient(135deg, #9575cd 0%, #7e5bef 100%);
          color: white;
        }

        .message-content {
          padding: 12px 16px;
          border-radius: 18px;
          max-width: 80%;
          line-height: 1.5;
        }

        .message.bot .message-content {
          background: #f7fafc;
          border-top-left-radius: 4px;
          color: #2d3748;
        }

        .message.user .message-content {
          background: linear-gradient(135deg, #7e5bef 0%, #6a3fb7 100%);
          color: white;
          border-top-right-radius: 4px;
        }

        .typing-indicator {
          display: flex;
          align-items: center;
          gap: 4px;
          padding: 12px 16px;
          background: #f7fafc;
          border-radius: 18px;
          border-top-left-radius: 4px;
        }

        .typing-indicator span {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #a0aec0;
          display: inline-block;
          animation: bounce 1.3s infinite ease-in-out;
        }

        .typing-indicator span:nth-child(2) {
          animation-delay: 0.15s;
        }

        .typing-indicator span:nth-child(3) {
          animation-delay: 0.3s;
        }

        .quick-replies {
          padding: 0 20px 16px;
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }

        .quick-reply-btn {
          padding: 8px 16px;
          border-radius: 18px;
          border: 1px solid #e2e8f0;
          background: white;
          color: #4a5568;
          font-size: 14px;
          cursor: pointer;
          transition: all 0.2s;
        }

        .quick-reply-btn:hover {
          background: #f7fafc;
          border-color: #cbd5e0;
        }

        .input-container {
          padding: 16px 20px;
          border-top: 1px solid #e2e8f0;
          background: #fafafa;
        }

        .input-wrapper {
          display: flex;
          align-items: flex-end;
          gap: 12px;
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          padding: 8px 12px;
        }

        .message-input {
          flex: 1;
          border: none;
          outline: none;
          resize: none;
          font-family: inherit;
          font-size: 16px;
          padding: 8px 0;
          max-height: 120px;
        }

        .input-actions {
          display: flex;
          gap: 8px;
        }

        .voice-btn, .send-btn {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          cursor: pointer;
          transition: all 0.2s;
        }

        .voice-btn {
          background: #f7fafc;
          color: #4a5568;
        }

        .voice-btn:hover {
          background: #edf2f7;
        }

        .send-btn {
          background: linear-gradient(135deg, #7e5bef 0%, #6a3fb7 100%);
          color: white;
        }

        .send-btn:disabled {
          background: #e2e8f0;
          cursor: not-allowed;
        }

        .itinerary-panel {
          background: white;
          border-radius: 16px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }

        .panel-header {
          padding: 20px;
          border-bottom: 1px solid #e2e8f0;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .panel-header h2 {
          margin: 0;
          font-size: 18px;
          color: #2d3748;
        }

        .download-btn {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          border: none;
          background: #f7fafc;
          color: #4a5568;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .download-btn:hover {
          background: #edf2f7;
        }

        .itinerary-content {
          flex: 1;
          overflow-y: auto;
          padding: 20px;
        }

        .empty-itinerary {
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          color: #a0aec0;
        }

        .empty-itinerary p {
          font-weight: 600;
          font-size: 18px;
          margin: 16px 0 8px;
        }

        .empty-itinerary span {
          font-size: 14px;
        }

        .itinerary-days {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .itinerary-day {
          background: linear-gradient(180deg, rgba(255,255,255,0.95), rgba(250,245,255,0.9));
          border-radius: 12px;
          padding: 16px;
          border: 1px solid rgba(230,214,255,0.7);
          box-shadow: 0 2px 10px rgba(149, 117, 205, 0.08);
        }

        .itinerary-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 12px;
        }

        .itinerary-header h3 {
          margin: 0 0 4px;
          color: #6a3fb7;
          font-size: 16px;
        }

        .itinerary-header p {
          margin: 0;
          font-size: 13px;
          color: #7e5bef;
        }

        .itinerary-actions button {
          padding: 6px 10px;
          border-radius: 8px;
          border: none;
          background: #f7fafc;
          color: #4a5568;
          font-size: 14px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .activities-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .activity-item {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .activity-input {
          flex: 1;
          padding: 8px 12px;
          border-radius: 8px;
          border: 1px solid #e2e8f0;
          font-family: inherit;
          font-size: 14px;
        }

        .remove-activity-btn {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          border: none;
          background: #fed7d7;
          color: #e53e3e;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .voice-indicator {
          position: fixed;
          bottom: 100px;
          left: 50%;
          transform: translateX(-50%);
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          padding: 20px;
          border-radius: 16px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
          display: flex;
          flex-direction: column;
          align-items: center;
          z-index: 1000;
        }

        .voice-pulse {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          background: linear-gradient(135deg, #7e5bef 0%, #6a3fb7 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          animation: pulse 1.5s infinite;
          margin-bottom: 12px;
        }

        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          backdrop-filter: blur(5px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
        }

        .modal-content {
          background: white;
          border-radius: 16px;
          width: 90%;
          max-width: 400px;
          overflow: hidden;
        }

        .modal-header {
          padding: 20px;
          border-bottom: 1px solid #e2e8f0;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .modal-header h3 {
          margin: 0;
          color: #2d3748;
        }

        .close-btn {
          border: none;
          background: none;
          cursor: pointer;
          color: #718096;
        }

        .modal-body {
          padding: 20px;
        }

        .modal-body p {
          margin: 0 0 16px;
          color: #718096;
        }

        .share-options {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 12px;
        }

        .share-option {
          padding: 12px;
          border-radius: 10px;
          border: 1px solid #e2e8f0;
          background: white;
          cursor: pointer;
          font-size: 14px;
          transition: all 0.2s;
        }

        .share-option:hover {
          background: #f7fafc;
          border-color: #cbd5e0;
        }

        @keyframes bounce {
          0%, 80%, 100% {
            transform: translateY(0);
          }
          40% {
            transform: translateY(-5px);
          }
        }

        @keyframes pulse {
          0% {
            box-shadow: 0 0 0 0 rgba(126, 91, 239, 0.4);
          }
          70% {
            box-shadow: 0 0 0 15px rgba(126, 91, 239, 0);
          }
          100% {
            box-shadow: 0 0 0 0 rgba(126, 91, 239, 0);
          }
        }

        @media (max-width: 968px) {
          .chatbot-main {
            grid-template-columns: 1fr;
            height: auto;
          }
          
          .itinerary-panel {
            order: -1;
            margin-bottom: 24px;
          }
        }
      `}</style>
    </div>
  );
}

export default ConversationalAIPage;