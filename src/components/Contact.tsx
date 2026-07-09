import React from 'react';
import { Mail, Phone, MapPin, Clock, Send, MessageSquareHeart } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Contact() {
  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitting, setSubmitting] = React.useState(false);
  const [submitStatus, setSubmitStatus] = React.useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitStatus('idle');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setSubmitStatus('error');
      }
    } catch (err) {
      setSubmitStatus('error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pb-20 space-y-24">
      
      {/* 1. Header */}
      <section className="pt-12 sm:pt-20 text-center max-w-xl mx-auto space-y-3">
        <span className="font-mono text-xs uppercase tracking-widest text-gold-600 font-bold">Get In Touch</span>
        <h1 className="font-serif text-3xl font-extrabold tracking-tight text-cream-950 sm:text-4xl lg:text-5xl">
          Contact Our Patisserie
        </h1>
        <p className="text-sm text-cream-800 font-sans leading-relaxed">
          Have an inquiry, custom event, or simple pastry craving? Fill out our form, visit our storefront, or call our executive bakers.
        </p>
      </section>

      {/* 2. Main Content Grid (Contact Cards vs Form) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Info Details and Map Column */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Quick Contacts Block */}
            <div className="bg-white rounded-2xl border border-cream-200 p-6 shadow-sm space-y-6">
              <h2 className="font-serif text-base font-bold text-cream-950 tracking-wide border-b border-cream-100 pb-3">
                Storefront Directory
              </h2>
              
              <ul className="space-y-4 text-xs text-cream-800 font-sans">
                <li className="flex gap-3">
                  <MapPin className="h-4.5 w-4.5 text-gold-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-cream-950 font-semibold mb-0.5">Physical Address</strong>
                    <span>102 Bakery Boulevard, Suite A, Gourmet District, New York, NY 10013</span>
                  </div>
                </li>
                <li className="flex gap-3">
                  <Phone className="h-4.5 w-4.5 text-gold-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-cream-950 font-semibold mb-0.5">Phone Lines</strong>
                    <span className="font-mono">+1 (555) 852-2253 (Gourmet Delivery Desk)</span>
                  </div>
                </li>
                <li className="flex gap-3">
                  <Mail className="h-4.5 w-4.5 text-gold-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-cream-950 font-semibold mb-0.5">Email Channels</strong>
                    <span>hello@ukadesserts.com (General & Bespoke Inquiries)</span>
                  </div>
                </li>
                <li className="flex gap-3">
                  <Clock className="h-4.5 w-4.5 text-gold-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-cream-950 font-semibold mb-0.5">Kitchen Hours</strong>
                    <span>Tue – Sat: 8:00 AM – 7:00 PM | Sun: 10:00 AM – 5:00 PM <br />(Mon: Closed)</span>
                  </div>
                </li>
              </ul>
            </div>

            {/* Custom Aesthetic Map Visualizer */}
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-cream-200 bg-cream-950 p-6 flex flex-col justify-between shadow-md">
              {/* Map grid lines (CSS style representation) */}
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
              
              <div className="relative flex justify-between items-start text-white z-10">
                <div>
                  <span className="font-mono text-[9px] uppercase text-gold-400 tracking-wider">SATELLITE POSITION</span>
                  <h4 className="font-serif text-xs font-bold mt-0.5">Gourmet District Grid</h4>
                </div>
                <span className="font-mono text-[9px] text-cream-300">40.7235° N, 74.0021° W</span>
              </div>

              {/* Pinpoint visual */}
              <div className="relative flex flex-col items-center justify-center my-4 z-10">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-600/20 border-2 border-gold-500 animate-pulse relative">
                  <div className="h-3 w-3 rounded-full bg-gold-500 shadow-lg" />
                </div>
                <span className="mt-2 font-mono text-[10px] text-white bg-cream-900 border border-white/10 rounded px-2 py-0.5 font-bold tracking-wider">
                  UKA DESSERTS
                </span>
              </div>

              <div className="relative text-cream-300 text-[10px] font-sans leading-tight border-t border-white/10 pt-3 z-10">
                Corner of Bakery Blvd & Flour St. Parking spots reserved for cake collections on Suite A.
              </div>
            </div>

          </div>

          {/* Form Column */}
          <div className="lg:col-span-7 bg-white border border-cream-200 p-6 sm:p-8 rounded-2xl shadow-sm">
            <div className="flex items-center gap-2 mb-6 border-b border-cream-100 pb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gold-50 text-gold-700">
                <MessageSquareHeart className="h-4.5 w-4.5" />
              </div>
              <div>
                <h2 className="font-serif text-base font-bold text-cream-950 tracking-wide">
                  Send A Message
                </h2>
                <p className="text-[11px] text-cream-600 font-sans">
                  Use this form to contact our administrative offices directly.
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-cream-700 font-mono">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Christian Dior"
                    className="w-full rounded-lg border border-cream-200 bg-white px-4 py-2.5 text-sm transition-smooth focus:border-gold-500 focus:outline-none"
                  />
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-cream-700 font-mono">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. dior@example.com"
                    className="w-full rounded-lg border border-cream-200 bg-white px-4 py-2.5 text-sm transition-smooth focus:border-gold-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-cream-700 font-mono">
                  Subject Line *
                </label>
                <input
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="e.g. Bulk Catering for Corporate Event"
                  className="w-full rounded-lg border border-cream-200 bg-white px-4 py-2.5 text-sm transition-smooth focus:border-gold-500 focus:outline-none"
                />
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-cream-700 font-mono">
                  Inquiry Message *
                </label>
                <textarea
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Provide details about your custom catering, cake requests, or overall feedback..."
                  className="w-full rounded-lg border border-cream-200 bg-white px-4 py-2.5 text-sm transition-smooth focus:border-gold-500 focus:outline-none resize-none"
                />
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between pt-2">
                <span className="text-[10px] text-cream-600 font-sans italic">
                  * Required input fields
                </span>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center rounded-full bg-cream-950 px-6 py-2.5 text-xs font-semibold tracking-wide text-white shadow-md transition-smooth hover:bg-gold-700 focus:outline-none disabled:opacity-50"
                  id="submit-contact-message"
                >
                  {submitting ? 'Transmitting...' : 'Send Message'}
                  <Send className="ml-2 h-3.5 w-3.5" />
                </button>
              </div>

              {/* Feedback Notifications */}
              <AnimatePresence>
                {submitStatus === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="rounded-lg bg-green-50 border border-green-200 p-4 text-xs font-semibold text-green-800"
                  >
                    ✓ Your message was submitted successfully. Our bakers will check the inbox and reach out to you!
                  </motion.div>
                )}
                {submitStatus === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="rounded-lg bg-red-50 border border-red-200 p-4 text-xs font-semibold text-red-800"
                  >
                    ❌ Submission failed. Please verify your internet connection or try again.
                  </motion.div>
                )}
              </AnimatePresence>

            </form>
          </div>

        </div>
      </section>

    </div>
  );
}
