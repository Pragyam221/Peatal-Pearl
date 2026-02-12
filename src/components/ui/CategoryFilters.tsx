import React from 'react';
import { motion } from 'framer-motion';

const categories = ['All', 'Skincare', 'Makeup', 'Fragrance', 'Haircare', 'Body'];

interface CategoryFiltersProps {
    selected: string;
    onSelect: (category: string) => void;
}

const CategoryFilters: React.FC<CategoryFiltersProps> = ({ selected, onSelect }) => {
    return (
        <div className="flex overflow-x-auto hide-scrollbar px-6 space-x-3 py-4">
            {categories.map((category) => (
                <motion.button
                    key={category}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => onSelect(category)}
                    className={`px-6 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 ${selected === category
                            ? 'bg-luxury-dark text-white shadow-premium'
                            : 'bg-white text-luxury-dark border border-luxury-dark/5 shadow-soft'
                        }`}
                >
                    {category}
                </motion.button>
            ))}
        </div>
    );
};

export default CategoryFilters;
