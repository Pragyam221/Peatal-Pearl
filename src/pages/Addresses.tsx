import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, Plus, Check, Trash2, Home, Briefcase } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AddressesPage: React.FC = () => {
    const navigate = useNavigate();
    const [showAddForm, setShowAddForm] = useState(false);
    const [addresses] = useState([
        { id: 1, type: 'Home', name: 'Tiffany Anderson', street: '123 Luxury Lane', city: 'Beverly Hills', zip: '90210', isDefault: true },
        { id: 2, type: 'Work', name: 'Tiffany Anderson', street: '456 Fashion Ave', city: 'New York', zip: '10001', isDefault: false },
    ]);

    return (
        <div className="min-h-screen bg-bg-cream px-6 py-12 pb-32">
            <div className="flex justify-between items-center mb-8">
                <button onClick={() => navigate(-1)} className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-soft text-luxury-dark active:scale-95">
                    <ChevronLeft size={20} />
                </button>
                <button
                    onClick={() => setShowAddForm(true)}
                    className="flex items-center space-x-2 px-4 py-2 bg-luxury-dark text-white rounded-full text-[10px] font-bold uppercase tracking-widest shadow-premium active:scale-95"
                >
                    <Plus size={14} />
                    <span>Add New</span>
                </button>
            </div>

            <header className="mb-8">
                <h1 className="text-3xl font-serif text-luxury-dark mb-2">My Addresses</h1>
                <p className="text-luxury-dark/40 text-sm">Where should we send your beauty treasures?</p>
            </header>

            <div className="space-y-4">
                {addresses.map((addr) => (
                    <motion.div
                        key={addr.id}
                        layout
                        className="bg-white rounded-[32px] p-6 shadow-soft border border-luxury-dark/5 relative group overflow-hidden"
                    >
                        <div className="flex items-start justify-between relative z-10">
                            <div className="flex items-center space-x-3 mb-4">
                                <div className="w-10 h-10 bg-luxury-dark/5 rounded-xl flex items-center justify-center text-luxury-dark">
                                    {addr.type === 'Home' ? <Home size={20} /> : <Briefcase size={20} />}
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold uppercase tracking-widest text-primary-soft">{addr.type}</p>
                                    <h3 className="text-sm font-bold text-luxury-dark">{addr.name}</h3>
                                </div>
                            </div>
                            {addr.isDefault && (
                                <div className="bg-green-500/10 text-green-600 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest flex items-center space-x-1">
                                    <Check size={12} />
                                    <span>Default</span>
                                </div>
                            )}
                        </div>

                        <div className="space-y-1 text-sm text-luxury-dark/60">
                            <p>{addr.street}</p>
                            <p>{addr.city}, {addr.zip}</p>
                        </div>

                        <div className="mt-6 flex space-x-3">
                            <button className="flex-1 py-3 border border-luxury-dark/5 rounded-2xl text-[10px] font-bold uppercase tracking-widest text-luxury-dark/40 hover:text-luxury-dark hover:border-luxury-dark/20 transition-all">Edit</button>
                            <button className="w-12 h-12 flex items-center justify-center border border-red-100 rounded-2xl text-red-400 hover:bg-red-50 transition-all"><Trash2 size={18} /></button>
                        </div>
                    </motion.div>
                ))}
            </div>

            <AnimatePresence>
                {showAddForm && (
                    <motion.div
                        initial={{ opacity: 0, y: 100 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 100 }}
                        className="fixed inset-0 z-50 bg-black/20 backdrop-blur-sm flex items-end"
                    >
                        <div className="bg-bg-cream w-full rounded-t-[40px] p-8 shadow-2xl h-[85vh] overflow-y-auto">
                            <div className="flex justify-between items-center mb-8">
                                <h2 className="text-2xl font-serif text-luxury-dark">Add New Address</h2>
                                <button onClick={() => setShowAddForm(false)} className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-soft"><Plus size={20} className="rotate-45" /></button>
                            </div>
                            <form className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <button type="button" className="py-4 rounded-2xl bg-luxury-dark text-white text-[10px] font-bold uppercase tracking-widest">Home</button>
                                    <button type="button" className="py-4 rounded-2xl bg-white border border-luxury-dark/5 text-luxury-dark/40 text-[10px] font-bold uppercase tracking-widest">Work</button>
                                </div>
                                <input type="text" placeholder="Full Name" className="w-full p-4 rounded-2xl bg-white border border-luxury-dark/5 shadow-soft" />
                                <input type="text" placeholder="Street Address" className="w-full p-4 rounded-2xl bg-white border border-luxury-dark/5 shadow-soft" />
                                <div className="grid grid-cols-2 gap-4">
                                    <input type="text" placeholder="City" className="w-full p-4 rounded-2xl bg-white border border-luxury-dark/5 shadow-soft" />
                                    <input type="text" placeholder="Zip Code" className="w-full p-4 rounded-2xl bg-white border border-luxury-dark/5 shadow-soft" />
                                </div>
                                <button type="button" className="w-full py-4 bg-luxury-dark text-white rounded-3xl font-bold text-xs uppercase tracking-[0.2em] shadow-premium mt-4">Save Address</button>
                            </form>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default AddressesPage;
