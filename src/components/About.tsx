import React from 'react';
import { Calendar, Compass, ShieldCheck, Award } from 'lucide-react';
import { motion } from 'motion/react';

export default function About() {
  const values = [
    {
      id: 'compass',
      icon: Compass,
      title: 'Artisanal Integrity',
      description: 'We believe in slow baking. No short-cuts, artificial preservatives, or pre-made mixes. Every pie crust is rolled by hand, and every cream batch is whipped fresh.'
    },
    {
      id: 'shield',
      icon: ShieldCheck,
      title: 'Premium Sourcing',
      description: 'From organic Sicilian pistachios and Madagascan bourbon vanilla beans to fresh local dairy, our ingredients are meticulously vetted for clean, luxurious tastes.'
    },
    {
      id: 'award',
      icon: Award,
      title: 'Gastronomy Excellence',
      description: 'Led by master pastry artisans with experience in Parisian patisseries, we blend high-end French techniques with comforting, beloved dessert classics.'
    }
  ];

  return (
    <div className="pb-20 space-y-24">
      
      {/* Editorial Story Intro */}
      <section className="relative overflow-hidden pt-12 sm:pt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Visual Box */}
            <div className="lg:col-span-5 relative">
              <div className="aspect-[4/5] w-full overflow-hidden rounded-2xl border border-cream-200 shadow-2xl relative">
                <img
                  src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=600"
                  alt="Pastry Chef kneading dough"
                  className="h-full w-full object-cover"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual Accent */}
                <div className="absolute top-4 left-4 bg-white/95 border border-gold-300 rounded-lg px-4 py-2 shadow-md">
                  <span className="block font-serif text-xs font-bold text-gold-800">Est. 2024</span>
                  <span className="font-mono text-[9px] text-cream-600 uppercase tracking-wider">New York City</span>
                </div>
              </div>
              
              {/* Decorative behind elements */}
              <div className="absolute -bottom-6 -right-6 -z-10 h-32 w-32 rounded-full bg-gold-100 opacity-60 blur-xl"></div>
            </div>

            {/* Narrative Box */}
            <div className="lg:col-span-7 space-y-6">
              <span className="font-mono text-xs uppercase tracking-widest text-gold-600 font-bold">The Heritage</span>
              <h1 className="font-serif text-3xl font-extrabold tracking-tight text-cream-950 sm:text-4xl lg:text-5xl">
                Baking Sweet Chronicles <br />
                Since Day One.
              </h1>
              
              <div className="space-y-4 text-sm text-cream-800 font-sans leading-relaxed">
                <p>
                  Uka Desserts was born out of a simple, uncompromising desire: to return to the core foundations of gourmet pastry baking. In an era of mass industrialization and fast-food desserts, we set out to build an intimate sanctuary where baking remains an elite culinary craft.
                </p>
                <p>
                  Named after our founding chef's grandmother, Uka, whose kitchen was always filled with the intoxicating aroma of slow-baked apple pies and fresh cream, we carry her spirit forward. Every item on our menu is a celebration of nostalgic flavors elevated through modern refinement.
                </p>
                <p>
                  Whether it is our signature Pineapple Cherry Cream Pie, built layer by layer with fresh organic pineapple reductions and whipped graham bases, or our delicate Sicilian Pistachio Macarons, we guarantee a tasting experience that is both comforting and deeply luxurious.
                </p>
              </div>

              {/* Founder quote */}
              <div className="border-l-4 border-gold-600 pl-4 py-1 italic text-sm text-cream-900 bg-gold-50/50 rounded-r-lg">
                "We don't just bake to satisfy a craving; we bake to forge beautiful, unforgettable moments around the dinner table. When you taste an Uka Dessert, you are tasting love, technique, and time."
                <span className="block mt-2 font-serif font-bold text-xs text-gold-800 not-italic">— Chef Eliana Uka, Founder & Master Patissier</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. CORE VALUES SECTION */}
      <section className="bg-white py-16 border-y border-cream-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto space-y-3 mb-12">
            <span className="font-mono text-xs uppercase tracking-widest text-gold-600 font-semibold">Our Principles</span>
            <h2 className="font-serif text-3xl font-bold tracking-tight text-cream-950">
              The Bakers' Commandments
            </h2>
            <p className="text-xs text-cream-800 font-sans">
              We govern our kitchen with strict commitments to gourmet execution and ingredient transparency.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.id}
                  className="bg-cream-50/50 border border-cream-200 p-6 rounded-xl hover:bg-cream-50 transition-smooth hover:border-gold-300"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gold-100 text-gold-700 mb-4">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-serif text-base font-bold text-cream-950 tracking-wide mb-2">
                    {val.title}
                  </h3>
                  <p className="text-xs text-cream-700 leading-relaxed font-sans">
                    {val.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. THE METICULOUS PROCESS TIMELINE */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto space-y-3 mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-gold-600 font-semibold">Daily Ritual</span>
          <h2 className="font-serif text-3xl font-bold tracking-tight text-cream-950">
            A Day in the Patisserie
          </h2>
          <p className="text-xs text-cream-800 font-sans">
            How we craft daily perfection before our doors slide open.
          </p>
        </div>

        {/* Timeline representation */}
        <div className="relative border-l border-cream-200 max-w-2xl mx-auto pl-6 sm:pl-8 space-y-10">
          
          {/* Milestone 1 */}
          <div className="relative">
            <div className="absolute -left-[31px] sm:-left-[39px] top-1 flex h-4 w-4 items-center justify-center rounded-full bg-gold-600 text-white ring-8 ring-cream-50">
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
            </div>
            <div className="space-y-1">
              <span className="font-mono text-[10px] font-bold text-gold-700 bg-gold-50 px-2 py-0.5 rounded border border-gold-200">
                4:00 AM • Dough and Proofing
              </span>
              <h3 className="font-serif text-sm font-bold text-cream-950">The Early Rise</h3>
              <p className="text-xs text-cream-700 leading-relaxed font-sans">
                Our bakers roll in. Butter-laminated croissants are shaped, tart pastries are pressed into sweet pans, and graham bases are toasted to a warm golden brown.
              </p>
            </div>
          </div>

          {/* Milestone 2 */}
          <div className="relative">
            <div className="absolute -left-[31px] sm:-left-[39px] top-1 flex h-4 w-4 items-center justify-center rounded-full bg-gold-600 text-white ring-8 ring-cream-50">
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
            </div>
            <div className="space-y-1">
              <span className="font-mono text-[10px] font-bold text-gold-700 bg-gold-50 px-2 py-0.5 rounded border border-gold-200">
                7:00 AM • Whipping and Curds
              </span>
              <h3 className="font-serif text-sm font-bold text-cream-950">The Custards & Creams</h3>
              <p className="text-xs text-cream-700 leading-relaxed font-sans">
                Lemon curd is simmered over copper pans, egg whites are whipped for meringues, and our signature pineapple compote infusion is layered into high-peaks cream.
              </p>
            </div>
          </div>

          {/* Milestone 3 */}
          <div className="relative">
            <div className="absolute -left-[31px] sm:-left-[39px] top-1 flex h-4 w-4 items-center justify-center rounded-full bg-gold-600 text-white ring-8 ring-cream-50">
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
            </div>
            <div className="space-y-1">
              <span className="font-mono text-[10px] font-bold text-gold-700 bg-gold-50 px-2 py-0.5 rounded border border-gold-200">
                10:00 AM • Front Doors Open
              </span>
              <h3 className="font-serif text-sm font-bold text-cream-950">The First Slice</h3>
              <p className="text-xs text-cream-700 leading-relaxed font-sans">
                Our display cases are fully stocked, and custom cakes are loaded into refrigerated delivery pods. The smell of freshly brewed espresso fills the air.
              </p>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
