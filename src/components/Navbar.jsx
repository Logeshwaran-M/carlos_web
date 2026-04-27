import { useState, useEffect } from 'react';

const Navbar = ({ logo, onNavigate, onOpenCart, onOpenWishlist }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', id: 'home' },
    { name: 'Menu', id: 'menu' },
    { name: 'Gallery', id: 'gallery' },
    { name: 'Custom Cakes', id: 'custom' },
    { name: 'Our Story', id: 'story' }
  ];

  const handleNavClick = (id) => {
    onNavigate(id);
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-white/90 backdrop-blur-xl py-3 shadow-sm border-b border-pink-50' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center group cursor-pointer" onClick={() => handleNavClick('home')}>
            <div className="relative">
              <div className="absolute -inset-1 bg-pink-100 rounded-full blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
              <img className="relative h-12 w-auto transform transition duration-500 group-hover:scale-110" src={logo} alt="Carlos Cakes" />
            </div>
            <span className="ml-3 text-3xl font-['Outfit'] font-black tracking-tight text-gray-900 group-hover:text-pink-600 transition-colors duration-300">
              Carlos<span className="text-pink-500">.</span>
            </span>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-10">
            {navItems.map((item) => (
              <button 
                key={item.id} 
                onClick={() => handleNavClick(item.id)}
                className="relative text-xs font-black text-gray-700 hover:text-pink-600 uppercase tracking-widest transition-colors duration-300 group"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-pink-500 transition-all duration-300 group-hover:w-full"></span>
              </button>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-5 lg:space-x-7">
            {/* Search - Hidden on tiny screens */}
            <button className="hidden sm:block text-gray-700 hover:text-pink-600 transition-colors transform hover:scale-110 duration-300">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>

            {/* Login */}
            <button 
              onClick={() => handleNavClick('login')}
              className="text-gray-700 hover:text-pink-600 transition-colors transform hover:scale-110 duration-300"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </button>

            {/* Wishlist */}
            <button 
              onClick={onOpenWishlist}
              className="relative text-gray-700 hover:text-pink-600 transition-colors transform hover:scale-110 duration-300"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </button>

            {/* Cart */}
            <button 
              onClick={onOpenCart}
              className="relative text-gray-700 hover:text-pink-600 transition-colors transform hover:scale-110 duration-300"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 11h14l1 12H4L5 11z" />
              </svg>
            </button>

            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 rounded-xl bg-pink-50 text-pink-600 transform active:scale-95 transition-all"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-40 lg:hidden transition-all duration-500 ${isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
        <div className="absolute inset-0 bg-white/60 backdrop-blur-3xl" onClick={() => setIsMenuOpen(false)}></div>
        <div className={`absolute right-0 top-0 bottom-0 w-80 bg-white shadow-2xl transition-transform duration-500 transform ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="p-8 space-y-8 mt-20">
            {navItems.map((item) => (
              <button 
                key={item.id} 
                className="block w-full text-left text-2xl font-['Outfit'] font-black text-gray-900 hover:text-pink-600 transition-colors uppercase tracking-tight"
                onClick={() => handleNavClick(item.id)}
              >
                {item.name}
              </button>
            ))}
            <div className="pt-8 border-t border-gray-100 space-y-4">
              <button 
                onClick={() => handleNavClick('login')}
                className="w-full bg-gray-900 text-white py-4 rounded-2xl font-black uppercase tracking-widest text-xs shadow-lg"
              >
                Login / Sign Up
              </button>
              <button className="w-full bg-pink-600 text-white py-4 rounded-2xl font-black uppercase tracking-widest text-xs shadow-lg shadow-pink-200">
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
