import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, CreditCard, Truck, CheckCircle2, Fingerprint, Banknote, MapPin, Package, CreditCard as PaymentIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useOrders } from '../context/OrderContext';

const CheckoutPage: React.FC = () => {
    const navigate = useNavigate();
    const { total, clearCart, cart } = useCart();
    const { addOrder } = useOrders();
    const [step, setStep] = useState(1);
    const [isProcessing, setIsProcessing] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState<'card' | 'cod' | 'upi'>('card');
    const [address, setAddress] = useState({
        fullName: '',
        street: '',
        city: '',
        zip: ''
    });

    const handleAddressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setAddress(prev => ({ ...prev, [name]: value }));
    };

    const handleNext = () => {
        if (step < 3) {
            setStep(prev => prev + 1);
        } else {
            setIsProcessing(true);
            setTimeout(() => {
                const newOrder = {
                    id: `ORD-${Math.floor(Math.random() * 9000) + 1000}`,
                    date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
                    status: 'Tracking' as const,
                    total: total,
                    paymentMethod: paymentMethod === 'card' ? 'Credit Card' : paymentMethod === 'upi' ? 'UPI' : 'COD',
                    items: cart.map(item => ({ ...item }))
                };
                addOrder(newOrder);
                setIsProcessing(false);
                setStep(4);
                clearCart();
            }, 2000);
        }
    };

    return (
        <div className="p-6 pb-32 min-h-screen bg-bg-cream">
            <header className="mb-8 flex items-center space-x-4">
                {step < 4 && (
                    <button onClick={() => step > 1 ? setStep(step - 1) : navigate(-1)} className="p-2.5 bg-white rounded-full shadow-soft border border-luxury-dark/5">
                        <ChevronLeft size={18} />
                    </button>
                )}
                <h1 className="text-3xl font-serif text-luxury-dark tracking-tight">
                    {step === 4 ? 'Success' : 'Checkout'}
                </h1>
            </header>

            {/* Progress Indicator */}
            {step < 4 && (
                <div className="flex items-center justify-between mb-10 px-2">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="flex items-center flex-1 last:flex-none">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${step >= i ? 'bg-luxury-dark text-white' : 'bg-white text-luxury-dark/20 border border-luxury-dark/5'}`}>
                                {i}
                            </div>
                            {i < 3 && <div className={`h-0.5 flex-1 mx-2 transition-colors ${step > i ? 'bg-luxury-dark' : 'bg-luxury-dark/5'}`}></div>}
                        </div>
                    ))}
                </div>
            )}

            <AnimatePresence mode="wait">
                {step === 1 && (
                    <motion.div
                        key="step1"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                    >
                        <h3 className="text-xl font-serif">Shipping Address</h3>
                        <div className="space-y-4">
                            <input
                                type="text"
                                name="fullName"
                                value={address.fullName}
                                onChange={handleAddressChange}
                                placeholder="Full Name"
                                className="w-full p-4 rounded-2xl bg-white border border-luxury-dark/5 shadow-soft outline-none focus:border-primary-soft transition-colors"
                            />
                            <input
                                type="text"
                                name="street"
                                value={address.street}
                                onChange={handleAddressChange}
                                placeholder="Street Address"
                                className="w-full p-4 rounded-2xl bg-white border border-luxury-dark/5 shadow-soft outline-none focus:border-primary-soft transition-colors"
                            />
                            <div className="grid grid-cols-2 gap-4">
                                <input
                                    type="text"
                                    name="city"
                                    value={address.city}
                                    onChange={handleAddressChange}
                                    placeholder="City"
                                    className="w-full p-4 rounded-2xl bg-white border border-luxury-dark/5 shadow-soft outline-none focus:border-primary-soft transition-colors"
                                />
                                <input
                                    type="text"
                                    name="zip"
                                    value={address.zip}
                                    onChange={handleAddressChange}
                                    placeholder="Zip Code"
                                    className="w-full p-4 rounded-2xl bg-white border border-luxury-dark/5 shadow-soft outline-none focus:border-primary-soft transition-colors"
                                />
                            </div>
                        </div>

                        <div className="p-4 bg-primary-gold/5 rounded-2xl border border-primary-gold/10 flex items-center space-x-4">
                            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-primary-gold shadow-sm">
                                <Truck size={20} />
                            </div>
                            <div>
                                <p className="text-[10px] uppercase tracking-widest font-bold text-primary-gold">Estimated Delivery</p>
                                <p className="text-sm font-bold text-luxury-dark">Feb 17 - Feb 19, 2026</p>
                            </div>
                        </div>

                        <button
                            onClick={handleNext}
                            className="w-full py-4 bg-luxury-dark text-white rounded-3xl font-bold text-xs uppercase tracking-[0.2em] shadow-premium mt-8"
                        >
                            Continue to Payment
                        </button>
                    </motion.div>
                )}

                {step === 2 && (
                    <motion.div
                        key="step2"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                    >
                        <h3 className="text-xl font-serif">Payment Method</h3>


                        <div className="space-y-4">
                            <button
                                onClick={() => setPaymentMethod('card')}
                                className={`w-full p-4 bg-white border rounded-2xl flex items-center justify-between transition-all ${paymentMethod === 'card' ? 'border-primary-soft shadow-soft' : 'border-luxury-dark/5'}`}
                            >
                                <div className="flex items-center space-x-3">
                                    <div className="w-10 h-10 bg-bg-cream rounded-xl flex items-center justify-center text-luxury-dark"><CreditCard size={20} /></div>
                                    <span className="text-sm font-bold">Credit Card</span>
                                </div>
                                {paymentMethod === 'card' && <CheckCircle2 size={18} className="text-primary-soft" />}
                            </button>

                            <button
                                onClick={() => setPaymentMethod('upi')}
                                className={`w-full p-4 bg-white border rounded-2xl flex items-center justify-between transition-all ${paymentMethod === 'upi' ? 'border-primary-soft shadow-soft' : 'border-luxury-dark/5'}`}
                            >
                                <div className="flex items-center space-x-3">
                                    <div className="w-10 h-10 bg-bg-cream rounded-xl flex items-center justify-center text-luxury-dark"><Fingerprint size={20} /></div>
                                    <span className="text-sm font-bold">UPI Payment</span>
                                </div>
                                {paymentMethod === 'upi' && <CheckCircle2 size={18} className="text-primary-soft" />}
                            </button>

                            <button
                                onClick={() => setPaymentMethod('cod')}
                                className={`w-full p-4 bg-white border rounded-2xl flex items-center justify-between transition-all ${paymentMethod === 'cod' ? 'border-primary-soft shadow-soft' : 'border-luxury-dark/5'}`}
                            >
                                <div className="flex items-center space-x-3">
                                    <div className="w-10 h-10 bg-bg-cream rounded-xl flex items-center justify-center text-luxury-dark"><Banknote size={20} /></div>
                                    <span className="text-sm font-bold">Cash on Delivery</span>
                                </div>
                                {paymentMethod === 'cod' && <CheckCircle2 size={18} className="text-primary-soft" />}
                            </button>
                        </div>

                        <div className="pt-6 border-t border-luxury-dark/5 mt-6">
                            <div className="flex justify-between items-center mb-1">
                                <span className="text-xs text-luxury-dark/40 font-bold uppercase tracking-widest">Total Amount</span>
                                <span className="text-xl font-serif font-bold text-luxury-dark">${total.toFixed(2)}</span>
                            </div>
                            <p className="text-[10px] text-luxury-dark/30 italic">Includes all taxes and free shipping</p>
                        </div>

                        <button
                            onClick={handleNext}
                            className="w-full py-4 bg-luxury-dark text-white rounded-3xl font-bold text-xs uppercase tracking-[0.2em] shadow-premium mt-8"
                        >
                            Review Order
                        </button>
                    </motion.div>
                )}

                {step === 3 && (
                    <motion.div
                        key="step3"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6 pb-20"
                    >
                        <h3 className="text-xl font-serif">Review & Confirm</h3>

                        {/* Product Details Section */}
                        <div className="bg-white rounded-[32px] p-6 shadow-soft border border-luxury-dark/5 space-y-4">
                            <div className="flex items-center space-x-2 text-luxury-dark/40 mb-2">
                                <Package size={14} />
                                <span className="text-[10px] uppercase font-bold tracking-widest">Product Details</span>
                            </div>
                            <div className="space-y-3">
                                {cart.map((item) => (
                                    <div key={`${item.id}-${item.selectedSize}`} className="flex justify-between items-center text-sm">
                                        <div className="flex flex-col">
                                            <span className="font-bold text-luxury-dark">{item.name}</span>
                                            <span className="text-[10px] text-luxury-dark/40">Size: {item.selectedSize} × {item.quantity}</span>
                                        </div>
                                        <span className="font-serif font-bold text-luxury-dark">{item.price}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Payment Type & Total Section */}
                        <div className="bg-white rounded-[32px] p-6 shadow-soft border border-luxury-dark/5 space-y-4">
                            <div className="flex items-center space-x-2 text-luxury-dark/40 mb-2">
                                <PaymentIcon size={14} />
                                <span className="text-[10px] uppercase font-bold tracking-widest">Payment Type & Total</span>
                            </div>
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-luxury-dark/60 font-medium">Method</span>
                                <span className="font-bold text-luxury-dark uppercase">
                                    {paymentMethod === 'card' ? 'Credit Card' : paymentMethod === 'upi' ? 'UPI' : 'Cash on Delivery'}
                                </span>
                            </div>
                            <div className="pt-3 border-t border-luxury-dark/5 flex justify-between items-baseline">
                                <span className="text-[10px] uppercase font-bold tracking-widest text-luxury-dark/40">Total Amount</span>
                                <span className="text-2xl font-serif font-bold text-luxury-dark">${total.toFixed(2)}</span>
                            </div>
                            <div className="flex items-center space-x-2 text-green-500 bg-green-500/5 p-2 rounded-xl">
                                <Truck size={14} />
                                <span className="text-[10px] font-bold">Free Shipping Applied</span>
                            </div>
                        </div>

                        {/* Shipping Address Section */}
                        <div className="bg-white rounded-[32px] p-6 shadow-soft border border-luxury-dark/5 space-y-4">
                            <div className="flex items-center space-x-2 text-luxury-dark/40 mb-2">
                                <MapPin size={14} />
                                <span className="text-[10px] uppercase font-bold tracking-widest">Review Address</span>
                            </div>
                            <div className="text-sm">
                                <p className="font-bold text-luxury-dark">{address.fullName || 'Wait... Name?'}</p>
                                <p className="text-luxury-dark/60 mt-1">{address.street || 'No street?'}</p>
                                <p className="text-luxury-dark/60">{address.city}{address.city && address.zip ? ', ' : ''}{address.zip}</p>
                            </div>
                        </div>

                        <button
                            disabled={isProcessing}
                            onClick={handleNext}
                            className={`w-full py-4 bg-luxury-dark text-white rounded-3xl font-bold text-xs uppercase tracking-[0.2em] shadow-premium mt-4 flex items-center justify-center space-x-3 ${isProcessing ? 'opacity-70' : ''}`}
                        >
                            {isProcessing ? (
                                <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }} className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full" />
                            ) : (
                                <span>Confirm Order</span>
                            )}
                        </button>
                    </motion.div>
                )}

                {step === 4 && (
                    <motion.div
                        key="step4"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex flex-col items-center justify-center py-20 text-center relative overflow-hidden"
                    >
                        {/* Confetti Particles */}
                        {[...Array(12)].map((_, i) => (
                            <motion.div
                                key={i}
                                initial={{
                                    x: 0,
                                    y: 0,
                                    opacity: 1,
                                    scale: Math.random() * 0.5 + 0.5,
                                    rotate: 0
                                }}
                                animate={{
                                    x: (Math.random() - 0.5) * 400,
                                    y: (Math.random() - 0.5) * 400,
                                    opacity: 0,
                                    rotate: 360
                                }}
                                transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
                                className={`absolute w-3 h-3 rounded-full ${['bg-primary-soft', 'bg-primary-gold', 'bg-green-400', 'bg-blue-400'][i % 4]}`}
                            />
                        ))}

                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: "spring", damping: 10, delay: 0.1 }}
                            className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mb-10 shadow-lg shadow-green-500/20"
                        >
                            <CheckCircle2 size={48} className="text-white" />
                        </motion.div>
                        <h2 className="text-3xl font-serif mb-4 text-luxury-dark">Order Confirmed!</h2>
                        <p className="text-sm text-luxury-dark/40 mb-10 max-w-[240px]">Thank you for your purchase. We've sent the confirmation to your email.</p>
                        <button
                            onClick={() => navigate('/')}
                            className="px-10 py-4 bg-luxury-dark text-white rounded-full text-xs font-bold uppercase tracking-widest shadow-premium"
                        >
                            Back to Home
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default CheckoutPage;
