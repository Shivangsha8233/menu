import React from 'react';
import { cn } from '../lib/utils';

const Header = ({ filterType, setFilterType }) => {
    return (
        <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 px-4 py-3 shadow-sm">
            <div className="max-w-md mx-auto flex items-center justify-between">
                <h1 className="text-2xl font-black tracking-tight text-gray-900 italic">
                    WRAPSTIC<span className="text-primary text-3xl not-italic">.</span>
                </h1>

                <div className="flex bg-gray-100 p-1 rounded-full gap-1">
                    <button
                        onClick={() => setFilterType('VEG')}
                        className={cn(
                            "flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all text-xs font-bold",
                            filterType === 'VEG'
                                ? "bg-veg text-white shadow-sm"
                                : "bg-transparent text-gray-500"
                        )}
                    >
                        <div className="w-3 h-3 border border-white flex items-center justify-center rounded-sm">
                            <div className="w-1.5 h-1.5 bg-white rounded-full" />
                        </div>
                        VEG
                    </button>
                    <button
                        onClick={() => setFilterType('NON_VEG')}
                        className={cn(
                            "flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all text-xs font-bold",
                            filterType === 'NON_VEG'
                                ? "bg-nonVeg text-white shadow-sm"
                                : "bg-transparent text-gray-500"
                        )}
                    >
                        <div className="w-3 h-3 border border-white flex items-center justify-center rounded-sm">
                            <div className="w-1.5 h-1.5 bg-white rounded-full" />
                        </div>
                        NON-VEG
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;
