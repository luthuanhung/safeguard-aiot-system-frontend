import { Route, Routes, Navigate } from 'react-router-dom'; // Thêm Navigate vào đây
import ProtectedRoute from './components/ProtectedRoute';
import PublicRoute from './components/PublicRoute';
import LandingPage from './pages/Home/LandingPage';
import HomePage from './pages/Home/HomePage';
import LoginPage from './pages/Login/LoginPage';
function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={
        <PublicRoute>
          <LoginPage />
        </PublicRoute>} 
      />

      {/* Protected Routes */}
      <Route path="/" element={
        <PublicRoute>
          <LandingPage />
        </PublicRoute>}  
      />
      
      <Route path="/home" element={
        <PublicRoute>
        </PublicRoute>}
      />
    </Routes>
  );
}

export default App;