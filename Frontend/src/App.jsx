// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './hooks/useAuth';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar'; // Import the Navbar

import WelcomePage from './pages/WelcomePage';
import ItineraryDetailPage from './pages/ItineraryDetailPage';
import ProfilePage from './pages/ProfilePage';
import ErrorPage from './pages/ErrorPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ConversationalAIPage from './pages/ConversationalAIPage';

// Auth-related pages
import ForgotPassword from './pages/ForgotPassword';
import OTPVerification from './pages/OTPVerification';
import ResetPassword from './pages/ResetPassword';
import AuthSuccess from './pages/AuthSuccess';
import SocialLogin from './pages/SocialLogin';

import './App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
    
        <Routes>
          {/* Auth Pages */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/otp-verification" element={<OTPVerification />} />
          <Route path="/auth/success" element={<AuthSuccess />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/auth/social" element={<SocialLogin />} />

          {/* Main Pages */}
          <Route path="/" element={<WelcomePage />} />
          <Route path="/ItineraryDetailPage" element={<ItineraryDetailPage />} />
          <Route path="/ConversationalAIPage" element={<ConversationalAIPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="*" element={<ErrorPage />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;