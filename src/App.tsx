import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import DashboardLayout from './layouts/DashboardLayout';
import Dashboard from './pages/Dashboard';
import OverallAnalysis from './pages/OverallAnalysis';
import Incidents from './pages/Incidents';
import Deployments from './pages/Deployments';
import Team from './pages/Team';
import AdminUserManagement from './pages/AdminUserManagement';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Chat from './pages/Chat';
import Settings from './pages/Settings';
import NewIncident from './pages/NewIncident';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { UserProvider } from './context/UserContext';
import { IncidentProvider } from './context/IncidentContext';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

function AdminRoute({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  if (!user || user.role !== 'ADMIN') return <Navigate to="/" replace />;
  return <>{children}</>;
}

export default function App() {
  return (
    <ThemeProvider>
      <UserProvider>
        <IncidentProvider>
          <AuthProvider>
            <BrowserRouter>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              
              <Route path="/" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
                <Route index element={<Dashboard />} />
                <Route path="analysis" element={<OverallAnalysis />} />
                <Route path="incidents" element={<Incidents />} />
                <Route path="incidents/new" element={<NewIncident />} />
                <Route path="deployments" element={<Deployments />} />
                <Route path="team" element={<Team />} />
                <Route path="chat" element={<Chat />} />
                <Route path="settings" element={<Settings />} />
                <Route path="admin/users" element={<AdminRoute><AdminUserManagement /></AdminRoute>} />
              </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
      </IncidentProvider>
      </UserProvider>
    </ThemeProvider>
  );
}
