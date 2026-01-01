import React from 'react';
import { cn } from '../lib/utils';

const MenuCard = ({ item, onImageClick }) => {
    const isVeg = item.type === 'veg';

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col transition-all active:scale-[0.98]">
            <div
                className="relative aspect-square w-full cursor-pointer bg-gray-100"
                onClick={() => onImageClick(item)}
            >
                <img
                    src={item.image || `https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=300&h=300&auto=format&fit=crop`} // Default placeholder
                    alt={item.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                />

                {/* Type Icon */}
                <div className="absolute top-2 right-2 z-10">
                    <div className={cn(
                        "w-5 h-5 border-2 flex items-center justify-center bg-white rounded-sm shadow-sm",
                        isVeg ? "border-green-600" : "border-red-600"
                    )}>
                        <div className={cn(
                            "w-2.5 h-2.5 rounded-full",
                            isVeg ? "bg-green-600" : "bg-red-600"
                        )} />
                    </div>
                </div>

                {/* Badges */}
                <div className="absolute top-2 left-2 flex flex-col gap-1 z-10">
                    {item.isBestSeller && (
                        <span className="bg-orange-500 text-white text-[10px] font-black px-2 py-0.5 rounded-full shadow-sm uppercase tracking-tighter">
                            Bestseller 🔥
                        </span>
                    )}
                    {item.isSpecial && (
                        <span className="bg-blue-600 text-white text-[10px] font-black px-2 py-0.5 rounded-full shadow-sm uppercase tracking-tighter">
                            Special ✨
                        </span>
                    )}
                </div>
            </div>

            <div className="p-3 flex flex-col flex-1">
                <div className="flex justify-between items-start gap-2 mb-1">
                    <h3 className="font-bold text-gray-900 leading-tight flex-1">{item.name}</h3>
                    <span className="font-bold text-gray-900 whitespace-nowrap">₹{item.price}</span>
                </div>
                <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
                    {item.description}
                </p>
            </div>
        </div>
    );
};

export default MenuCard;
