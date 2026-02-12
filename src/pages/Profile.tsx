import React from 'react';
import { motion } from 'framer-motion';
import { Package, History, LogOut, ChevronRight, Settings, CreditCard, MapPin, Bell } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProfilePage: React.FC = () => {
    const navigate = useNavigate();
    const { user, logout } = useAuth();

    const menuItems = [
        { icon: <Package size={20} />, label: 'Tracking Order', color: 'text-primary-soft', path: '/orders' },
        { icon: <History size={20} />, label: 'Order Placed', color: 'text-luxury-dark', path: '/orders' },
        { icon: <CreditCard size={20} />, label: 'Payment Methods', color: 'text-luxury-dark', path: '/payment-methods' },
        { icon: <MapPin size={20} />, label: 'Shipping Addresses', color: 'text-luxury-dark', path: '/addresses' },
        { icon: <Bell size={20} />, label: 'Notifications', color: 'text-luxury-dark', path: '/notifications' },
        { icon: <Settings size={20} />, label: 'Settings', color: 'text-luxury-dark', path: '/settings' },
    ];

    const handleLogout = () => {
        logout();
        navigate('/auth');
    };

    if (!user) {
        navigate('/auth');
        return null;
    }

    return (
        <div className="min-h-screen bg-bg-cream px-6 pt-10 pb-32">
            <header className="mb-10 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="relative inline-block mb-6"
                >
                    <div className="w-24 h-24 rounded-full border-2 border-primary-soft p-1">
                        <div className="w-full h-full rounded-full overflow-hidden bg-luxury-dark/5 flex items-center justify-center">
                            <span className="text-2xl font-serif text-luxury-dark">
                                {user.name.split(' ').map(n => n[0]).join('')}
                            </span>
                        </div>
                    </div>
                </motion.div>
                <h1 className="text-3xl font-serif text-luxury-dark mb-1">{user.name}</h1>
                <p className="text-[10px] text-luxury-dark/40 uppercase tracking-[0.2em] font-bold">{user.membership}</p>
            </header>

            <div className="space-y-4">
                {menuItems.map((item, index) => (
                    <motion.button
                        key={item.label}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        onClick={() => navigate(item.path)}
                        className="w-full bg-white p-5 rounded-[24px] flex items-center justify-between shadow-soft border border-luxury-dark/5 group transition-all active:scale-[0.98]"
                    >
                        <div className="flex items-center space-x-4">
                            <div className={`w-10 h-10 rounded-xl bg-bg-cream flex items-center justify-center ${item.color}`}>
                                {item.icon}
                            </div>
                            <span className="text-sm font-bold text-luxury-dark">{item.label}</span>
                        </div>
                        <ChevronRight size={18} className="text-luxury-dark/20 group-hover:text-primary-soft transition-colors" />
                    </motion.button>
                ))}

                <motion.button
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: menuItems.length * 0.05 }}
                    onClick={handleLogout}
                    className="w-full bg-white p-5 rounded-[24px] flex items-center space-x-4 shadow-soft border border-luxury-dark/5 text-red-500 mt-6 active:scale-[0.98]"
                >
                    <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center">
                        <LogOut size={20} />
                    </div>
                    <span className="text-sm font-bold">Log Out</span>
                </motion.button>
            </div>
        </div>
    );
};

export default ProfilePage;
