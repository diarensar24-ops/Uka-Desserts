import React from 'react';
import { Cake, CalendarDays, Briefcase, Glasses, Check, MessageSquare, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Services() {
  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    serviceType: 'Celebration Cakes',
    eventDate: '',
    guestCount: '',
    message: ''
  });
  const [submitting, setSubmitting] = React.useState(false);
  const [submitStatus, setSubmitStatus] = React.useState<'idle' | 'success' | 'error'>('idle');

  const servicesList = [
    {
      id: 'bespoke-cakes',
      icon: Cake,
      title: 'Bespoke Celebration Cakes',
      description: 'Consult one-on-one with our executive pastry designer to draft multi-layered architectural cakes. Complete with hand-piped Swiss meringue frostings and genuine edible gold leaf foil.',
      features: ['Personalized sketch & flavor pairing', 'Tiered construction & delivery', 'Sugar flower sculpts']
    },
    {
      id: 'luxury-catering',
      icon: CalendarDays,
      title: 'Gourmet Event Catering',
      description: 'Elaborate dessert visual spreads featuring towers of pistachio macarons, miniature lemon meringue tarts, and bite-sized cheesecakes designed to harmonize with your wedding, gala, or baby shower.',
      features: ['Custom curated dessert bar menu', 'Professional display rental', 'On-site plating chef service']
    },
    {
      id: 'corporate',
      icon: Briefcase,
      title: 'Premium Corporate Delivery',
      description: 'Elevate weekly shareholder meetings or treat your corporate staff. We deliver beautifully boxed assortments of fresh cupcakes, fruit tarts, and artisan cookies to offices across the city.',
      features: ['Scheduled weekly subscriptions', 'Custom company branding edible toppers', 'Gluten-free & Vegan configurations']
    },
    {
      id: 'tasting',
      icon: Glasses,
      title: 'Private Dessert Tastings',
      description: 'Host an exclusive dessert-tasting salon in our private conservatory. Our pastry chef guides you through five seasonal courses, complete with curated wine and champagne pairings.',
      features: ['Intimate groups of up to 12 guests', 'Direct access to master chef', 'Behind-the-scenes patisserie tour']
    }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitStatus('idle');

    const messageContent = `Service Inquiry: [${formData.serviceType}]
Event Date: ${formData.eventDate || 'N/A'}
Expected Guest Count: ${formData.guestCount || 'N/A'}
Details: ${formData.message}`;

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: `Service Booking: ${formData.serviceType}`,
          message: messageContent,
        }),
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({
          name: '',
          email: '',
          serviceType: 'Celebration Cakes',
          eventDate: '',
          guestCount: '',
          message: ''
        });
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
        <span className="font-mono text-xs uppercase tracking-widest text-gold-600 font-bold">Artisanal Programs</span>
        <h1 className="font-serif text-3xl font-extrabold tracking-tight text-cream-950 sm:text-4xl lg:text-5xl">
          Our Dessert Services
        </h1>
        <p className="text-sm text-cream-800 font-sans leading-relaxed">
          From multi-tier celebration cakes to private culinary tastings, we curate magnificent sugar programs to elevate your special milestones.
        </p>
      </section>

      {/* 2. Services Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {servicesList.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className="bg-white border border-cream-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-sm transition-smooth hover:shadow-md hover:border-gold-300"
              >
                <div className="space-y-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold-50 text-gold-700">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-cream-950 tracking-wide">
                    {service.title}
                  </h3>
                  <p className="text-xs text-cream-800 leading-relaxed font-sans">
                    {service.description}
                  </p>
                  
                  <ul className="space-y-2 pt-2">
                    {service.features.map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs text-cream-900">
                        <Check className="h-4 w-4 text-gold-600 flex-shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-4 border-t border-cream-100">
                  <a
                    href="#inquiry-form"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold-700 hover:text-gold-800 transition-smooth"
                  >
                    Request Booking Consultation
                    <span>→</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Inquiry Form Section */}
      <section id="inquiry-form" className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <div className="bg-cream-100 rounded-2xl border border-cream-200 p-6 sm:p-10 shadow-lg space-y-8">
          
          <div className="text-center space-y-2">
            <span className="font-mono text-[10px] uppercase tracking-widest text-gold-700 font-bold flex items-center justify-center gap-1.5">
              <MessageSquare className="h-4 w-4" /> Consultation Desk
            </span>
            <h2 className="font-serif text-2xl font-bold tracking-tight text-cream-950 sm:text-3xl">
              Initiate A Service Consultation
            </h2>
            <p className="text-xs text-cream-800 max-w-md mx-auto">
              Tell us details about your event and our dessert concierge will call or email you within 24 hours to organize.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Name */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-cream-700 font-mono">
                  Your Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Lillian Glass"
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
                  placeholder="e.g. lillian@example.com"
                  className="w-full rounded-lg border border-cream-200 bg-white px-4 py-2.5 text-sm transition-smooth focus:border-gold-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Service Selection */}
              <div className="space-y-1.5 sm:col-span-1">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-cream-700 font-mono">
                  Service Type *
                </label>
                <select
                  value={formData.serviceType}
                  onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                  className="w-full rounded-lg border border-cream-200 bg-white px-3 py-2.5 text-sm transition-smooth focus:border-gold-500 focus:outline-none"
                >
                  <option value="Celebration Cakes">Bespoke Cakes</option>
                  <option value="Event Catering">Gourmet Catering</option>
                  <option value="Corporate Delivery">Corporate Deliveries</option>
                  <option value="Private Tasting">Dessert Tastings</option>
                </select>
              </div>

              {/* Date */}
              <div className="space-y-1.5 sm:col-span-1">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-cream-700 font-mono">
                  Event Date
                </label>
                <input
                  type="date"
                  value={formData.eventDate}
                  onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                  className="w-full rounded-lg border border-cream-200 bg-white px-3 py-2 text-sm transition-smooth focus:border-gold-500 focus:outline-none"
                />
              </div>

              {/* Guests */}
              <div className="space-y-1.5 sm:col-span-1">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-cream-700 font-mono">
                  Guest Count (Approx)
                </label>
                <input
                  type="number"
                  placeholder="e.g. 50"
                  value={formData.guestCount}
                  onChange={(e) => setFormData({ ...formData, guestCount: e.target.value })}
                  className="w-full rounded-lg border border-cream-200 bg-white px-3 py-2.5 text-sm transition-smooth focus:border-gold-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Event Description */}
            <div className="space-y-1.5">
              <label className="block text-[10px] font-bold uppercase tracking-wider text-cream-700 font-mono">
                Message & Special Requests *
              </label>
              <textarea
                required
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Detail your flavor preferences, dietary constraints, or delivery details..."
                className="w-full rounded-lg border border-cream-200 bg-white px-4 py-2.5 text-sm transition-smooth focus:border-gold-500 focus:outline-none resize-none"
              />
            </div>

            {/* Submission triggers */}
            <div className="flex items-center justify-between pt-2">
              <span className="text-[10px] text-cream-600 font-sans italic">
                * Required input fields
              </span>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center rounded-full bg-cream-950 px-6 py-2.5 text-xs font-semibold tracking-wide text-white shadow-md transition-smooth hover:bg-gold-700 focus:outline-none disabled:opacity-50"
                id="submit-service-booking"
              >
                {submitting ? 'Transmitting...' : 'Send Inquiry'}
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
                  ✓ Your consultation request has been successfully filed. Our dessert concierge will review and contact you shortly!
                </motion.div>
              )}
              {submitStatus === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="rounded-lg bg-red-50 border border-red-200 p-4 text-xs font-semibold text-red-800"
                >
                  ❌ Transmission failed. Please verify your connection or try again later.
                </motion.div>
              )}
            </AnimatePresence>

          </form>

        </div>
      </section>

    </div>
  );
}
