import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function AdminReservations() {
    const [reservations, setReservations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [editingReservation, setEditingReservation] = useState(null);
    const [formData, setFormData] = useState({});
    const navigate = useNavigate();

    useEffect(() => {
        fetchReservations();
    }, []);

    const fetchReservations = async () => {
        try {
            const token = localStorage.getItem('token');
            if (!token) {
                navigate('/login');
                return;
            }

            const response = await fetch('http://localhost:8000/api/admin/reservations', {
                headers: {
                    'Authorization': `Bearer ${token}`,
                },
            });

            if (!response.ok) {
                if (response.status === 403 || response.status === 401) {
                    navigate('/login');
                    return;
                }
                throw new Error('Failed to fetch reservations');
            }

            const data = await response.json();
            setReservations(data.reservations);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (reservation) => {
        setEditingReservation(reservation._id);
        setFormData({
            fullName: reservation.fullName,
            email: reservation.email,
            pickupDate: new Date(reservation.pickupDate).toISOString().split('T')[0],
            returnDate: new Date(reservation.returnDate).toISOString().split('T')[0],
        });
    };

    const handleUpdate = async (reservationId) => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`http://localhost:8000/api/admin/reservations/${reservationId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                },
                body: JSON.stringify(formData),
            });

            if (!response.ok) throw new Error('Failed to update reservation');

            await fetchReservations();
            setEditingReservation(null);
            setFormData({});
        } catch (err) {
            alert(err.message);
        }
    };

    const handleDelete = async (reservationId) => {
        if (!window.confirm('Are you sure you want to delete this reservation?')) return;

        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`http://localhost:8000/api/admin/reservations/${reservationId}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`,
                },
            });

            if (!response.ok) throw new Error('Failed to delete reservation');

            await fetchReservations();
        } catch (err) {
            alert(err.message);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
                <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-purple-500"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-8 pt-24">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                    >
                        <h1 className="text-4xl font-bold text-white mb-2">Reservation Management</h1>
                        <p className="text-purple-300">Manage all car reservations</p>
                    </motion.div>
                    <motion.button
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        onClick={() => navigate('/admin/dashboard')}
                        className="bg-white/10 hover:bg-white/20 text-white font-semibold py-3 px-6 rounded-xl border border-white/20 transition-all duration-300"
                    >
                        ← Back to Dashboard
                    </motion.button>
                </div>

                {error && (
                    <div className="bg-red-500/20 border border-red-500/50 text-red-300 px-4 py-3 rounded-xl mb-6">
                        {error}
                    </div>
                )}

                {/* Reservations Table */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 overflow-hidden"
                >
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-white/5">
                                <tr>
                                    <th className="text-left text-purple-300 font-semibold py-4 px-6">Customer</th>
                                    <th className="text-left text-purple-300 font-semibold py-4 px-6">Email</th>
                                    <th className="text-left text-purple-300 font-semibold py-4 px-6">Car</th>
                                    <th className="text-left text-purple-300 font-semibold py-4 px-6">Pickup Date</th>
                                    <th className="text-left text-purple-300 font-semibold py-4 px-6">Return Date</th>
                                    <th className="text-left text-purple-300 font-semibold py-4 px-6">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {reservations.map((reservation, index) => (
                                    <motion.tr
                                        key={reservation._id}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.05 }}
                                        className="border-t border-white/10 hover:bg-white/5 transition-colors"
                                    >
                                        {editingReservation === reservation._id ? (
                                            <>
                                                <td className="py-4 px-6">
                                                    <input
                                                        type="text"
                                                        value={formData.fullName}
                                                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                                                        className="w-full px-3 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:border-purple-500"
                                                    />
                                                </td>
                                                <td className="py-4 px-6">
                                                    <input
                                                        type="email"
                                                        value={formData.email}
                                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                        className="w-full px-3 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:border-purple-500"
                                                    />
                                                </td>
                                                <td className="py-4 px-6 text-white">
                                                    {reservation.car?.name || 'N/A'}
                                                </td>
                                                <td className="py-4 px-6">
                                                    <input
                                                        type="date"
                                                        value={formData.pickupDate}
                                                        onChange={(e) => setFormData({ ...formData, pickupDate: e.target.value })}
                                                        className="w-full px-3 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:border-purple-500"
                                                    />
                                                </td>
                                                <td className="py-4 px-6">
                                                    <input
                                                        type="date"
                                                        value={formData.returnDate}
                                                        onChange={(e) => setFormData({ ...formData, returnDate: e.target.value })}
                                                        className="w-full px-3 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:border-purple-500"
                                                    />
                                                </td>
                                                <td className="py-4 px-6">
                                                    <div className="flex gap-2">
                                                        <button
                                                            onClick={() => handleUpdate(reservation._id)}
                                                            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-colors"
                                                        >
                                                            Save
                                                        </button>
                                                        <button
                                                            onClick={() => {
                                                                setEditingReservation(null);
                                                                setFormData({});
                                                            }}
                                                            className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors"
                                                        >
                                                            Cancel
                                                        </button>
                                                    </div>
                                                </td>
                                            </>
                                        ) : (
                                            <>
                                                <td className="py-4 px-6 text-white">{reservation.fullName}</td>
                                                <td className="py-4 px-6 text-purple-300">{reservation.email}</td>
                                                <td className="py-4 px-6">
                                                    <div className="flex items-center gap-3">
                                                        {reservation.car?.image && (
                                                            <img
                                                                src={reservation.car.image}
                                                                alt={reservation.car.name}
                                                                className="w-12 h-12 rounded-lg object-cover"
                                                            />
                                                        )}
                                                        <div>
                                                            <p className="text-white font-semibold">{reservation.car?.name || 'N/A'}</p>
                                                            <p className="text-purple-300 text-sm">{reservation.car?.type || 'N/A'}</p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="py-4 px-6 text-purple-300">
                                                    {new Date(reservation.pickupDate).toLocaleDateString()}
                                                </td>
                                                <td className="py-4 px-6 text-purple-300">
                                                    {new Date(reservation.returnDate).toLocaleDateString()}
                                                </td>
                                                <td className="py-4 px-6">
                                                    <div className="flex gap-2">
                                                        <button
                                                            onClick={() => handleEdit(reservation)}
                                                            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors"
                                                        >
                                                            Edit
                                                        </button>
                                                        <button
                                                            onClick={() => handleDelete(reservation._id)}
                                                            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors"
                                                        >
                                                            Delete
                                                        </button>
                                                    </div>
                                                </td>
                                            </>
                                        )}
                                    </motion.tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </motion.div>

                {reservations.length === 0 && !loading && (
                    <div className="text-center py-12">
                        <p className="text-purple-300 text-lg">No reservations found.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
