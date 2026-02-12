import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, CheckCircle2, Truck, Box } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useOrders } from '../context/OrderContext';

const OrdersPage: React.FC = () => {
    const navigate = useNavigate();
    const { orders } = useOrders();
    const [activeTab, setActiveTab] = useState<'tracking' | 'history'>('tracking');

    const trackingOrders = orders.filter(o => o.status === 'Tracking');
    const pastOrders = orders.filter(o => o.status !== 'Tracking');

    return (
        <div className="min-h-screen bg-bg-cream px-6 py-12 pb-32">
            <button onClick={() => navigate(-1)} className="mb-8 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-soft text-luxury-dark active:scale-95">
                <ChevronLeft size={20} />
            </button>

            <header className="mb-8">
                <h1 className="text-3xl font-serif text-luxury-dark mb-2">My Orders</h1>
                <p className="text-luxury-dark/40 text-sm italic">Manage your premium purchases</p>
            </header>

            <div className="flex space-x-2 bg-white/50 p-1 rounded-2xl mb-8 border border-luxury-dark/5">
                <button
                    onClick={() => setActiveTab('tracking')}
                    className={`flex-1 py-3 rounded-[14px] text-[10px] font-bold uppercase tracking-widest transition-all ${activeTab === 'tracking' ? 'bg-luxury-dark text-white shadow-premium' : 'text-luxury-dark/40'}`}
                >
                    Tracking
                </button>
                <button
                    onClick={() => setActiveTab('history')}
                    className={`flex-1 py-3 rounded-[14px] text-[10px] font-bold uppercase tracking-widest transition-all ${activeTab === 'history' ? 'bg-luxury-dark text-white shadow-premium' : 'text-luxury-dark/40'}`}
                >
                    History
                </button>
            </div>

            <AnimatePresence mode="wait">
                <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="space-y-4"
                >
                    {(activeTab === 'tracking' ? trackingOrders : pastOrders).length > 0 ? (
                        (activeTab === 'tracking' ? trackingOrders : pastOrders).map((order) => (
                            <div key={order.id} className="bg-white rounded-[32px] p-6 shadow-soft border border-luxury-dark/5 space-y-4">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <p className="text-[10px] font-bold uppercase tracking-widest text-luxury-dark/40 mb-1">{order.id}</p>
                                        <div className="flex items-center space-x-2">
                                            {order.status === 'Tracking' ? <Truck size={16} className="text-primary-soft" /> : <CheckCircle2 size={16} className="text-green-500" />}
                                            <span className={`text-xs font-bold ${order.status === 'Tracking' ? 'text-primary-soft' : 'text-green-500'}`}>{order.status}</span>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-[10px] font-bold uppercase tracking-widest text-luxury-dark/40 mb-1">{order.date}</p>
                                        <p className="font-serif font-bold text-luxury-dark">${order.total.toFixed(2)}</p>
                                    </div>
                                </div>
                                <div className="space-y-2 pt-4 border-t border-luxury-dark/5">
                                    {order.items.map((item, i) => (
                                        <div key={i} className="flex justify-between items-center text-xs">
                                            <span className="text-luxury-dark/60 font-medium">{item.name} <span className="text-luxury-dark/30 ml-1">× {item.quantity}</span></span>
                                            <span className="font-bold text-luxury-dark">{item.price}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="text-center py-20 bg-white/30 rounded-[32px] border border-dashed border-luxury-dark/10">
                            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 text-luxury-dark/10 shadow-soft">
                                <Box size={32} />
                            </div>
                            <p className="text-luxury-dark/40 text-sm font-medium">No orders found</p>
                        </div>
                    )}
                </motion.div>
            </AnimatePresence>
        </div>
    );
};

export default OrdersPage;
