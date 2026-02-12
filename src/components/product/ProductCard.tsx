import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { Product } from '../../data/products';

import { useWishlist } from '../../context/WishlistContext';

const ProductCard: React.FC<Product> = (product) => {
    const { id, name, brand, price, image, category } = product;
    const navigate = useNavigate();
    const { toggleWishlist, isInWishlist } = useWishlist();
    const isLiked = isInWishlist(id);

    const handleLike = (e: React.MouseEvent) => {
        e.stopPropagation();
        toggleWishlist(product);
    };

    return (
        <motion.div
            onClick={() => navigate(`/product/${id}`)}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group relative flex flex-col bg-white rounded-[32px] p-4 shadow-soft border border-luxury-dark/5 h-full cursor-pointer"
        >
            <button
                onClick={handleLike}
                className={`absolute top-6 right-6 z-10 p-2 bg-white/90 backdrop-blur-md rounded-full shadow-soft transition-all duration-300 ${isLiked ? 'text-primary-soft' : 'text-luxury-dark/40 hover:text-primary-soft'}`}
            >
                <Heart size={18} className={isLiked ? 'fill-primary-soft' : ''} />
            </button>

            <div className="aspect-[4/5] overflow-hidden rounded-[24px] bg-bg-cream mb-4">
                <img
                    src={image}
                    alt={name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
            </div>

            <div className="flex flex-col space-y-1">
                <span className="text-[10px] uppercase tracking-widest text-primary-soft font-semibold">{category}</span>
                <h3 className="font-serif text-lg leading-tight text-luxury-dark font-medium">{name}</h3>
                <p className="text-xs text-luxury-dark/40 font-medium">{brand}</p>
                <div className="flex items-center justify-between pt-2">
                    <span className="text-base font-serif font-semibold text-luxury-dark">{price}</span>
                    <motion.button
                        whileTap={{ scale: 0.9 }}
                        className="px-4 py-1.5 bg-luxury-dark text-white text-[10px] uppercase tracking-wider rounded-full font-bold shadow-soft"
                    >
                        Details
                    </motion.button>
                </div>
            </div>
        </motion.div>
    );
};

export default ProductCard;
