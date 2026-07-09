import React from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './components/Home';
import About from './components/About';
import Services from './components/Services';
import Contact from './components/Contact';
import Admin from './components/Admin';
import CartDrawer from './components/CartDrawer';
import { Product } from './types';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [currentTab, setCurrentTab] = React.useState<string>('home');
  const [products, setProducts] = React.useState<Product[]>([]);
  const [cartItems, setCartItems] = React.useState<{ product: Product; quantity: number }[]>([]);
  const [cartOpen, setCartOpen] = React.useState(false);
  const [loading, setLoading] = React.useState(true);

  // 1. Fetch products from Express backend
  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/products');
      if (response.ok) {
        const data = await response.json();
        setProducts(data);
      } else {
        console.error('Failed to load products from API');
      }
    } catch (error) {
      console.error('Network error loading products:', error);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchProducts();
    
    // Load persisted cart from local storage if available
    try {
      const savedCart = localStorage.getItem('uka_cart');
      if (savedCart) {
        setCartItems(JSON.parse(savedCart));
      }
    } catch (e) {
      console.error('Failed to parse cached cart', e);
    }
  }, []);

  // Sync cart to local storage
  const saveCartToCache = (newCart: typeof cartItems) => {
    setCartItems(newCart);
    try {
      localStorage.setItem('uka_cart', JSON.stringify(newCart));
    } catch (e) {
      console.error('Failed to cache cart', e);
    }
  };

  // Cart Operations
  const handleAddToCart = (product: Product, quantity = 1) => {
    const existingIndex = cartItems.findIndex(item => item.product.id === product.id);
    let updated = [...cartItems];

    if (existingIndex !== -1) {
      updated[existingIndex].quantity += quantity;
    } else {
      updated.push({ product, quantity });
    }

    saveCartToCache(updated);
    // Auto-open cart for immediate feedback
    setCartOpen(true);
  };

  const handleRemoveFromCart = (productId: string) => {
    const updated = cartItems.filter(item => item.product.id !== productId);
    saveCartToCache(updated);
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    const updated = cartItems.map(item => 
      item.product.id === productId ? { ...item, quantity } : item
    );
    saveCartToCache(updated);
  };

  const handleClearCart = () => {
    saveCartToCache([]);
  };

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  // Page switcher mapping with fluid framer motion wrap
  const renderTabContent = () => {
    switch (currentTab) {
      case 'home':
        return (
          <Home 
            products={products} 
            addToCart={handleAddToCart} 
            setCurrentTab={setCurrentTab} 
          />
        );
      case 'about':
        return <About />;
      case 'services':
        return <Services />;
      case 'contact':
        return <Contact />;
      case 'admin':
        return (
          <Admin 
            products={products} 
            onRefreshProducts={fetchProducts} 
          />
        );
      default:
        return (
          <Home 
            products={products} 
            addToCart={handleAddToCart} 
            setCurrentTab={setCurrentTab} 
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-cream-50 font-sans" id="app-root-frame">
      
      {/* Upper Navigation Header */}
      <Navbar 
        currentTab={currentTab} 
        setCurrentTab={setCurrentTab} 
        cartCount={cartCount} 
        onCartClick={() => setCartOpen(true)} 
      />

      {/* Main Screen Stage */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          {loading ? (
            <div className="flex h-[60vh] items-center justify-center" key="loading-screen">
              <div className="flex flex-col items-center gap-4">
                <div className="h-10 w-10 animate-spin rounded-full border-4 border-cream-200 border-t-gold-600" />
                <span className="font-mono text-xs uppercase tracking-widest text-cream-600 font-bold">
                  Baking Patisserie Storefront...
                </span>
              </div>
            </div>
          ) : (
            <motion.div
              key={currentTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
              className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8"
              id={`tab-content-container-${currentTab}`}
            >
              {renderTabContent()}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Persistent Footer */}
      <Footer setCurrentTab={setCurrentTab} />

      {/* Slidable Cart Drawer */}
      <CartDrawer 
        isOpen={cartOpen} 
        onClose={() => setCartOpen(false)} 
        cartItems={cartItems} 
        updateQuantity={handleUpdateQuantity} 
        removeFromCart={handleRemoveFromCart} 
        clearCart={handleClearCart} 
      />

    </div>
  );
}
