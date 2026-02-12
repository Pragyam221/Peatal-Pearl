import React from 'react';
import { motion } from 'framer-motion';

interface MobileWrapperProps {
    children: React.ReactNode;
}

const MobileWrapper: React.FC<MobileWrapperProps> = ({ children }) => {
    return (
        <div className="min-h-screen flex flex-col lg:flex-row justify-center lg:items-center overflow-x-hidden p-0 lg:p-12 relative bg-bg-cream lg:bg-transparent">
            {/* Full-Screen Image Background (Desktop Only) */}
            <div className="hidden lg:block fixed inset-0 z-0">
                <img
                    src="/images/background.jpg"
                    alt="Background"
                    className="w-full h-full object-cover"
                />
            </div>

            {/* Mobile Branding - Header (Mobile Only) */}
            <div className="lg:hidden w-full py-12 px-6 text-center z-10">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h1 className="text-5xl font-serif text-luxury-dark font-bold tracking-tighter leading-tight mb-2">
                        PETAL & PEARL
                    </h1>
                    <p className="text-[10px] uppercase tracking-[0.4em] font-bold text-luxury-dark/40">
                        Curated Beauty Essence
                    </p>
                </motion.div>
            </div>

            {/* Desktop Side Branding - Anchored to Left Corner */}
            <div className="hidden lg:flex fixed left-16 top-1/2 -translate-y-1/2 flex-col justify-center items-start z-10">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                >
                    <h1 className="text-6xl font-serif text-white font-bold tracking-tighter leading-tight mb-4 drop-shadow-2xl">
                        PETAL & PEARL
                    </h1>
                    <p className="text-sm uppercase tracking-[0.4em] font-bold text-white/80 mb-8 drop-shadow-md">
                        Curated Beauty Essence
                    </p>
                    <div className="w-20 h-0.5 bg-white/30 mb-8"></div>
                    <p className="text-white font-medium leading-relaxed max-w-xs drop-shadow-md">
                        A high-end, minimalist e-commerce experience designed for the modern beauty enthusiast.
                    </p>
                    <div className="mt-12 space-x-6 text-[10px] uppercase tracking-widest font-bold text-white/50">
                        <span>EST. 2024</span>
                        <span>Global Shipping</span>
                    </div>
                </motion.div>
            </div>

            {/* Desktop Mock Phone Frame */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", stiffness: 100, damping: 20 }}
                className="w-full lg:max-w-[430px] min-h-screen lg:min-h-[850px] lg:h-[850px] bg-white lg:rounded-[50px] lg:shadow-premium relative overflow-hidden flex flex-col lg:border-[12px] lg:border-white z-20"
            >
                {/* iOS Notch/Island Placeholder for Desktop view */}
                <div className="hidden lg:block absolute top-0 left-1/2 -translate-x-1/2 w-32 h-8 bg-luxury-dark rounded-b-3xl z-50"></div>

                <main className="flex-1 overflow-y-auto hide-scrollbar relative">
                    <div className="lg:pt-6"> {/* Added padding for notch safety */}
                        {children}
                    </div>
                </main>

                {/* Safe Area Bottom */}
                <div className="h-20 lg:h-24 pb-safe bg-white/80 backdrop-blur-md"></div>
            </motion.div>

            {/* Mobile Video / Mood Section (Mobile Only) */}
            <div className="lg:hidden w-full p-6 pb-32 z-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="relative w-full aspect-[9/16] rounded-[40px] overflow-hidden shadow-2xl border-[4px] border-white"
                >
                    <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-cover"
                    >
                        <source src="/videos/PixVerse_V5.6_Image_Text_540P_i_want_bottle_se.mp4" type="video/mp4" />
                    </video>
                    <div className="absolute inset-0 bg-primary-soft/5 mix-blend-multiply pointer-events-none"></div>
                </motion.div>
                <div className="mt-6 text-center">
                    <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-luxury-dark/30">The Essence of Petal & Pearl</span>
                </div>
            </div>

            {/* Desktop Right Side - Video Background */}
            <div className="hidden lg:flex fixed right-16 top-1/2 -translate-y-1/2 flex-col justify-center items-end z-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.2, delay: 0.5 }}
                    className="relative w-80 aspect-[9/16] rounded-[40px] overflow-hidden shadow-premium border-[8px] border-white shadow-2xl"
                >
                    <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-cover"
                    >
                        <source src="/videos/PixVerse_V5.6_Image_Text_540P_i_want_bottle_se.mp4" type="video/mp4" />
                        Your browser does not support the video tag.
                    </video>
                    {/* Subtle Overlay to match theme */}
                    <div className="absolute inset-0 bg-primary-soft/5 mix-blend-multiply pointer-events-none"></div>
                </motion.div>
                <div className="mt-6 text-right">
                    <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-white/60 drop-shadow-md">The Essence of Petal & Pearl</span>
                </div>
            </div>
        </div>
    );
};

export default MobileWrapper;
