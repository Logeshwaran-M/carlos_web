import { useState, useEffect, useRef } from 'react';

const categories = [
  { id: 1, title: 'Butterscotch', image: '/custom_category.png' },
  { id: 2, title: 'Pineapple', image: '/wedding_category.png' },
  { id: 3, title: 'Fresh Fruit', image: '/cupcakes_category.png' },
  { id: 4, title: 'Red Velvet', image: '/gift_box_category.png' },
  { id: 5, title: 'Cupcakes', image: '/cupcakes_category.png' },
  { id: 6, title: 'All Cakes', image: '/dessert_table_display.png' },
  { id: 7, title: 'Gourmet', image: '/wedding_category.png' },
  { id: 8, title: 'Chocolate', image: '/custom_category.png' },
];

const CategorySection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitionEnabled, setIsTransitionEnabled] = useState(true);
  
  // Create a tripled array for seamless looping
  const displayCategories = [...categories, ...categories, ...categories];

  useEffect(() => {
    const timer = setInterval(() => {
      setIsTransitionEnabled(true);
      setCurrentIndex((prev) => prev + 2);
    }, 2000);

    return () => clearInterval(timer);
  }, []);

  // Check if we need to reset the position (jump back to middle set)
  useEffect(() => {
    if (currentIndex >= categories.length * 2) {
      // Small timeout to allow the transition to finish
      const timeout = setTimeout(() => {
        setIsTransitionEnabled(false);
        setCurrentIndex(currentIndex % categories.length);
      }, 700); // Matches the duration-700 in CSS
      
      return () => clearTimeout(timeout);
    }
  }, [currentIndex]);

  const getItemWidth = () => {
    // Percentage-based width for responsiveness
    // 6 items on desktop, 4 on tablet, 2 on mobile
    if (typeof window !== 'undefined') {
      if (window.innerWidth >= 1024) return 100 / 6;
      if (window.innerWidth >= 768) return 100 / 4;
      return 100 / 2;
    }
    return 100 / 6;
  };

  return (
    <section className="py-16 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-12 text-center">
        <p className="text-gray-500 font-['Outfit'] font-black uppercase tracking-[0.2em] text-[10px] mb-4">Categories</p>
        <p className="text-gray-400 font-medium text-xs md:text-sm tracking-widest uppercase">
          Irresistible delights to elevate any celebration.
        </p>
      </div>

      <div className="relative w-full max-w-7xl mx-auto px-6">
        {/* Shadow Overlays */}
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

        <div className="overflow-hidden">
          <div 
            className={`flex ${isTransitionEnabled ? 'transition-transform duration-700 ease-in-out' : ''}`}
            style={{ transform: `translateX(-${currentIndex * (100 / 6)}%)` }}
          >
            {displayCategories.map((cat, index) => (
              <div 
                key={`${cat.id}-${index}`} 
                className="flex-shrink-0 w-1/2 md:w-1/4 lg:w-1/6 px-4 group cursor-pointer"
              >
                <div className="relative mb-6">
                  <div className="aspect-square rounded-full overflow-hidden bg-gray-50 border-4 border-white shadow-md group-hover:shadow-xl group-hover:scale-105 transition-all duration-500">
                    <img 
                      src={cat.image} 
                      alt={cat.title} 
                      className="w-full h-full object-cover transform transition-transform duration-1000 group-hover:scale-110"
                    />
                  </div>
                </div>
                <h4 className="text-center text-sm md:text-base font-['Outfit'] font-bold text-gray-800 group-hover:text-pink-600 transition-colors uppercase tracking-tight">
                  {cat.title}
                </h4>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CategorySection;
