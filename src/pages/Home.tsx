import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Bell } from 'lucide-react';
import CategoryFilters from '../components/ui/CategoryFilters';
import ProductCard from '../components/product/ProductCard';

import { PRODUCTS, FEATURED_PRODUCT } from '../data/products';

const HomePage: React.FC = () => {
    const [selectedCategory, setSelectedCategory] = useState('All');

    const filteredProducts = selectedCategory === 'All'
        ? PRODUCTS
        : PRODUCTS.filter(p => p.category === selectedCategory);

    return (
        <div className="pb-32">
            {/* Header */}
            <header className="px-6 pt-10 pb-4 flex items-center justify-between sticky top-0 bg-white/90 backdrop-blur-xl z-30 border-b border-luxury-dark/5">
                <div className="flex-1">
                    <button className="p-2.5 bg-white border border-luxury-dark/5 rounded-full shadow-soft text-luxury-dark/60">
                        <Search size={18} />
                    </button>
                </div>

                <div className="flex-[2] flex flex-col items-center">
                    <h1 className="text-xl font-serif text-luxury-dark font-bold tracking-tight">
                        P&P
                    </h1>
                </div>

                <div className="flex-1 flex justify-end">
                    <div className="relative">
                        <button className="p-2.5 bg-white border border-luxury-dark/5 rounded-full shadow-soft text-luxury-dark/60">
                            <Bell size={18} />
                        </button>
                        <span className="absolute top-2.5 right-2.5 w-1.5 h-1.5 bg-primary-soft rounded-full"></span>
                    </div>
                </div>
            </header>

            {/* Hero / Featured */}
            <section className="px-6 py-4">
                <motion.div
                    whileTap={{ scale: 0.98 }}
                    className="relative aspect-[16/10] rounded-[40px] overflow-hidden shadow-premium group cursor-pointer"
                >
                    <img
                        src={FEATURED_PRODUCT.image}
                        alt="Hero"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex flex-col justify-end p-8 text-white">
                        <span className="text-[10px] uppercase tracking-widest font-bold mb-1 opacity-80">Featured Item</span>
                        <h3 className="text-3xl font-serif mb-2">{FEATURED_PRODUCT.name}</h3>
                        <div className="flex items-center justify-between">
                            <span className="text-lg font-medium">{FEATURED_PRODUCT.price}</span>
                            <button className="px-6 py-2 bg-white text-luxury-dark text-xs uppercase tracking-widest font-bold rounded-full shadow-xl">Shop Now</button>
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* Categories */}
            <section className="mt-4">
                <CategoryFilters selected={selectedCategory} onSelect={setSelectedCategory} />
            </section>

            {/* Horizontal Carousel for Trending */}
            <section className="mt-4 px-6">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-serif">Trending Now</h3>
                    <button className="text-xs text-primary-soft font-bold uppercase tracking-widest">See all</button>
                </div>
                <div className="flex overflow-x-auto hide-scrollbar -mx-6 px-6 space-x-4">
                    {PRODUCTS.map((product) => (
                        <div key={product.id} className="w-[180px] flex-shrink-0">
                            <ProductCard {...product} />
                        </div>
                    ))}
                </div>
            </section>

            {/* Grid for filtered products */}
            <section className="mt-10 px-6">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-serif">{selectedCategory === 'All' ? 'All Products' : selectedCategory}</h3>
                </div>
                <div className="grid grid-cols-2 gap-x-4 gap-y-8">
                    <AnimatePresence mode="popLayout">
                        {filteredProducts.map((product) => (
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
            </section>
        </div>
    );
};

export default HomePage;
