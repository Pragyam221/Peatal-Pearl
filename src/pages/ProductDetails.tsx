import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, Star, Heart, Share2, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { PRODUCTS, FEATURED_PRODUCT } from '../data/products';

const ProductDetails: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const { toggleWishlist, isInWishlist } = useWishlist();

    const product = PRODUCTS.find((p) => p.id === Number(id)) || FEATURED_PRODUCT;

    const [currentImage, setCurrentImage] = useState(0);
    const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] || 'Standard');
    const isLiked = isInWishlist(product.id);
    const [isAdded, setIsAdded] = useState(false);

    const productImages = product.images || [product.image];

    const getDisplayPrice = () => {
        const basePrice = parseFloat(product.price.replace('$', ''));
        const isSmallerSize = selectedSize === 'Mini' || selectedSize === '50ml';
        const adjustedPrice = isSmallerSize ? basePrice * 0.5 : basePrice;
        return `$${adjustedPrice.toFixed(2)}`;
    };

    const displayPrice = getDisplayPrice();

    const handleAddToCart = () => {
        addToCart({ ...product, price: displayPrice, selectedSize });
        setIsAdded(true);
        setTimeout(() => setIsAdded(false), 2000);
    };

    return (
        <div className="bg-white min-h-screen">
            {/* Header */}
            <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] px-6 py-6 flex items-center justify-between z-40">
                <button
                    onClick={() => navigate(-1)}
                    className="p-3 bg-white/80 backdrop-blur-md rounded-full shadow-soft text-luxury-dark border border-luxury-dark/5"
                >
                    <ChevronLeft size={20} />
                </button>
                <div className="flex items-center space-x-3">
                    <button className="p-3 bg-white/80 backdrop-blur-md rounded-full shadow-soft text-luxury-dark border border-luxury-dark/5">
                        <Share2 size={18} />
                    </button>
                    <button
                        onClick={() => toggleWishlist(product)}
                        className={`p-3 bg-white/80 backdrop-blur-md rounded-full shadow-soft border border-luxury-dark/5 transition-colors ${isLiked ? 'text-primary-soft fill-primary-soft' : 'text-luxury-dark'}`}
                    >
                        <Heart size={18} />
                    </button>
                </div>
            </div>

            {/* Image Gallery */}
            <section className="relative aspect-[4/5] overflow-hidden bg-bg-cream">
                <motion.div
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    onDragEnd={(_, info) => {
                        if (info.offset.x < -50 && currentImage < productImages.length - 1) setCurrentImage(prev => prev + 1);
                        if (info.offset.x > 50 && currentImage > 0) setCurrentImage(prev => prev - 1);
                    }}
                    className="flex h-full transition-transform duration-500 ease-out"
                    style={{ transform: `translateX(-${currentImage * 100}%)` }}
                >
                    {productImages.map((img: string, i: number) => (
                        <img key={i} src={img} alt="" className="w-full h-full object-cover flex-shrink-0" />
                    ))}
                </motion.div>

                {/* Pagination Dots */}
                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex space-x-2">
                    {productImages.map((_: any, i: number) => (
                        <div
                            key={i}
                            className={`h-1.5 rounded-full transition-all duration-300 ${currentImage === i ? 'w-6 bg-white' : 'w-1.5 bg-white/40'}`}
                        />
                    ))}
                </div>
            </section>

            {/* Info Section */}
            <section className="px-8 pt-8 pb-32 -mt-8 bg-white rounded-t-[40px] relative z-10 shadow-[0_-20px_40px_rgba(0,0,0,0.05)]">
                <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] uppercase tracking-widest font-bold text-primary-soft">{product.category}</span>
                    <div className="flex items-center space-x-1">
                        <Star size={14} className="fill-primary-gold text-primary-gold" />
                        <span className="text-xs font-bold text-luxury-dark">{product.rating || 0}</span>
                        <span className="text-xs text-luxury-dark/40">({product.reviews || 0} reviews)</span>
                    </div>
                </div>

                <h1 className="text-3xl font-serif text-luxury-dark mb-1 tracking-tight">{product.name}</h1>
                <p className="text-sm font-medium text-luxury-dark/40 mb-6">{product.brand}</p>

                <div className="mb-8">
                    <h4 className="text-xs uppercase tracking-widest font-bold text-luxury-dark mb-3">Description</h4>
                    <p className="text-sm leading-relaxed text-luxury-dark/60 font-medium">
                        {product.description || "No description available."}
                    </p>
                </div>

                {/* Size Selector */}
                {product.sizes && product.sizes.length > 0 && (
                    <div className="mb-8">
                        <div className="flex items-center justify-between mb-4">
                            <h4 className="text-xs uppercase tracking-widest font-bold text-luxury-dark">Select Size</h4>
                            <button className="text-[10px] text-primary-soft font-bold uppercase underline">Size Guide</button>
                        </div>
                        <div className="flex space-x-3">
                            {product.sizes.map((size: string) => (
                                <button
                                    key={size}
                                    onClick={() => setSelectedSize(size)}
                                    className={`px-6 py-3 rounded-2xl text-xs font-bold transition-all border ${selectedSize === size
                                        ? 'bg-luxury-dark text-white border-luxury-dark'
                                        : 'bg-white text-luxury-dark border-luxury-dark/5 shadow-soft'
                                        }`}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                    </div>
                )}
            </section>

            {/* Sticky Bottom Bar */}
            <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] p-6 pb-8 glass border-t border-luxury-dark/5 flex items-center justify-between z-50">
                <div className="flex flex-col">
                    <span className="text-[10px] text-luxury-dark/40 uppercase tracking-widest font-bold">Total Price</span>
                    <span className="text-2xl font-serif font-bold text-luxury-dark">{displayPrice}</span>
                </div>
                <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={handleAddToCart}
                    disabled={isAdded}
                    className={`px-8 py-4 rounded-[24px] font-bold text-xs uppercase tracking-[0.2em] shadow-premium flex items-center space-x-3 transition-all duration-300 ${isAdded ? 'bg-green-500 text-white' : 'bg-luxury-dark text-white'}`}
                >
                    {isAdded ? (
                        <>
                            <span>Added!</span>
                        </>
                    ) : (
                        <>
                            <ShoppingBag size={18} />
                            <span>Add to Cart</span>
                        </>
                    )}
                </motion.button>
            </div>
        </div>
    );
};

export default ProductDetails;
