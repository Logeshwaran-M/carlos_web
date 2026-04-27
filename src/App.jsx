import { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategorySection from './components/CategorySection';
import FeaturedProducts from './components/FeaturedProducts';
import PersonasSection from './components/PersonasSection';
import ReviewsSection from './components/ReviewsSection';
import CelebrationSection from './components/CelebrationSection';
import Footer from './components/Footer';

// New Components
import Menu from './components/Menu';
import CustomCakes from './components/CustomCakes';
import OurStory from './components/OurStory';
import BranchesSection from './components/BranchesSection';
import Cart from './components/Cart';
import Wishlist from './components/Wishlist';
import Gallery from './components/Gallery';
import Auth from './components/Auth';
import ProductDetails from './components/ProductDetails';

// Image paths
const heroImg = '/premium_cake_hero_1777274022400.png';
const chocolateImg = '/chocolate_truffle_cake_1777274037721.png';
const berryImg = '/berry_chantilly_cake_1777274053963.png';
const logo = '/carlos.png';

const products = [
  { id: 1, name: 'Royal Gold Wedding', price: '$450', image: heroImg, category: 'Wedding' },
  { id: 2, name: 'Midnight Chocolate', price: '$65', image: chocolateImg, category: 'Occasion' },
  { id: 3, name: 'Wild Berry Chantilly', price: '$55', image: berryImg, category: 'Classic' }
];

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  const handleAddToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleAddToWishlist = (product) => {
    setWishlist(prev => {
      if (prev.find(item => item.id === product.id)) return prev;
      return [...prev, product];
    });
    setIsWishlistOpen(true);
  };

  const handleMoveToCart = (product) => {
    handleAddToCart(product);
    setWishlist(prev => prev.filter(item => item.id !== product.id));
  };

  const handleProductClick = (product) => {
    setSelectedProduct(product);
    setCurrentPage('product');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'menu':
        return <Menu />;
      case 'custom':
        return <CustomCakes />;
      case 'story':
        return <OurStory />;
      case 'gallery':
        return <Gallery />;
      case 'login':
        return <Auth onBack={() => setCurrentPage('home')} />;
      case 'product':
        return (
          <ProductDetails 
            product={selectedProduct} 
            relatedProducts={products.filter(p => p.id !== selectedProduct?.id)}
            onBack={() => setCurrentPage('home')}
            onAddToCart={handleAddToCart}
            onAddToWishlist={handleAddToWishlist}
          />
        );
      default:
        return (
          <>
            <Hero heroImg={heroImg} />
            <CategorySection />
            <FeaturedProducts 
              products={products} 
              onProductClick={handleProductClick}
              onAddToCart={handleAddToCart}
            />
            <PersonasSection />
            <CelebrationSection />
             <BranchesSection />
            <ReviewsSection />
           
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar 
        logo={logo} 
        onNavigate={setCurrentPage} 
        onOpenCart={() => setIsCartOpen(true)} 
        onOpenWishlist={() => setIsWishlistOpen(true)}
      />
      
      {renderPage()}

      <Cart 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cart}
        setItems={setCart}
      />

      <Wishlist 
        isOpen={isWishlistOpen} 
        onClose={() => setIsWishlistOpen(false)} 
        items={wishlist}
        onMoveToCart={handleMoveToCart}
        onRemove={(id) => setWishlist(prev => prev.filter(i => i.id !== id))}
      />

      <Footer logo={logo} />
    </div>
  );
}

export default App;
