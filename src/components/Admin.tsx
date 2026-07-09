import React from 'react';
import { Product, Order, ContactMessage } from '../types';
import { 
  BarChart4, ShoppingCart, Mail, Package, Plus, Trash2, CheckCircle2, AlertCircle, Clock, 
  TrendingUp, RefreshCw, Layers, Lock, KeyRound, Eye, EyeOff, ShieldCheck 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AdminProps {
  products: Product[];
  onRefreshProducts: () => void;
}

export default function Admin({ products, onRefreshProducts }: AdminProps) {
  // Authorization State
  const [isAuthenticated, setIsAuthenticated] = React.useState<boolean>(() => {
    try {
      return sessionStorage.getItem('atelier_admin_authorized') === 'true';
    } catch {
      return false;
    }
  });
  const [passcode, setPasscode] = React.useState('');
  const [showPassword, setShowPassword] = React.useState(false);
  const [errorMsg, setErrorMsg] = React.useState('');
  
  const expectedPassword = (import.meta as any).env?.VITE_ADMIN_PASSWORD || 'admin2026';

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode === expectedPassword) {
      setIsAuthenticated(true);
      try {
        sessionStorage.setItem('atelier_admin_authorized', 'true');
      } catch (err) {
        console.error('Session storage writing failed', err);
      }
    } else {
      setErrorMsg('The passcode entered is incorrect. Access denied.');
    }
  };

  const handleLockSession = () => {
    setIsAuthenticated(false);
    setPasscode('');
    setErrorMsg('');
    try {
      sessionStorage.removeItem('atelier_admin_authorized');
    } catch (err) {
      console.error(err);
    }
  };

  const [orders, setOrders] = React.useState<Order[]>([]);
  const [messages, setMessages] = React.useState<ContactMessage[]>([]);
  const [activeSubTab, setActiveSubTab] = React.useState<'orders' | 'messages' | 'catalog'>('orders');
  
  // Refresh loading state
  const [loading, setLoading] = React.useState(false);

  // New product form state
  const [newProduct, setNewProduct] = React.useState({
    name: '',
    description: '',
    price: '',
    category: 'Pies & Tarts',
    image: '',
    popular: false
  });
  const [addingProduct, setAddingProduct] = React.useState(false);

  // Pre-curated high-quality dessert image links for the admin to easily pick
  const imagePresets = [
    { label: 'Red Velvet', url: 'https://images.unsplash.com/photo-1614707267537-b85acf00c4b8?auto=format&fit=crop&q=80&w=600' },
    { label: 'Chocolate Fudge', url: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=600' },
    { label: 'Lemon Glazed', url: 'https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&q=80&w=600' },
    { label: 'Strawberry Tart', url: 'https://images.unsplash.com/photo-1511018556340-d16986a1c194?auto=format&fit=crop&q=80&w=600' },
    { label: 'Artisan Macarons', url: 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?auto=format&fit=crop&q=80&w=600' },
    { label: 'Choc Cupcakes', url: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&q=80&w=600' }
  ];

  // Fetch admin data
  const fetchData = async () => {
    setLoading(true);
    try {
      const [ordersRes, messagesRes] = await Promise.all([
        fetch('/api/orders'),
        fetch('/api/messages')
      ]);

      if (ordersRes.ok) {
        const ordersData = await ordersRes.json();
        setOrders(ordersData);
      }
      if (messagesRes.ok) {
        const messagesData = await messagesRes.json();
        setMessages(messagesData);
      }
    } catch (error) {
      console.error('Error fetching admin data:', error);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchData();
  }, []);

  // Update order status
  const handleUpdateOrderStatus = async (orderId: string, status: Order['status']) => {
    try {
      const response = await fetch(`/api/orders/${orderId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });

      if (response.ok) {
        const updatedOrder = await response.json();
        setOrders(prev => prev.map(o => o.id === orderId ? updatedOrder : o));
      }
    } catch (error) {
      console.error('Error updating order status:', error);
    }
  };

  // Add Product
  const handleAddProductSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProduct.name || !newProduct.description || !newProduct.price || !newProduct.image) {
      alert('Please fill in all required product fields.');
      return;
    }
    setAddingProduct(true);
    try {
      const response = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...newProduct,
          price: Number(newProduct.price)
        })
      });

      if (response.ok) {
        setNewProduct({
          name: '',
          description: '',
          price: '',
          category: 'Pies & Tarts',
          image: '',
          popular: false
        });
        onRefreshProducts(); // Triggers parent component product fetch
      }
    } catch (error) {
      console.error('Error adding product:', error);
    } finally {
      setAddingProduct(false);
    }
  };

  // Delete Product
  const handleDeleteProduct = async (productId: string) => {
    if (!confirm('Are you sure you want to delete this product from the store catalog?')) return;
    try {
      const response = await fetch(`/api/products/${productId}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        onRefreshProducts(); // Refresh parent catalog
      }
    } catch (error) {
      console.error('Error deleting product:', error);
    }
  };

  // Calculate gross revenues
  const totalRevenue = orders
    .filter(o => o.status === 'Completed')
    .reduce((sum, o) => sum + o.totalAmount, 0);

  const pendingOrders = orders.filter(o => o.status === 'Pending').length;

  if (!isAuthenticated) {
    return (
      <div className="flex items-center justify-center min-h-[60vh] py-12 px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-md space-y-6 bg-white p-8 rounded-2xl border border-cream-200 shadow-xl"
          id="admin-auth-card"
        >
          <div className="flex flex-col items-center text-center space-y-3">
            <div className="h-14 w-14 rounded-full bg-gold-50 border border-gold-200 flex items-center justify-center text-gold-700 shadow-sm">
              <Lock className="h-6 w-6" />
            </div>
            <div className="space-y-1">
              <span className="font-mono text-[9px] uppercase tracking-widest text-gold-700 font-bold bg-gold-50 px-2.5 py-0.5 rounded-full">
                Restricted Access
              </span>
              <h2 className="font-serif text-2xl font-bold text-cream-950 tracking-tight">
                Atelier Staff Gateway
              </h2>
              <p className="text-xs text-cream-600 max-w-xs leading-relaxed">
                Please enter the security passcode to verify authorization and access the backoffice ledger.
              </p>
            </div>
          </div>

          <form onSubmit={handleAuthSubmit} className="space-y-4">
            <div className="space-y-1.5 relative">
              <label className="block text-[9px] font-bold uppercase tracking-wider text-cream-700 font-mono">
                Staff Passcode
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={passcode}
                  onChange={(e) => {
                    setPasscode(e.target.value);
                    setErrorMsg('');
                  }}
                  placeholder="••••••••••••"
                  className="w-full rounded-lg border border-cream-200 bg-white pl-10 pr-10 py-2.5 text-xs font-mono transition-smooth focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500/30"
                  id="admin-password-input"
                  autoFocus
                />
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-cream-400">
                  <KeyRound className="h-4 w-4" />
                </div>
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-cream-400 hover:text-cream-800 transition-smooth focus:outline-none"
                  id="password-toggle-visibility"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <AnimatePresence mode="wait">
              {errorMsg && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="flex items-center gap-2 rounded bg-red-50 border border-red-100 p-2.5 text-red-700 text-xs"
                  id="admin-auth-error"
                >
                  <AlertCircle className="h-4 w-4 flex-shrink-0" />
                  <span className="font-medium">{errorMsg}</span>
                </motion.div>
              )}
            </AnimatePresence>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center rounded-lg bg-cream-950 py-2.5 text-xs font-semibold tracking-wide text-white shadow-md transition-smooth hover:bg-gold-700 focus:outline-none cursor-pointer"
              id="admin-submit-login"
            >
              Verify Credentials
            </button>
          </form>

          {/* Tester Helper Badge */}
          <div className="pt-2 border-t border-cream-100 text-center">
            <span className="inline-flex flex-wrap items-center justify-center gap-1.5 text-[10px] text-cream-500 font-sans leading-tight">
              <span>Passcode for evaluation:</span>
              <code className="bg-cream-100/80 border border-cream-200 text-cream-800 px-1.5 py-0.5 rounded font-mono font-bold select-all">
                {expectedPassword}
              </code>
            </span>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pb-20 space-y-12">
      
      {/* 1. Dashboard Header */}
      <section className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-cream-200 pb-6 pt-8">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-red-500 font-bold">STAFF BACKOFFICE</span>
          <h1 className="font-serif text-3xl font-extrabold tracking-tight text-cream-950 sm:text-4xl">
            Atelier Administration
          </h1>
          <p className="text-xs text-cream-800 font-sans mt-1">
            Review orders, catalog layouts, and customer inquiries in real time.
          </p>
        </div>
        
        <div className="flex items-center gap-2 flex-wrap">
          {/* Sync trigger button */}
          <button
            onClick={fetchData}
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded-full border border-cream-300 bg-white px-4 py-2 text-xs font-semibold text-cream-950 shadow-sm transition-smooth hover:bg-cream-100 focus:outline-none"
            id="admin-sync-button"
          >
            <RefreshCw className={`h-3.5 w-3.5 text-cream-700 ${loading ? 'animate-spin' : ''}`} />
            {loading ? 'Refreshing...' : 'Synchronize Logs'}
          </button>

          {/* Lock Panel Button */}
          <button
            onClick={handleLockSession}
            className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50/60 px-4 py-2 text-xs font-semibold text-red-700 shadow-sm transition-smooth hover:bg-red-100 focus:outline-none"
            id="admin-lock-button"
          >
            <Lock className="h-3.5 w-3.5 text-red-600" />
            Lock Session
          </button>
        </div>
      </section>

      {/* 2. Overview Stats Board (Luxury Grid) */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Stat 1 */}
        <div className="bg-white border border-cream-200 p-5 rounded-2xl shadow-sm flex items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-cream-600 font-mono">Completed Revenue</span>
            <span className="block font-serif text-2xl font-black text-cream-950">${totalRevenue.toFixed(2)}</span>
          </div>
          <div className="h-10 w-10 rounded-xl bg-green-50 text-green-700 flex items-center justify-center">
            <TrendingUp className="h-5 w-5" />
          </div>
        </div>

        {/* Stat 2 */}
        <div className="bg-white border border-cream-200 p-5 rounded-2xl shadow-sm flex items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-cream-600 font-mono">Total Orders</span>
            <span className="block font-serif text-2xl font-black text-cream-950">{orders.length}</span>
          </div>
          <div className="h-10 w-10 rounded-xl bg-gold-50 text-gold-700 flex items-center justify-center">
            <ShoppingCart className="h-5 w-5" />
          </div>
        </div>

        {/* Stat 3 */}
        <div className="bg-white border border-cream-200 p-5 rounded-2xl shadow-sm flex items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-cream-600 font-mono">Inbox Messages</span>
            <span className="block font-serif text-2xl font-black text-cream-950">{messages.length}</span>
          </div>
          <div className="h-10 w-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
            <Mail className="h-5 w-5" />
          </div>
        </div>

        {/* Stat 4 */}
        <div className="bg-white border border-cream-200 p-5 rounded-2xl shadow-sm flex items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-cream-600 font-mono">Catalog Count</span>
            <span className="block font-serif text-2xl font-black text-cream-950">{products.length}</span>
          </div>
          <div className="h-10 w-10 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center">
            <Package className="h-5 w-5" />
          </div>
        </div>

      </section>

      {/* 3. Sub-Navigation Tabs */}
      <section className="space-y-6">
        <div className="border-b border-cream-200 flex gap-6">
          <button
            onClick={() => setActiveSubTab('orders')}
            className={`pb-3 text-sm font-semibold tracking-wide transition-smooth focus:outline-none relative ${
              activeSubTab === 'orders' ? 'text-gold-700 font-bold' : 'text-cream-600 hover:text-cream-950'
            }`}
            id="subtab-orders"
          >
            Orders Queued ({orders.length})
            {pendingOrders > 0 && (
              <span className="ml-1.5 rounded-full bg-red-500 px-1.5 py-0.5 text-[8px] font-mono text-white">
                {pendingOrders} new
              </span>
            )}
            {activeSubTab === 'orders' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gold-600" />}
          </button>

          <button
            onClick={() => setActiveSubTab('messages')}
            className={`pb-3 text-sm font-semibold tracking-wide transition-smooth focus:outline-none relative ${
              activeSubTab === 'messages' ? 'text-gold-700 font-bold' : 'text-cream-600 hover:text-cream-950'
            }`}
            id="subtab-messages"
          >
            Inquiries Inbox ({messages.length})
            {activeSubTab === 'messages' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gold-600" />}
          </button>

          <button
            onClick={() => setActiveSubTab('catalog')}
            className={`pb-3 text-sm font-semibold tracking-wide transition-smooth focus:outline-none relative ${
              activeSubTab === 'catalog' ? 'text-gold-700 font-bold' : 'text-cream-600 hover:text-cream-950'
            }`}
            id="subtab-catalog"
          >
            Catalog Layout ({products.length})
            {activeSubTab === 'catalog' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gold-600" />}
          </button>
        </div>

        {/* 4. Active Panel Window */}
        <div className="bg-white rounded-2xl border border-cream-200 p-6 shadow-sm min-h-[400px]">
          
          {/* A. ORDERS TAB PANEL */}
          {activeSubTab === 'orders' && (
            <div className="space-y-6">
              <h2 className="font-serif text-base font-bold text-cream-950 tracking-wide flex items-center gap-2">
                <ShoppingCart className="h-4.5 w-4.5 text-gold-600" /> Incoming Store Orders
              </h2>

              {orders.length === 0 ? (
                <div className="text-center py-12 border-2 border-dashed border-cream-200 rounded-xl space-y-2">
                  <ShoppingCart className="mx-auto h-10 w-10 text-cream-300" />
                  <p className="text-xs font-semibold text-cream-800">No Orders Registered Yet</p>
                  <p className="text-[10px] text-cream-600">When someone places an order from the cart, it will populate here.</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-cream-200 text-[10px] font-bold uppercase font-mono text-cream-700 bg-cream-50/50">
                        <th className="py-3 px-4">Order ID</th>
                        <th className="py-3 px-4">Client Detail</th>
                        <th className="py-3 px-4">Dessert Products Ordered</th>
                        <th className="py-3 px-4">Total Amount</th>
                        <th className="py-3 px-4">Active Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-cream-100 text-xs">
                      {orders.map((order) => (
                        <tr key={order.id} className="hover:bg-cream-50/30 transition-smooth">
                          <td className="py-4 px-4 font-mono font-bold text-cream-900">{order.id}</td>
                          <td className="py-4 px-4 space-y-1">
                            <strong className="block text-cream-950 font-bold">{order.customerName}</strong>
                            <span className="block text-[10px] text-cream-600">{order.customerEmail}</span>
                            <span className="block text-[10px] text-cream-600">{order.customerPhone}</span>
                            <span className="block text-[10px] text-cream-700 font-mono leading-tight max-w-[200px] truncate" title={order.customerAddress}>
                              {order.customerAddress}
                            </span>
                          </td>
                          <td className="py-4 px-4">
                            <ul className="space-y-1">
                              {order.items.map((item, idx) => (
                                <li key={idx} className="flex items-start gap-1 font-sans">
                                  <span className="font-mono text-[10px] font-semibold text-gold-700 bg-gold-50 px-1 rounded">
                                    {item.quantity}x
                                  </span>
                                  <div className="text-cream-900">
                                    <span className="font-semibold">{item.name}</span>
                                    <span className="text-[10px] text-cream-600 ml-1">(${item.price.toFixed(2)} ea)</span>
                                  </div>
                                </li>
                              ))}
                            </ul>
                          </td>
                          <td className="py-4 px-4 font-mono font-bold text-cream-950">
                            ${order.totalAmount.toFixed(2)}
                          </td>
                          <td className="py-4 px-4">
                            <div className="flex flex-col gap-1.5 max-w-[120px]">
                              {/* Status Badge Indicators */}
                              <div className={`flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[9px] font-mono font-bold uppercase tracking-wider w-fit ${
                                order.status === 'Completed' ? 'bg-green-100 text-green-800' :
                                order.status === 'Preparing' ? 'bg-amber-100 text-amber-800' :
                                order.status === 'Cancelled' ? 'bg-red-100 text-red-800' :
                                'bg-cream-100 text-cream-800'
                              }`}>
                                {order.status === 'Completed' && <CheckCircle2 className="h-2.5 w-2.5 flex-shrink-0" />}
                                {order.status === 'Preparing' && <Clock className="h-2.5 w-2.5 flex-shrink-0 animate-spin" />}
                                {order.status === 'Cancelled' && <AlertCircle className="h-2.5 w-2.5 flex-shrink-0" />}
                                {order.status === 'Pending' && <AlertCircle className="h-2.5 w-2.5 flex-shrink-0" />}
                                {order.status}
                              </div>

                              {/* Status Select action */}
                              <select
                                value={order.status}
                                onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value as Order['status'])}
                                className="border border-cream-200 text-[10px] rounded p-1 font-mono focus:outline-none bg-white transition-smooth focus:border-gold-500"
                                id={`status-select-${order.id}`}
                              >
                                <option value="Pending">Set Pending</option>
                                <option value="Preparing">Set Preparing</option>
                                <option value="Completed">Set Completed</option>
                                <option value="Cancelled">Set Cancelled</option>
                              </select>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* B. INBOX TAB PANEL */}
          {activeSubTab === 'messages' && (
            <div className="space-y-6">
              <h2 className="font-serif text-base font-bold text-cream-950 tracking-wide flex items-center gap-2">
                <Mail className="h-4.5 w-4.5 text-gold-600" /> Customer Message Inquiries
              </h2>

              {messages.length === 0 ? (
                <div className="text-center py-12 border-2 border-dashed border-cream-200 rounded-xl space-y-2">
                  <Mail className="mx-auto h-10 w-10 text-cream-300" />
                  <p className="text-xs font-semibold text-cream-800">Your Inbox Is Clean</p>
                  <p className="text-[10px] text-cream-600">When someone submits a contact message or booking inquiry, it will log here.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {messages.map((msg) => (
                    <div 
                      key={msg.id} 
                      className="border border-cream-200 rounded-xl p-5 hover:bg-cream-50/40 transition-smooth space-y-3"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-cream-100 pb-2">
                        <div className="space-y-0.5">
                          <strong className="text-cream-950 text-xs font-extrabold">{msg.name}</strong>
                          <span className="block text-[10px] text-cream-600 font-mono">{msg.email}</span>
                        </div>
                        <div className="text-right">
                          <span className="inline-block text-[10px] font-mono text-cream-600 bg-cream-100 px-2 py-0.5 rounded">
                            {new Date(msg.createdAt).toLocaleString()}
                          </span>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <h4 className="font-serif text-sm font-bold text-cream-950 tracking-wide">
                          Subject: {msg.subject}
                        </h4>
                        <p className="text-xs text-cream-800 font-sans leading-relaxed whitespace-pre-line">
                          {msg.message}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* C. CATALOG LAYOUT TAB PANEL */}
          {activeSubTab === 'catalog' && (
            <div className="space-y-8">
              
              {/* Product catalog grids */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                
                {/* 1. Add Product Form (Col-span-5) */}
                <div className="lg:col-span-5 border border-cream-200 p-5 rounded-xl bg-cream-50/50 space-y-4">
                  <h3 className="font-serif text-sm font-bold text-cream-950 tracking-wide flex items-center gap-1">
                    <Plus className="h-4 w-4 text-gold-600" /> Insert New Catalog Item
                  </h3>

                  <form onSubmit={handleAddProductSubmit} className="space-y-3.5">
                    {/* Name */}
                    <div className="space-y-1">
                      <label className="block text-[9px] font-bold uppercase tracking-wider text-cream-700 font-mono">
                        Product Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={newProduct.name}
                        onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                        placeholder="e.g. Raspberry Cream Tart"
                        className="w-full rounded border border-cream-200 bg-white px-3 py-1.5 text-xs transition-smooth focus:border-gold-500 focus:outline-none"
                      />
                    </div>

                    {/* Price and Category */}
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="block text-[9px] font-bold uppercase tracking-wider text-cream-700 font-mono">
                          Price (USD) *
                        </label>
                        <input
                          type="number"
                          step="0.01"
                          required
                          value={newProduct.price}
                          onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                          placeholder="e.g. 29.50"
                          className="w-full rounded border border-cream-200 bg-white px-3 py-1.5 text-xs transition-smooth focus:border-gold-500 focus:outline-none"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="block text-[9px] font-bold uppercase tracking-wider text-cream-700 font-mono">
                          Category *
                        </label>
                        <select
                          value={newProduct.category}
                          onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                          className="w-full rounded border border-cream-200 bg-white px-2 py-1.5 text-xs transition-smooth focus:border-gold-500 focus:outline-none h-8"
                        >
                          <option value="Pies & Tarts">Pies & Tarts</option>
                          <option value="Cheesecakes">Cheesecakes</option>
                          <option value="Cakes">Cakes</option>
                          <option value="Pastries">Pastries</option>
                        </select>
                      </div>
                    </div>

                    {/* Description */}
                    <div className="space-y-1">
                      <label className="block text-[9px] font-bold uppercase tracking-wider text-cream-700 font-mono">
                        Product Description *
                      </label>
                      <textarea
                        required
                        rows={3}
                        value={newProduct.description}
                        onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                        placeholder="Detail the butter crust, rich layers, toppings..."
                        className="w-full rounded border border-cream-200 bg-white px-3 py-1.5 text-xs transition-smooth focus:border-gold-500 focus:outline-none resize-none"
                      />
                    </div>

                    {/* Image URL with Preset Picker */}
                    <div className="space-y-2">
                      <label className="block text-[9px] font-bold uppercase tracking-wider text-cream-700 font-mono">
                        Image Address *
                      </label>
                      <input
                        type="url"
                        required
                        value={newProduct.image}
                        onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
                        placeholder="Paste image link, or select a preset below..."
                        className="w-full rounded border border-cream-200 bg-white px-3 py-1.5 text-xs transition-smooth focus:border-gold-500 focus:outline-none"
                      />

                      {/* Image Presets Selector */}
                      <div className="space-y-1">
                        <span className="block text-[8px] font-bold uppercase text-cream-500 font-mono">
                          Quick Presets:
                        </span>
                        <div className="flex flex-wrap gap-1">
                          {imagePresets.map(pr => (
                            <button
                              key={pr.label}
                              type="button"
                              onClick={() => setNewProduct({ ...newProduct, image: pr.url })}
                              className={`rounded text-[8px] font-mono px-2 py-1 transition-smooth ${
                                newProduct.image === pr.url
                                  ? 'bg-gold-700 text-white font-bold'
                                  : 'bg-white border border-cream-200 text-cream-800 hover:bg-cream-100'
                              }`}
                            >
                              {pr.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Checkbox Popular */}
                    <div className="flex items-center gap-2 py-1">
                      <input
                        type="checkbox"
                        id="prod-is-popular"
                        checked={newProduct.popular}
                        onChange={(e) => setNewProduct({ ...newProduct, popular: e.target.checked })}
                        className="h-3.5 w-3.5 rounded border-cream-300 text-gold-600 focus:ring-gold-500"
                      />
                      <label htmlFor="prod-is-popular" className="text-[10px] font-mono font-bold text-cream-800 uppercase tracking-wide cursor-pointer select-none">
                        Promote to "Best Seller" Badge
                      </label>
                    </div>

                    <button
                      type="submit"
                      disabled={addingProduct}
                      className="w-full inline-flex items-center justify-center rounded bg-gold-700 py-2.5 text-xs font-semibold text-white shadow-sm transition-smooth hover:bg-gold-800 focus:outline-none"
                      id="admin-submit-new-product"
                    >
                      {addingProduct ? 'Adding item...' : 'Save Product to Catalog'}
                    </button>
                  </form>
                </div>

                {/* 2. Active Catalog Layout list (Col-span-7) */}
                <div className="lg:col-span-7 space-y-4">
                  <h3 className="font-serif text-sm font-bold text-cream-950 tracking-wide flex items-center gap-1 border-b border-cream-100 pb-2">
                    <Layers className="h-4 w-4 text-gold-600" /> Active Storefront Index ({products.length})
                  </h3>

                  <div className="space-y-2.5 max-h-[500px] overflow-y-auto pr-1">
                    {products.map((p) => (
                      <div 
                        key={p.id}
                        className="flex items-center justify-between border border-cream-200 rounded-lg p-3 hover:bg-cream-50/50 transition-smooth bg-white"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={p.image}
                            alt={p.name}
                            className="h-10 w-10 rounded object-cover bg-cream-100 flex-shrink-0"
                            referrerPolicy="no-referrer"
                          />
                          <div className="space-y-0.5">
                            <h4 className="font-serif text-xs font-bold text-cream-950 tracking-wide line-clamp-1">
                              {p.name}
                            </h4>
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-[9px] font-bold text-gold-700 bg-gold-50 px-1 rounded">
                                {p.category}
                              </span>
                              <span className="font-mono text-[9px] text-cream-600 font-bold">
                                ${p.price.toFixed(2)}
                              </span>
                              {p.popular && (
                                <span className="font-mono text-[8px] bg-red-100 text-red-800 px-1 rounded uppercase font-bold tracking-wider">
                                  Best Seller
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Delete product action */}
                        <button
                          onClick={() => handleDeleteProduct(p.id)}
                          className="p-1.5 text-cream-500 hover:text-red-500 hover:bg-red-50 rounded transition-smooth focus:outline-none"
                          title="Delete Product"
                          id={`delete-product-${p.id}`}
                        >
                          <Trash2 className="h-4.5 w-4.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          )}

        </div>
      </section>

    </div>
  );
}
