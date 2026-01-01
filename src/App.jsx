import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import CategoryTabs from './components/CategoryTabs';
import MenuCard from './components/MenuCard';
import ImagePreview from './components/ImagePreview';
import Loader from './components/Loader';
import { MENU_DATA } from './data/menuData';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState('NON_VEG');
  const [activeCategory, setActiveCategory] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);

  const categories = MENU_DATA[filterType].map(c => c.category);
  const sectionRefs = useRef({});

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (categories.length > 0) {
      setActiveCategory(categories[0]);
    }
  }, [filterType]);

  // Observer to update active tab on scroll
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-100px 0px -70% 0px',
      threshold: 0
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveCategory(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    // Using a timeout to ensure refs are populated after first render
    const timeout = setTimeout(() => {
      Object.values(sectionRefs.current).forEach((section) => {
        if (section) observer.observe(section);
      });
    }, 100);

    return () => {
      observer.disconnect();
      clearTimeout(timeout);
    };
  }, [filterType]);

  const scrollToCategory = (category) => {
    const element = sectionRefs.current[category];
    if (element) {
      const headerOffset = 130; // Header + Tabs height
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <AnimatePresence>
        {loading && <Loader key="loader" />}
      </AnimatePresence>

      <Header filterType={filterType} setFilterType={setFilterType} />

      <CategoryTabs
        categories={categories}
        activeCategory={activeCategory}
        onCategoryClick={scrollToCategory}
      />

      <main className="max-w-md mx-auto px-4 pb-24 pt-4">
        {/* Hero Section */}
        <div className="mb-8 rounded-3xl overflow-hidden shadow-lg border border-gray-100">
          <img
            src="https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?q=80&w=800&auto=format&fit=crop"
            alt="Wrapstic Specials"
            className="w-full h-48 object-cover"
          />
          <div className="p-4 bg-gray-900 text-white">
            <p className="text-xs font-bold text-primary uppercase tracking-widest mb-1">Welcome to</p>
            <h2 className="text-xl font-black italic">WRAPSTIC.</h2>
            <p className="text-[10px] text-gray-400 mt-1">Fresh ingredients. Bold flavors. Fast service.</p>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={filterType}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
          >
            {MENU_DATA[filterType].map((section) => (
              <section
                key={section.category}
                id={section.category}
                ref={el => sectionRefs.current[section.category] = el}
                className="mb-10 scroll-mt-[140px]"
              >
                <div className="flex items-center gap-3 mb-5">
                  <h2 className="text-lg font-black text-gray-900 uppercase tracking-wide">
                    {section.category}
                  </h2>
                  <div className="h-[2px] flex-1 bg-gray-100 rounded-full" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {section.items.map((item) => (
                    <MenuCard
                      key={item.id}
                      item={item}
                      onImageClick={setSelectedItem}
                    />
                  ))}
                </div>
              </section>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Footer info */}
        <div className="mt-12 text-center border-t border-gray-100 pt-8 pb-12">
          <h3 className="text-sm font-black text-gray-900 italic">WRAPSTIC.</h3>
          <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-tighter">Powered by QR Menu Pro</p>
          <div className="flex justify-center gap-4 mt-4">
            <div className="text-[10px] text-gray-500 bg-gray-50 px-3 py-1 rounded-full border border-gray-100 italic font-medium">Fast Delivery</div>
            <div className="text-[10px] text-gray-500 bg-gray-50 px-3 py-1 rounded-full border border-gray-100 italic font-medium">Fresh Quality</div>
          </div>
        </div>
      </main>

      <ImagePreview
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
      />

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/yournumber"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-green-500 text-white p-4 rounded-full shadow-2xl transition-transform active:scale-90 flex items-center gap-2"
      >
        <span className="font-bold text-sm ml-1 hidden sm:inline">Order Now</span>
        <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
          <path d="M12.031 6.172c-2.32 0-4.591 1.399-4.591 5.456 0 2.493 1.634 3.873 1.634 3.873l-.523 1.915 1.997-.532s1.033.64 2.023.64c2.423 0 4.834-1.328 4.834-5.457 0-4.225-2.525-5.895-5.374-5.895zm2.103 8.007c-.019.04-.388.209-.54.212-.153.004-.21.03-.701-.15-.491-.18-.941-.433-1.324-.737-.383-.304-.701-.676-.941-1.101-.24-.425-.262-.519-.153-.631s.383-.434.54-.54c.157-.105.187-.225.262-.338.075-.112.037-.225 0-.338s-.425-1.012-.581-1.387c-.157-.375-.314-.319-.425-.319-.112 0-.24 0-.375.019s-.48.067-.732.33c-.253.264-.969.945-.969 2.306 0 1.362.991 2.677 1.129 2.865.138.188 1.961 2.993 4.749 4.194.663.286 1.181.458 1.583.585.666.21 1.272.181 1.751.109.535-.08 1.634-.668 1.861-1.312.227-.645.227-1.198.159-1.312-.068-.113-.24-.188-.507-.32zM12 2C6.477 2 2 6.477 2 12c0 1.891.526 3.657 1.439 5.167L2 22l4.993-1.289C8.368 21.527 10.106 22 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2z" />
        </svg>
      </a>

      {/* Scroll to top visual hint / progress */}
      <div className="fixed bottom-0 left-0 w-full h-1 bg-gray-100 z-50">
        <motion.div
          className="h-full bg-primary"
          style={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
        />
      </div>
    </div>
  );
}

export default App;
