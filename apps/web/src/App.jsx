
import React from 'react';
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import { Toaster } from '@/components/ui/sonner.jsx';
import { AuthProvider } from '@/contexts/AuthContext.jsx';
import ScrollToTop from '@/components/ScrollToTop.jsx';
import ProtectedRoute from '@/components/ProtectedRoute.jsx';
import Header from '@/components/Header.jsx';
import Sidebar from '@/components/Sidebar.jsx';

import HomePage from '@/pages/HomePage.jsx';
import LoginPage from '@/pages/LoginPage.jsx';
import SignupPage from '@/pages/SignupPage.jsx';
import DashboardPage from '@/pages/DashboardPage.jsx';
import UserProfilePage from '@/pages/UserProfilePage.jsx';
import SettingsPage from '@/pages/SettingsPage.jsx';
import AIMentorPage from '@/pages/AIMentorPage.jsx';
import JEEPage from '@/pages/JEEPage.jsx';
import CodingPage from '@/pages/CodingPage.jsx';
import ComingSoonPage from '@/pages/ComingSoonPage.jsx';

const ProtectedLayout = ({ children }) => (
  <div className="min-h-screen bg-background">
    <Header />
    <div className="flex">
      <Sidebar />
      <main className="flex-1 overflow-x-hidden">{children}</main>
    </div>
  </div>
);

function App() {
  return (
    <Router>
      <AuthProvider>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          
          <Route path="/dashboard" element={<ProtectedRoute><ProtectedLayout><DashboardPage /></ProtectedLayout></ProtectedRoute>} />
          <Route path="/jee" element={<ProtectedRoute><ProtectedLayout><JEEPage /></ProtectedLayout></ProtectedRoute>} />
          <Route path="/coding" element={<ProtectedRoute><ProtectedLayout><CodingPage /></ProtectedLayout></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><ProtectedLayout><UserProfilePage /></ProtectedLayout></ProtectedRoute>} />
          <Route path="/settings" element={<ProtectedRoute><ProtectedLayout><SettingsPage /></ProtectedLayout></ProtectedRoute>} />
          <Route path="/ai-mentor" element={<ProtectedRoute><ProtectedLayout><AIMentorPage /></ProtectedLayout></ProtectedRoute>} />
          
          {/* Placeholder routes */}
          <Route path="/english" element={<ProtectedRoute><ProtectedLayout><ComingSoonPage /></ProtectedLayout></ProtectedRoute>} />
          <Route path="/skills" element={<ProtectedRoute><ProtectedLayout><ComingSoonPage /></ProtectedLayout></ProtectedRoute>} />
          <Route path="/calendar" element={<ProtectedRoute><ProtectedLayout><ComingSoonPage /></ProtectedLayout></ProtectedRoute>} />
          <Route path="/achievements" element={<ProtectedRoute><ProtectedLayout><ComingSoonPage /></ProtectedLayout></ProtectedRoute>} />
          
          <Route path="*" element={<ComingSoonPage />} />
        </Routes>
        <Toaster theme="dark" />
      </AuthProvider>
    </Router>
  );
}

export default App;
