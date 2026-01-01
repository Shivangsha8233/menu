import React from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ImagePreview = ({ item, onClose }) => {
    if (!item) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] bg-black/90 flex flex-col items-center justify-center p-4 touch-none"
                onClick={onClose}
            >
                <button
                    className="absolute top-6 right-6 p-2 bg-white/10 rounded-full text-white backdrop-blur-md"
                    onClick={onClose}
                >
                    <X size={24} />
                </button>

                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    className="w-full max-w-lg aspect-square bg-gray-800 rounded-3xl overflow-hidden shadow-2xl"
                    onClick={(e) => e.stopPropagation()}
                >
                    <img
                        src={item.image || `https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&h=800&auto=format&fit=crop`}
                        alt={item.name}
                        className="w-full h-full object-cover"
                    />
                </motion.div>

                <div className="mt-8 text-center text-white space-y-2">
                    <h2 className="text-2xl font-black">{item.name}</h2>
                    <p className="text-gray-400 max-w-xs">{item.description}</p>
                    <div className="text-3xl font-bold text-primary mt-4">₹{item.price}</div>
                </div>
            </motion.div>
        </AnimatePresence>
    );
};

export default ImagePreview;
