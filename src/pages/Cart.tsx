import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Plus, Minus, ChevronRight, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const CartPage: React.FC = () => {
    const { cart, removeFromCart, updateQuantity, total } = useCart();
    const navigate = useNavigate();

    return (
        <div className="p-6 pb-32 min-h-screen bg-bg-cream">
            <header className="mb-8 flex items-center justify-between">
                <h1 className="text-3xl font-serif text-luxury-dark tracking-tight">Your Bag</h1>
                <span className="text-xs font-bold uppercase tracking-widest text-luxury-dark/40">{cart.length} Items</span>
            </header>

            {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                    <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-6 shadow-soft">
                        <ShoppingBag size={32} className="text-luxury-dark/20" />
                    </div>
                    <h3 className="text-lg font-serif mb-2 text-luxury-dark">Your bag is empty</h3>
                    <p className="text-sm text-luxury-dark/40 mb-8 max-w-[200px]">Looks like you haven't added anything to your bag yet.</p>
                    <button
                        onClick={() => navigate('/')}
                        className="px-8 py-3 bg-luxury-dark text-white rounded-full text-xs font-bold uppercase tracking-widest"
                    >
                        Start Shopping
                    </button>
                </div>
            ) : (
                <div className="space-y-4">
                    <AnimatePresence mode="popLayout">
                        {cart.map((item) => (
                            <motion.div
                                layout
                                key={`${item.id}-${item.selectedSize}`}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                className="bg-white rounded-[32px] p-4 flex items-center shadow-soft border border-luxury-dark/5"
                            >
                                <div className="w-20 h-24 bg-bg-cream rounded-2xl overflow-hidden flex-shrink-0">
                                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                </div>

                                <div className="ml-4 flex-1">
                                    <div className="flex justify-between items-start mb-1">
                                        <h4 className="font-serif text-base text-luxury-dark leading-tight">{item.name}</h4>
                                        {item.selectedSize && (
                                            <span className="text-[10px] bg-bg-cream px-2 py-0.5 rounded text-luxury-dark/60 font-bold uppercase tracking-widest">{item.selectedSize}</span>
                                        )}
                                    </div>
                                    <p className="text-xs text-luxury-dark/40 font-bold mb-3">{item.price}</p>

                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center space-x-3 bg-bg-cream px-3 py-1.5 rounded-full">
                                            <button
                                                onClick={() => updateQuantity(item.id, -1, item.selectedSize)}
                                                className="text-luxury-dark/60 hover:text-luxury-dark transition-colors"
                                            >
                                                <Minus size={14} />
                                            </button>
                                            <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(item.id, 1, item.selectedSize)}
                                                className="text-luxury-dark/60 hover:text-luxury-dark transition-colors"
                                            >
                                                <Plus size={14} />
                                            </button>
                                        </div>

                                        <button
                                            onClick={() => removeFromCart(item.id, item.selectedSize)}
                                            className="p-2 text-luxury-dark/20 hover:text-red-400 transition-colors"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>

                    {/* Order Summary Card */}
                    <div className="mt-10 bg-white rounded-[40px] p-8 shadow-premium border border-luxury-dark/5">
                        <h3 className="text-xl font-serif mb-6">Order Summary</h3>
                        <div className="space-y-4 mb-6">
                            <div className="flex justify-between text-sm">
                                <span className="text-luxury-dark/40">Subtotal</span>
                                <span className="font-bold">${total.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-luxury-dark/40">Shipping</span>
                                <span className="font-bold text-green-500">Free</span>
                            </div>
                            <div className="h-px bg-luxury-dark/5 my-2"></div>
                            <div className="flex justify-between text-lg">
                                <span className="font-serif">Total</span>
                                <span className="font-serif font-bold">${total.toFixed(2)}</span>
                            </div>
                        </div>

                        <motion.button
                            whileTap={{ scale: 0.98 }}
                            onClick={() => navigate('/checkout')}
                            className="w-full py-4 bg-luxury-dark text-white rounded-3xl font-bold text-xs uppercase tracking-[0.2em] flex items-center justify-center space-x-3 shadow-premium"
                        >
                            <span>Checkout</span>
                            <ChevronRight size={18} />
                        </motion.button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CartPage;
