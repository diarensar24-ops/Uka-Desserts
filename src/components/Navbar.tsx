import React from 'react';
import { ShoppingBag, Menu, X, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  cartCount: number;
  onCartClick: () => void;
}

export default function Navbar({ currentTab, setCurrentTab, cartCount, onCartClick }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'services', label: 'Our Services' },
    { id: 'contact', label: 'Contact' },
    { id: 'admin', label: 'Admin Panel', icon: ShieldAlert }
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-cream-200/50 bg-cream-50/80 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Logo and Brand Name */}
        <button 
          onClick={() => { setCurrentTab('home'); setMobileMenuOpen(false); }}
          className="flex items-center gap-3 group focus:outline-none"
          id="nav-logo-button"
        >
          <div className="relative h-12 w-12 overflow-hidden rounded-full border border-gold-300 shadow-md transition-smooth group-hover:scale-105 group-hover:border-gold-400">
            <img 
              src="/src/assets/images/uka_desserts_logo_1783588774102.jpg" 
              alt="Uka Desserts Logo" 
              className="h-full w-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex flex-col items-start">
            <span className="font-serif text-xl font-bold tracking-wide text-cream-950 transition-smooth group-hover:text-gold-700">
              Uka Desserts
            </span>
            <span className="font-mono text-[9px] uppercase tracking-widest text-gold-600">
              Gourmet Pastries & Pies
            </span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentTab(item.id)}
                id={`nav-${item.id}`}
                className={`relative py-2 text-sm font-medium tracking-wide transition-smooth focus:outline-none ${
                  isActive 
                    ? 'text-gold-700 font-semibold' 
                    : item.id === 'admin'
                    ? 'text-cream-600/80 hover:text-red-500'
                    : 'text-cream-800 hover:text-gold-600'
                }`}
              >
                <span className="flex items-center gap-1.5">
                  {Icon && <Icon className="h-3.5 w-3.5" />}
                  {item.label}
                </span>
                {isActive && (
                  <motion.div 
                    layoutId="activeNavTab"
                    className="absolute bottom-0 left-0 h-0.5 w-full bg-gold-600"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-4">
          {/* Shopping Cart Button */}
          <button
            onClick={onCartClick}
            className="relative flex h-10 w-10 items-center justify-center rounded-full border border-cream-200 bg-white shadow-sm transition-smooth hover:bg-cream-100 hover:border-gold-300 focus:outline-none"
            id="navbar-cart-button"
            title="Open cart"
          >
            <ShoppingBag className="h-5 w-5 text-cream-900" />
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-gold-600 text-[10px] font-mono font-bold text-white shadow-sm"
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-cream-200 bg-white shadow-sm md:hidden transition-smooth hover:bg-cream-100 focus:outline-none"
            id="mobile-menu-toggle"
          >
            {mobileMenuOpen ? <X className="h-5 w-5 text-cream-900" /> : <Menu className="h-5 w-5 text-cream-900" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-cream-200 bg-cream-50 md:hidden overflow-hidden"
          >
            <div className="space-y-1.5 px-4 py-4">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setCurrentTab(item.id);
                      setMobileMenuOpen(false);
                    }}
                    id={`nav-mobile-${item.id}`}
                    className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left text-sm font-medium tracking-wide transition-smooth ${
                      isActive 
                        ? 'bg-gold-50 text-gold-700 font-semibold border-l-2 border-gold-600' 
                        : item.id === 'admin'
                        ? 'text-cream-600 hover:bg-red-50 hover:text-red-600'
                        : 'text-cream-800 hover:bg-cream-100 hover:text-gold-600'
                    }`}
                  >
                    {Icon && <Icon className="h-4 w-4" />}
                    {item.label}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
