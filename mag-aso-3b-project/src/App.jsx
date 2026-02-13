import { Routes, Route, Navigate, BrowserRouter } from 'react-router-dom';
import { useState } from 'react';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Layout from './components/Layout';

export default function App() {
  const [user, setUser] = useState(null);

  // Helper to wrap pages with the Sidebar/Navbar/Footer
  const ProtectedRoute = ({ children }) => {
    if (!user) return <Navigate to="/login" />;
    return <Layout user={user} onLogout={() => setUser(null)}>{children}</Layout>;
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login setUser={setUser} />} />
        
        {/* All these routes now have content so they won't be blank */}
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard user={user} /></ProtectedRoute>} />
        <Route path="/users" element={<ProtectedRoute><h1 className="text-4xl font-black italic">CLIMBER COMMUNITY</h1><p>List of local climbers will appear here.</p></ProtectedRoute>} />
        <Route path="/reports" element={<ProtectedRoute><h1 className="text-4xl font-black italic">ASCENT REPORTS</h1><p>Your climbing statistics and charts.</p></ProtectedRoute>} />
        <Route path="/settings" element={<ProtectedRoute><h1 className="text-4xl font-black italic">SETTINGS</h1><p>Manage your climber profile.</p></ProtectedRoute>} />

        <Route path="/" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}