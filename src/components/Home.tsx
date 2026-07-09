import React from 'react';
import { Product, Category } from '../types';
import { Star, Check, Plus, Minus, ArrowRight, Eye, Wand2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HomeProps {
  products: Product[];
  addToCart: (product: Product, quantity?: number) => void;
  setCurrentTab: (tab: string) => void;
}

export default function Home({ products, addToCart, setCurrentTab }: HomeProps) {
  const [selectedCategory, setSelectedCategory] = React.useState<Category>('All');
  const [selectedProduct, setSelectedProduct] = React.useState<Product | null>(null);
  const [detailQty, setDetailQty] = React.useState(1);

  // Custom Cake Customizer State
  const [cakeSize, setCakeSize] = React.useState<'6 inch' | '8 inch' | '10 inch'>('8 inch');
  const [cakeFlavor, setCakeFlavor] = React.useState<'Vanilla Bean' | 'Double Chocolate' | 'Sicilian Pistachio' | 'Rich Red Velvet'>('Vanilla Bean');
  const [cakeFrosting, setCakeFrosting] = React.useState<'Vanilla Buttercream' | 'Cream Cheese Frosting' | 'Chocolate Ganache' | 'Pistachio Creme'>('Vanilla Buttercream');
  const [cakeToppings, setCakeToppings] = React.useState<string[]>(['Fresh Cherries']);
  const [customAddedMessage, setCustomAddedMessage] = React.useState(false);

  const categories: Category[] = ['All', 'Pies & Tarts', 'Cheesecakes', 'Cakes', 'Pastries'];

  const availableToppings = [
    { name: 'Fresh Cherries', price: 4.00 },
    { name: 'Pineapple Slices', price: 3.50 },
    { name: 'Crushed Pistachios', price: 5.00 },
    { name: 'Chocolate Ganache Drizzle', price: 3.00 },
    { name: 'Gold Leaf Flakes', price: 10.00 },
    { name: 'Fresh Organic Berries', price: 6.00 }
  ];

  // Price calculator for custom cake
  const calculateCustomPrice = () => {
    let price = 45.00; // Base Price
    if (cakeSize === '6 inch') price -= 8;
    if (cakeSize === '10 inch') price += 15;

    if (cakeFlavor === 'Sicilian Pistachio') price += 7;
    if (cakeFlavor === 'Rich Red Velvet') price += 4;

    if (cakeFrosting === 'Chocolate Ganache') price += 5;
    if (cakeFrosting === 'Pistachio Creme') price += 6;

    cakeToppings.forEach(t => {
      const toppingObj = availableToppings.find(top => top.name === t);
      if (toppingObj) {
        price += toppingObj.price;
      }
    });

    return price;
  };

  const handleToppingToggle = (toppingName: string) => {
    if (cakeToppings.includes(toppingName)) {
      setCakeToppings(cakeToppings.filter(t => t !== toppingName));
    } else {
      setCakeToppings([...cakeToppings, toppingName]);
    }
  };

  const handleAddCustomCake = () => {
    const customPrice = calculateCustomPrice();
    const customCake: Product = {
      id: `custom-${Date.now()}`,
      name: `Custom ${cakeFlavor} Cake`,
      description: `Custom ${cakeSize} artisan cake. Layered with ${cakeFrosting} and decorated with: ${cakeToppings.join(', ') || 'Plain'}. Freshly baked to specifications.`,
      price: customPrice,
      category: 'Cakes',
      image: 'https://images.unsplash.com/photo-1535141192574-5d4897c13636?auto=format&fit=crop&q=80&w=600',
      popular: false,
      isCustom: true
    };
    
    addToCart(customCake, 1);
    setCustomAddedMessage(true);
    setTimeout(() => {
      setCustomAddedMessage(false);
    }, 4000);
  };

  const filteredProducts = selectedCategory === 'All'
    ? products
    : products.filter(p => p.category === selectedCategory);

  const testimonials = [
    {
      id: 1,
      name: 'Eleanor Vance',
      role: 'Pastry Connoisseur',
      text: "The Pineapple Cherry Cream Pie is out of this world! It perfectly balances light, airy whipped sweetness with a tart punch. It has become our official Sunday dinner centerpiece.",
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150'
    },
    {
      id: 2,
      name: 'Marcus Sterling',
      role: 'Local Event Organizer',
      text: "Uka Desserts provided catering for our luxury product launch. Their Sicilian Pistachio Macarons and Lemon Meringue Tarts were the talk of the evening. Truly professional and exquisite taste.",
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150'
    },
    {
      id: 3,
      name: 'Sofia Rodriguez',
      role: 'Frequent Customer',
      text: "I used their interactive online custom cake builder for my daughter's 10th birthday. The custom Double Chocolate Cake with Pistachio creme was magnificent and tasted divine!",
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150'
    }
  ];

  return (
    <div className="space-y-24 pb-20">
      
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-gold-50/50 via-cream-50 to-cream-50 pt-12 pb-20 lg:pt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            
            {/* Text Hero Column */}
            <div className="space-y-6 lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-100 px-3 py-1 text-xs font-semibold tracking-wider text-gold-800 uppercase font-mono shadow-sm">
                <Star className="h-3 w-3 fill-gold-600 text-gold-600" /> Signature Dessert of the Season
              </span>
              <h1 className="font-serif text-4xl font-extrabold tracking-tight text-cream-950 sm:text-5xl lg:text-6xl leading-none">
                Baking Memories, <br />
                <span className="italic text-gold-700 font-normal">One Slice</span> At A Time.
              </h1>
              <p className="max-w-xl text-md text-cream-800 font-sans leading-relaxed">
                Welcome to <strong className="font-semibold text-cream-950">Uka Desserts</strong>, where baking is an art form. We combine timeless recipes, premium organic ingredients, and high-end culinary craft to handmake gourmet pies, decadent cheesecakes, and custom cakes that delight your soul.
              </p>
              
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#storefront"
                  className="inline-flex items-center justify-center rounded-full bg-gold-700 px-6 py-3 text-sm font-semibold tracking-wide text-white shadow-md transition-smooth hover:bg-gold-800 hover:-translate-y-0.5 focus:outline-none"
                  id="hero-shop-button"
                >
                  Order Fresh Desserts
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
                <button
                  onClick={() => setCurrentTab('about')}
                  className="inline-flex items-center justify-center rounded-full border border-cream-300 bg-white px-6 py-3 text-sm font-medium tracking-wide text-cream-900 shadow-sm transition-smooth hover:bg-cream-100 hover:border-gold-300 focus:outline-none"
                  id="hero-about-button"
                >
                  Our Philosophy
                </button>
              </div>

              {/* USP stats */}
              <div className="grid grid-cols-3 gap-6 border-t border-cream-200 pt-8 max-w-lg">
                <div>
                  <span className="block font-serif text-3xl font-bold text-gold-700">100%</span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-cream-600">Organic Sourced</span>
                </div>
                <div>
                  <span className="block font-serif text-3xl font-bold text-gold-700">Fresh</span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-cream-600">Baked Daily</span>
                </div>
                <div>
                  <span className="block font-serif text-3xl font-bold text-gold-700">4.9 ★</span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-cream-600">Customer Rating</span>
                </div>
              </div>
            </div>

            {/* Visual Hero Column */}
            <div className="lg:col-span-5 relative flex justify-center">
              <div className="relative w-full max-w-sm lg:max-w-none aspect-[3/4] overflow-hidden rounded-2xl border-2 border-gold-200/50 shadow-2xl">
                <img
                  src="/src/assets/images/uka_signature_pie_1783588762482.jpg"
                  alt="Uka Signature Pineapple Cream Pie"
                  className="h-full w-full object-cover transition-all duration-700 hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                
                {/* Floating Sweet Badge */}
                <div className="absolute bottom-6 left-6 right-6 rounded-xl border border-white/20 bg-cream-950/90 p-4 text-white backdrop-blur-md shadow-xl flex items-center justify-between">
                  <div>
                    <h3 className="font-serif text-sm font-semibold tracking-wide">Signature Pineapple Cherry Pie</h3>
                    <p className="text-xs text-gold-300 font-mono mt-0.5">$34.00 — Graham Cracker & Whipped Cream</p>
                  </div>
                  <button
                    onClick={() => {
                      const sigProduct = products.find(p => p.id === 'prod-signature-pie');
                      if (sigProduct) addToCart(sigProduct);
                    }}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-gold-600 text-white transition-smooth hover:bg-gold-500 focus:outline-none"
                    title="Add Signature Pie to Cart"
                    id="add-sig-pie-hero"
                  >
                    <Plus className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Decorative background element */}
              <div className="absolute -top-6 -right-6 -z-10 h-32 w-32 rounded-full bg-gold-100 opacity-70 blur-2xl"></div>
              <div className="absolute -bottom-6 -left-6 -z-10 h-32 w-32 rounded-full bg-cream-200 opacity-60 blur-2xl"></div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. MAIN STOREFRONT SECTION */}
      <section id="storefront" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <div className="text-center max-w-xl mx-auto space-y-3">
          <span className="font-mono text-xs uppercase tracking-widest text-gold-600 font-semibold">Online Patisserie</span>
          <h2 className="font-serif text-3xl font-bold tracking-tight text-cream-950 sm:text-4xl">
            Explore Our Baked Confections
          </h2>
          <p className="text-sm text-cream-800 font-sans">
            Every creation is prepared fresh-to-order by our culinary pastry team and packaged with loving care. Browse our collection or build a custom pastry below.
          </p>
        </div>

        {/* Category filter tabs */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-5 py-2 text-xs font-semibold tracking-wide transition-smooth focus:outline-none ${
                selectedCategory === cat
                  ? 'bg-gold-700 text-white shadow-md'
                  : 'bg-white border border-cream-200 text-cream-800 hover:bg-cream-100'
              }`}
              id={`filter-tab-${cat.replace(/\s+/g, '-').toLowerCase()}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="mt-10 grid grid-cols-1 gap-y-10 gap-x-6 sm:grid-cols-2 lg:grid-cols-3 xl:gap-x-8">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                key={product.id}
                className="group relative flex flex-col overflow-hidden rounded-xl border border-cream-200 bg-white shadow-sm transition-smooth hover:shadow-lg hover:border-gold-300"
              >
                {/* Popular Badge */}
                {product.popular && (
                  <span className="absolute top-3 left-3 z-10 rounded-full bg-gold-600 px-2.5 py-0.5 text-[9px] font-mono font-bold uppercase tracking-wider text-white shadow-sm">
                    Best Seller
                  </span>
                )}

                {/* Product Image Frame */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-cream-100">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover transition-smooth group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 transition-smooth group-hover:opacity-100" />
                  
                  {/* Quick view floating eye */}
                  <button
                    onClick={() => { setSelectedProduct(product); setDetailQty(1); }}
                    className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-cream-950 shadow-sm transition-smooth hover:bg-gold-600 hover:text-white focus:outline-none"
                    title="Quick View Details"
                    id={`quick-view-${product.id}`}
                  >
                    <Eye className="h-4 w-4" />
                  </button>
                </div>

                {/* Product Meta */}
                <div className="flex flex-1 flex-col p-5 space-y-3 justify-between">
                  <div className="space-y-1">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-gold-600 font-semibold">
                      {product.category}
                    </span>
                    <h3 className="font-serif text-base font-bold text-cream-950 tracking-wide line-clamp-1">
                      {product.name}
                    </h3>
                    <p className="text-xs text-cream-700 font-sans line-clamp-2 leading-relaxed">
                      {product.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-cream-100 mt-2">
                    <span className="font-mono text-base font-bold text-cream-950">
                      ${product.price.toFixed(2)}
                    </span>
                    <button
                      onClick={() => addToCart(product, 1)}
                      className="rounded-full bg-cream-950 px-4 py-2 text-xs font-semibold tracking-wide text-white shadow-sm transition-smooth hover:bg-gold-700 focus:outline-none"
                      id={`add-to-cart-${product.id}`}
                    >
                      Add to Order
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* 3. INTERACTIVE CUSTOM CAKE BUILDER (Luxury Bento Board) */}
      <section className="bg-cream-100 py-20 border-y border-cream-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Customizer Panel Description */}
            <div className="lg:col-span-5 space-y-6">
              <span className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-widest text-gold-700 font-bold">
                <Wand2 className="h-4 w-4 text-gold-600 animate-pulse" /> The Atelier Studio
              </span>
              <h2 className="font-serif text-3xl font-bold tracking-tight text-cream-950 sm:text-4xl">
                Design Your Dream Custom Cake
              </h2>
              <p className="text-sm text-cream-800 leading-relaxed font-sans">
                Unleash your creativity. Specify your size, flavor base, decadent frosting layers, and gourmet toppings. Our master pastry chefs will bake and sculpt your custom request down to the millimetre.
              </p>
              
              <div className="bg-white/80 rounded-xl p-4 border border-cream-200 shadow-sm space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-cream-800">Custom Order Pricing</span>
                  <span className="font-mono text-md font-extrabold text-gold-700">
                    ${calculateCustomPrice().toFixed(2)}
                  </span>
                </div>
                <button
                  onClick={handleAddCustomCake}
                  className="w-full inline-flex items-center justify-center rounded-full bg-gold-700 py-3 text-sm font-semibold tracking-wide text-white shadow-md transition-smooth hover:bg-gold-800 focus:outline-none"
                  id="add-custom-cake-button"
                >
                  Add Custom Cake to Cart
                </button>
                <AnimatePresence>
                  {customAddedMessage && (
                    <motion.p
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="text-center text-xs font-semibold text-green-600"
                    >
                      ✓ Custom cake added to order list! Check your shopping bag.
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Customizer Active Controls (Bento Panel) */}
            <div className="lg:col-span-7 bg-white rounded-2xl border border-cream-200 p-6 sm:p-8 shadow-xl grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Size and Flavor */}
              <div className="space-y-6">
                {/* 1. Size Selection */}
                <div className="space-y-2.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-cream-700 font-mono">
                    1. Choose Sponge Size
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['6 inch', '8 inch', '10 inch'] as const).map(size => (
                      <button
                        key={size}
                        onClick={() => setCakeSize(size)}
                        className={`rounded-lg py-2.5 text-xs font-bold transition-smooth focus:outline-none border ${
                          cakeSize === size
                            ? 'bg-gold-50 border-gold-400 text-gold-800'
                            : 'border-cream-200 text-cream-800 hover:bg-cream-50'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                  <span className="block text-[10px] text-cream-600 font-sans">
                    6" serves 4-6 | 8" serves 8-12 | 10" serves 14-20
                  </span>
                </div>

                {/* 2. Flavor Selection */}
                <div className="space-y-2.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-cream-700 font-mono">
                    2. Gourmet Sponge Flavor
                  </label>
                  <div className="space-y-1.5">
                    {(['Vanilla Bean', 'Double Chocolate', 'Sicilian Pistachio', 'Rich Red Velvet'] as const).map(flavor => (
                      <button
                        key={flavor}
                        onClick={() => setCakeFlavor(flavor)}
                        className={`w-full flex items-center justify-between rounded-lg px-4 py-2.5 text-xs text-left transition-smooth focus:outline-none border ${
                          cakeFlavor === flavor
                            ? 'bg-gold-50 border-gold-400 text-gold-800 font-bold'
                            : 'border-cream-200 text-cream-800 hover:bg-cream-50'
                        }`}
                      >
                        <span>{flavor}</span>
                        {flavor === 'Sicilian Pistachio' && <span className="text-[10px] text-gold-600 font-mono font-medium">+$7.00</span>}
                        {flavor === 'Rich Red Velvet' && <span className="text-[10px] text-gold-600 font-mono font-medium">+$4.00</span>}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Frosting and Toppings */}
              <div className="space-y-6">
                {/* 3. Frosting Selection */}
                <div className="space-y-2.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-cream-700 font-mono">
                    3. Decadent Cream Layer
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {(['Vanilla Buttercream', 'Cream Cheese Frosting', 'Chocolate Ganache', 'Pistachio Creme'] as const).map(frosting => (
                      <button
                        key={frosting}
                        onClick={() => setCakeFrosting(frosting)}
                        className={`rounded-lg p-2 text-left text-xs transition-smooth focus:outline-none border flex flex-col justify-between h-14 ${
                          cakeFrosting === frosting
                            ? 'bg-gold-50 border-gold-400 text-gold-800 font-bold'
                            : 'border-cream-200 text-cream-800 hover:bg-cream-50'
                        }`}
                      >
                        <span className="line-clamp-1">{frosting}</span>
                        <span className="text-[9px] font-mono text-gold-600">
                          {frosting === 'Chocolate Ganache' ? '+$5.00' : frosting === 'Pistachio Creme' ? '+$6.00' : 'Included'}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* 4. Topping Selection (Multi-select) */}
                <div className="space-y-2.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-cream-700 font-mono">
                    4. Gourmet Toppings (Optional)
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {availableToppings.map(top => {
                      const isSelected = cakeToppings.includes(top.name);
                      return (
                        <button
                          key={top.name}
                          onClick={() => handleToppingToggle(top.name)}
                          className={`rounded-lg p-2 text-left text-xs transition-smooth focus:outline-none border flex flex-col justify-between h-14 ${
                            isSelected
                              ? 'bg-gold-100 border-gold-500 text-gold-900 font-bold shadow-sm'
                              : 'border-cream-200 text-cream-800 hover:bg-cream-50'
                          }`}
                        >
                          <span className="line-clamp-1">{top.name}</span>
                          <span className="text-[9px] font-mono text-gold-600">
                            +${top.price.toFixed(2)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 4. REVIEWS & TESTIMONIALS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto space-y-3">
          <span className="font-mono text-xs uppercase tracking-widest text-gold-600 font-semibold">Tasting Log</span>
          <h2 className="font-serif text-3xl font-bold tracking-tight text-cream-950 sm:text-4xl">
            Savour the Endorsements
          </h2>
          <p className="text-sm text-cream-800 font-sans">
            Hear what our esteemed clientele have to say about their sweet encounters with our bakers.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test) => (
            <div
              key={test.id}
              className="flex flex-col justify-between bg-white border border-cream-200 p-6 rounded-2xl shadow-sm relative overflow-hidden transition-smooth hover:shadow-md hover:border-gold-300"
            >
              {/* Quote marks element */}
              <span className="absolute top-4 right-6 font-serif text-6xl text-gold-100 select-none">“</span>
              
              <div className="space-y-4">
                {/* Stars */}
                <div className="flex items-center gap-0.5 text-gold-500">
                  {Array.from({ length: test.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-gold-500 text-gold-500" />
                  ))}
                </div>
                <p className="text-sm text-cream-900 italic font-sans leading-relaxed relative z-10">
                  "{test.text}"
                </p>
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-3 mt-6 pt-4 border-t border-cream-100">
                <img
                  src={test.avatar}
                  alt={test.name}
                  className="h-10 w-10 rounded-full object-cover border border-gold-300"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-serif text-sm font-bold text-cream-950 tracking-wide">{test.name}</h4>
                  <p className="text-[10px] font-mono text-cream-600 uppercase tracking-wider">{test.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. PRODUCT DETAILS MODAL */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-cream-950/40 backdrop-blur-sm"
          >
            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-cream-200 bg-white shadow-2xl flex flex-col md:flex-row max-h-[90vh] md:max-h-[80vh]"
            >
              {/* Image box */}
              <div className="w-full md:w-1/2 aspect-video md:aspect-auto relative bg-cream-100">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="h-full w-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Content box */}
              <div className="w-full md:w-1/2 p-6 flex flex-col justify-between overflow-y-auto space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-gold-600 font-bold">
                      {selectedProduct.category}
                    </span>
                    <button
                      onClick={() => setSelectedProduct(null)}
                      className="text-cream-500 hover:text-cream-950 p-1 rounded-full hover:bg-cream-100 transition-smooth"
                    >
                      ✕
                    </button>
                  </div>
                  <h3 className="font-serif text-xl font-extrabold text-cream-950 tracking-wide leading-tight">
                    {selectedProduct.name}
                  </h3>
                  <p className="font-mono text-lg font-bold text-gold-700">
                    ${selectedProduct.price.toFixed(2)}
                  </p>
                  <p className="text-xs text-cream-800 font-sans leading-relaxed">
                    {selectedProduct.description}
                  </p>

                  {/* Mocked Premium Ingredients list */}
                  <div className="space-y-2">
                    <h4 className="text-[10px] font-bold uppercase tracking-wider text-cream-600 font-mono">
                      Artisanal Key Ingredients
                    </h4>
                    <ul className="grid grid-cols-2 gap-1.5 text-xs text-cream-800 font-sans">
                      <li className="flex items-center gap-1.5">
                        <Check className="h-3.5 w-3.5 text-gold-600" /> Organic Unbleached Flour
                      </li>
                      <li className="flex items-center gap-1.5">
                        <Check className="h-3.5 w-3.5 text-gold-600" /> Farm Fresh Egg Yolks
                      </li>
                      <li className="flex items-center gap-1.5">
                        <Check className="h-3.5 w-3.5 text-gold-600" /> Madagascan Vanilla Extract
                      </li>
                      <li className="flex items-center gap-1.5">
                        <Check className="h-3.5 w-3.5 text-gold-600" /> Pure Organic Cane Sugar
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Adding action block */}
                <div className="flex items-center justify-between pt-4 border-t border-cream-100">
                  {/* Quantity adjustment */}
                  <div className="flex items-center gap-3 border border-cream-200 rounded-full px-3 py-1.5 bg-cream-50 shadow-sm">
                    <button
                      onClick={() => setDetailQty(Math.max(1, detailQty - 1))}
                      className="p-1 text-cream-700 hover:text-cream-950 transition-smooth"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="font-mono text-sm font-bold w-4 text-center">
                      {detailQty}
                    </span>
                    <button
                      onClick={() => setDetailQty(detailQty + 1)}
                      className="p-1 text-cream-700 hover:text-cream-950 transition-smooth"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <button
                    onClick={() => {
                      addToCart(selectedProduct, detailQty);
                      setSelectedProduct(null);
                    }}
                    className="rounded-full bg-gold-700 px-6 py-2.5 text-xs font-semibold tracking-wide text-white shadow-md transition-smooth hover:bg-gold-800 focus:outline-none"
                  >
                    Add ${ (selectedProduct.price * detailQty).toFixed(2) } to Cart
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
