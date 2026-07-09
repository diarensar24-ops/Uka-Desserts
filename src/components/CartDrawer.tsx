import React from 'react';
import { Product, OrderItem } from '../types';
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CartItem {
  product: Product;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  updateQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  updateQuantity,
  removeFromCart,
  clearCart
}: CartDrawerProps) {
  const [checkoutStep, setCheckoutStep] = React.useState<'cart' | 'details' | 'success'>('cart');
  const [submitting, setSubmitting] = React.useState(false);
  const [placedOrderId, setPlacedOrderId] = React.useState('');

  // Customer Form State
  const [customerInfo, setCustomerInfo] = React.useState({
    name: '',
    email: '',
    phone: '',
    address: ''
  });

  // Calculate cart subtotal
  const totalAmount = cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  // Handle checkout submission to Express backend
  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerInfo.name || !customerInfo.email || !customerInfo.phone || !customerInfo.address) {
      alert('Please fill in all checkout fields.');
      return;
    }
    setSubmitting(true);

    const orderItems: OrderItem[] = cartItems.map(item => ({
      productId: item.product.id,
      name: item.product.name,
      price: item.product.price,
      quantity: item.quantity
    }));

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: customerInfo.name,
          customerEmail: customerInfo.email,
          customerPhone: customerInfo.phone,
          customerAddress: customerInfo.address,
          items: orderItems,
          totalAmount: totalAmount
        })
      });

      if (response.ok) {
        const result = await response.json();
        setPlacedOrderId(result.id);
        setCheckoutStep('success');
        clearCart();
        setCustomerInfo({ name: '', email: '', phone: '', address: '' });
      } else {
        alert('We failed to place your order. Please check your inputs or try again.');
      }
    } catch (error) {
      console.error('Error placing order:', error);
      alert('An error occurred during checkout. Please check your connection.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleClose = () => {
    onClose();
    // Reset checkout step on close if successful
    if (checkoutStep === 'success') {
      setCheckoutStep('cart');
      setPlacedOrderId('');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 z-50 bg-cream-950/40 backdrop-blur-sm"
          />

          {/* Sliding Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-cream-200 bg-white shadow-2xl"
          >
            {/* Drawer Header */}
            <div className="flex h-20 items-center justify-between border-b border-cream-100 px-6 bg-cream-50/50">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-gold-700" />
                <span className="font-serif text-lg font-bold text-cream-950 tracking-wide">
                  Your Order Basket
                </span>
                <span className="font-mono text-xs text-cream-600 bg-cream-200/60 px-2 py-0.5 rounded-full font-bold">
                  {cartItems.length} items
                </span>
              </div>
              <button
                onClick={handleClose}
                className="rounded-full p-1.5 text-cream-500 hover:text-cream-950 hover:bg-cream-100 transition-smooth focus:outline-none"
                id="cart-drawer-close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Drawer Body */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              
              {/* STEP 1: CART LIST VIEW */}
              {checkoutStep === 'cart' && (
                cartItems.length === 0 ? (
                  <div className="flex h-full flex-col items-center justify-center space-y-3 text-center">
                    <ShoppingBag className="h-12 w-12 text-cream-200" />
                    <h3 className="font-serif text-base font-bold text-cream-950">Basket is Empty</h3>
                    <p className="text-xs text-cream-600 max-w-xs leading-relaxed">
                      Explore our handcrafted pie collections and add delicious treats to your customized order.
                    </p>
                    <button
                      onClick={onClose}
                      className="rounded-full border border-gold-300 px-5 py-2 text-xs font-semibold text-gold-800 hover:bg-gold-50 transition-smooth"
                    >
                      Return to Storefront
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cartItems.map((item) => (
                      <div
                        key={item.product.id}
                        className="flex items-center gap-4 rounded-xl border border-cream-100 p-3 bg-white hover:border-gold-200 transition-smooth"
                      >
                        {/* Image */}
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="h-14 w-14 rounded-lg object-cover bg-cream-100 flex-shrink-0"
                          referrerPolicy="no-referrer"
                        />

                        {/* Metadata */}
                        <div className="flex-1 min-w-0 space-y-1">
                          <h4 className="font-serif text-xs font-bold text-cream-950 tracking-wide truncate">
                            {item.product.name}
                          </h4>
                          {item.product.isCustom && (
                            <span className="inline-block text-[8px] uppercase tracking-wider font-mono font-bold text-gold-700 bg-gold-50 px-1 rounded">
                              Tailored Recipe
                            </span>
                          )}
                          <p className="text-[10px] text-cream-600 line-clamp-1 leading-tight font-sans">
                            {item.product.description}
                          </p>
                          <p className="font-mono text-[11px] font-bold text-cream-950">
                            ${(item.product.price * item.quantity).toFixed(2)}
                          </p>
                        </div>

                        {/* Adjust qty & Delete */}
                        <div className="flex flex-col items-end gap-2">
                          <button
                            onClick={() => removeFromCart(item.product.id)}
                            className="p-1 text-cream-400 hover:text-red-500 rounded transition-smooth"
                            title="Delete item"
                            id={`remove-item-${item.product.id}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>

                          <div className="flex items-center gap-2 border border-cream-200 rounded-full px-2 py-0.5 bg-cream-50 shadow-sm text-xs">
                            <button
                              onClick={() => updateQuantity(item.product.id, Math.max(1, item.quantity - 1))}
                              className="p-0.5 text-cream-700 hover:text-cream-950 transition-smooth"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="font-mono font-bold w-3 text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                              className="p-0.5 text-cream-700 hover:text-cream-950 transition-smooth"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )
              )}

              {/* STEP 2: CHECKOUT DETAILS FORM */}
              {checkoutStep === 'details' && (
                <form onSubmit={handleCheckoutSubmit} className="space-y-4">
                  <div className="border-b border-cream-100 pb-2">
                    <h3 className="font-serif text-sm font-bold text-cream-950">Delivery & Billing</h3>
                    <p className="text-[10px] text-cream-600">Please provide contact and delivery details to route your bakers' order.</p>
                  </div>

                  {/* Customer Name */}
                  <div className="space-y-1">
                    <label className="block text-[9px] font-bold uppercase tracking-wider text-cream-700 font-mono">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={customerInfo.name}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                      placeholder="e.g. Christian Dior"
                      className="w-full rounded border border-cream-200 bg-white px-3 py-2 text-xs transition-smooth focus:border-gold-500 focus:outline-none"
                    />
                  </div>

                  {/* Customer Email */}
                  <div className="space-y-1">
                    <label className="block text-[9px] font-bold uppercase tracking-wider text-cream-700 font-mono">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={customerInfo.email}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, email: e.target.value })}
                      placeholder="e.g. dior@example.com"
                      className="w-full rounded border border-cream-200 bg-white px-3 py-2 text-xs transition-smooth focus:border-gold-500 focus:outline-none"
                    />
                  </div>

                  {/* Customer Phone */}
                  <div className="space-y-1">
                    <label className="block text-[9px] font-bold uppercase tracking-wider text-cream-700 font-mono">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={customerInfo.phone}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                      placeholder="e.g. (555) 000-0000"
                      className="w-full rounded border border-cream-200 bg-white px-3 py-2 text-xs transition-smooth focus:border-gold-500 focus:outline-none"
                    />
                  </div>

                  {/* Delivery Address */}
                  <div className="space-y-1">
                    <label className="block text-[9px] font-bold uppercase tracking-wider text-cream-700 font-mono">
                      Delivery Address *
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={customerInfo.address}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, address: e.target.value })}
                      placeholder="100 Luxury St, Penthouse A, Manhattan, NY"
                      className="w-full rounded border border-cream-200 bg-white px-3 py-2 text-xs transition-smooth focus:border-gold-500 focus:outline-none resize-none"
                    />
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setCheckoutStep('cart')}
                      className="w-1/2 rounded border border-cream-300 py-2.5 text-xs font-semibold text-cream-800 hover:bg-cream-100 transition-smooth"
                    >
                      Back to Basket
                    </button>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-1/2 rounded bg-gold-700 py-2.5 text-xs font-semibold text-white shadow-md hover:bg-gold-800 transition-smooth disabled:opacity-50"
                      id="cart-submit-checkout"
                    >
                      {submitting ? 'Placing Order...' : 'Confirm Order'}
                    </button>
                  </div>
                </form>
              )}

              {/* STEP 3: SUCCESS FEEDBACK DISPLAY */}
              {checkoutStep === 'success' && (
                <div className="flex h-full flex-col items-center justify-center space-y-4 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-green-50 text-green-700 border border-green-200">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-cream-950">Gourmet Order Confirmed!</h3>
                  <p className="text-xs text-cream-800 max-w-xs leading-relaxed">
                    We have successfully filed your baking ticket. Our culinary bakers have locked in your recipe!
                  </p>
                  
                  <div className="bg-cream-50 border border-cream-200 rounded-lg p-3 w-full max-w-xs space-y-1 text-left">
                    <span className="block text-[8px] font-bold text-cream-500 font-mono uppercase">Ticket Number</span>
                    <span className="block font-mono text-xs font-black text-cream-950 select-all">{placedOrderId}</span>
                    <span className="block text-[9px] text-cream-600 mt-1 font-sans leading-tight">
                      Review status in your local administration logs or check your email for automated baking receipts.
                    </span>
                  </div>

                  <button
                    onClick={handleClose}
                    className="rounded-full bg-cream-950 px-6 py-2.5 text-xs font-semibold text-white shadow-md transition-smooth hover:bg-gold-700"
                    id="cart-success-close"
                  >
                    Finish Store Session
                  </button>
                </div>
              )}

            </div>

            {/* Drawer Footer (Subtotals) */}
            {checkoutStep !== 'success' && cartItems.length > 0 && (
              <div className="border-t border-cream-100 px-6 py-6 bg-cream-50/50 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-cream-700">Order Subtotal</span>
                  <span className="font-mono text-base font-bold text-cream-950">
                    ${totalAmount.toFixed(2)}
                  </span>
                </div>
                <p className="text-[10px] text-cream-500 font-sans leading-tight">
                  Taxes, eco packaging, and high-end delivery routing calculated upon checkout submission.
                </p>

                {checkoutStep === 'cart' && (
                  <button
                    onClick={() => setCheckoutStep('details')}
                    className="w-full inline-flex items-center justify-center rounded bg-cream-950 py-3 text-xs font-semibold tracking-wide text-white shadow-md transition-smooth hover:bg-gold-700 focus:outline-none"
                    id="cart-drawer-checkout-trigger"
                  >
                    Proceed to Delivery Checkout
                    <ArrowRight className="ml-2 h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            )}

          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
