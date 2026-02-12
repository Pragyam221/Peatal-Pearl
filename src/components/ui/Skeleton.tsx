import React from 'react';
import { motion } from 'framer-motion';

interface SkeletonProps {
    className?: string;
    variant?: 'rect' | 'circle' | 'text';
}

const Skeleton: React.FC<SkeletonProps> = ({ className = '', variant = 'rect' }) => {
    return (
        <motion.div
            initial={{ opacity: 0.5 }}
            animate={{ opacity: [0.5, 0.8, 0.5] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className={`bg-luxury-dark/5 ${className} ${variant === 'circle' ? 'rounded-full' : variant === 'text' ? 'h-4 w-full rounded-md' : 'rounded-3xl'
                }`}
        />
    );
};

export const ProductSkeleton: React.FC = () => (
    <div className="flex flex-col bg-white rounded-[32px] p-4 shadow-soft border border-luxury-dark/5 h-full">
        <Skeleton className="aspect-[4/5] mb-4" />
        <Skeleton variant="text" className="w-1/2 mb-2" />
        <Skeleton variant="text" className="w-3/4 mb-4" />
        <div className="flex justify-between items-center">
            <Skeleton variant="text" className="w-1/4" />
            <Skeleton className="w-20 h-8 rounded-full" />
        </div>
    </div>
);

export default Skeleton;
