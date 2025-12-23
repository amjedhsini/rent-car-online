import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/authContext";
import { motion } from "framer-motion";

const AdminHeader = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className="fixed top-0 left-0 right-0 h-[70px] bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 flex justify-between items-center px-9 z-50 shadow-2xl border-b border-white/10"
        >
            {/* Logo/Brand */}
            <div className="flex items-center gap-4">
                <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="flex items-center gap-3"
                >
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                        <span className="text-white font-bold text-xl">A&J</span>
                    </div>
                    <div>
                        <h1 className="text-white font-bold text-lg">A&J Rentals</h1>
                        <p className="text-purple-300 text-xs">Admin Panel</p>
                    </div>
                </motion.div>
            </div>

            {/* Center - Current Page */}
            <div className="flex items-center gap-2 text-purple-300">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-sm font-medium">
                    {location.pathname === '/admin/dashboard' && 'Dashboard'}
                    {location.pathname === '/admin/users' && 'User Management'}
                    {location.pathname === '/admin/cars' && 'Car Management'}
                    {location.pathname === '/admin/reservations' && 'Reservation Management'}
                </span>
            </div>

            {/* Right - User Info & Logout */}
            <div className="flex items-center gap-4">
                {user && (
                    <>
                        {/* User Info */}
                        <div className="flex items-center gap-3 bg-white/5 backdrop-blur-sm px-4 py-2 rounded-xl border border-white/10">
                            <div className="w-9 h-9 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                                <span className="text-white font-bold text-sm">
                                    {user.username?.charAt(0).toUpperCase()}
                                </span>
                            </div>
                            <div className="text-left">
                                <p className="text-white font-semibold text-sm">{user.username}</p>
                                <p className="text-purple-300 text-xs">Administrator</p>
                            </div>
                        </div>

                        {/* Logout Button */}
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={handleLogout}
                            className="flex items-center gap-2 bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 text-white font-semibold px-6 py-2.5 rounded-xl transition-all duration-300 shadow-lg"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                            </svg>
                            Logout
                        </motion.button>
                    </>
                )}
            </div>
        </motion.nav>
    );
};

export default AdminHeader;
