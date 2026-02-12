import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Search, ShoppingBag, Heart, User } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';

const BottomNav: React.FC = () => {
    const { cart } = useCart();
    const { wishlist } = useWishlist();

    const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
    const wishlistCount = wishlist.length;

    const navItems = [
        { icon: <Home size={22} />, path: '/', label: 'Home' },
        { icon: <Search size={22} />, path: '/browse', label: 'Browse' },
        { icon: <ShoppingBag size={22} />, path: '/cart', label: 'Cart', badge: cartCount },
        { icon: <Heart size={22} />, path: '/favorites', label: 'Favorites', badge: wishlistCount },
        { icon: <User size={22} />, path: '/profile', label: 'Profile' },
    ];

    return (
        <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] glass h-20 px-6 flex items-center justify-between z-40 lg:rounded-b-[32px] border-t border-luxury-dark/5">
            {navItems.map((item) => (
                <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) =>
                        `flex flex-col items-center justify-center space-y-1 transition-colors ${isActive ? 'text-primary-soft' : 'text-luxury-dark/40'
                        }`
                    }
                >
                    {({ isActive }) => (
                        <>
                            <motion.div
                                whileTap={{ scale: 0.9 }}
                                className="relative"
                            >
                                {item.icon}
                                {item.badge !== undefined && item.badge > 0 && (
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        className="absolute -top-1.5 -right-1.5 min-w-[16px] h-[16px] px-1 bg-primary-soft text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-sm border border-white"
                                    >
                                        {item.badge}
                                    </motion.div>
                                )}
                                {isActive && (
                                    <motion.div
                                        layoutId="nav-dot"
                                        className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary-soft rounded-full"
                                    />
                                )}
                            </motion.div>
                        </>
                    )}
                </NavLink>
            ))}
        </nav>
    );
};

export default BottomNav;
