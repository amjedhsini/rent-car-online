import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';

import Header from './components/Header';
import AdminHeader from './components/AdminHeader';
import Home from './components/Home';
import Login from './components/Login';
import './App.css';
import SignUp from './components/Signup';
import ForgotPassword from './components/ForgotPassword';
import Voiture from './components/Voiture';
import Reservation from './components/Reservation';
import Categorie from './components/Categorie';
import CategoryDetail from './components/CategorieDetails';
import PrivateRoute from './components/PrivateRoute';
import { AuthProvider } from './context/authContext';
import Recherche from './components/Recherche';
import VoitureDetail from './components/VoitureDetail';
import AddCar from './components/AddCar';
import AdminDashboard from './components/AdminDashboard';
import AdminUsers from './components/AdminUsers';
import AdminCars from './components/AdminCars';
import AdminReservations from './components/AdminReservations';

function AppContent() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <>
      {/* Conditionally render header based on route */}
      {isAdminRoute ? <AdminHeader /> : <Header />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/forgotpassword" element={<ForgotPassword />} />
        <Route path="/category/:type" element={<CategoryDetail />} />
        <Route path="/search" element={<Recherche />} />

        {/* Only protect the Reservation route */}
        <Route
          path="/reservation"
          element={
            <PrivateRoute>
              <Reservation />
            </PrivateRoute>
          }
        />

        {/* Non-protected routes */}
        <Route path="/voiture" element={<Voiture />} />
        <Route path="/voiture/:id" element={<VoitureDetail />} />
        <Route path="/categorie" element={<Categorie />} />
        <Route path="/category/:categoryName" element={<CategoryDetail />} />
        <Route path="/addcar" element={<AddCar />} />

        {/* Admin routes - use regular login, it will redirect admins to dashboard */}
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/users" element={<AdminUsers />} />
        <Route path="/admin/cars" element={<AdminCars />} />
        <Route path="/admin/reservations" element={<AdminReservations />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
