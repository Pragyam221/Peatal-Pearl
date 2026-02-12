import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import ProductCard from '../components/product/ProductCard';
import { useNavigate } from 'react-router-dom';

const FavoritesPage: React.FC = () => {
    const { wishlist } = useWishlist();
    const navigate = useNavigate();

    return (
        <div className="p-6 pb-32 min-h-screen bg-bg-cream">
            <header className="mb-8 flex items-center justify-between">
                <h1 className="text-3xl font-serif text-luxury-dark tracking-tight">Your Wishlist</h1>
                <span className="text-xs font-bold uppercase tracking-widest text-luxury-dark/40">{wishlist.length} Items</span>
            </header>

            {wishlist.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                    <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-6 shadow-soft">
                        <Heart size={32} className="text-luxury-dark/20" />
                    </div>
                    <h3 className="text-lg font-serif mb-2 text-luxury-dark">Wishlist is empty</h3>
                    <p className="text-sm text-luxury-dark/40 mb-8 max-w-[200px]">Save items you love here for later.</p>
                    <button
                        onClick={() => navigate('/')}
                        className="px-8 py-3 bg-luxury-dark text-white rounded-full text-xs font-bold uppercase tracking-widest"
                    >
                        Start Exploring
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-2 gap-x-4 gap-y-8">
                    <AnimatePresence mode="popLayout">
                        {wishlist.map((product) => (
                            <motion.div
                                layout
                                key={product.id}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3 }}
                            >
                                <ProductCard {...product} />
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            )}
        </div>
    );
};

export default FavoritesPage;
