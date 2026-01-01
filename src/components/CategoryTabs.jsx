import React from 'react';
import { cn } from '../lib/utils';

const CategoryTabs = ({ categories, activeCategory, onCategoryClick }) => {
    return (
        <div className="sticky top-[64px] z-40 bg-white border-b border-gray-100 shadow-sm overflow-hidden">
            <div className="flex overflow-x-auto no-scrollbar py-3 px-4 gap-2 scroll-smooth">
                {categories.map((category) => (
                    <button
                        key={category}
                        onClick={() => onCategoryClick(category)}
                        className={cn(
                            "whitespace-nowrap px-4 py-2 rounded-xl text-sm font-bold transition-all border shrink-0",
                            activeCategory === category
                                ? "bg-gray-900 text-white border-gray-900"
                                : "bg-white text-gray-500 border-gray-200"
                        )}
                    >
                        {category}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default CategoryTabs;
