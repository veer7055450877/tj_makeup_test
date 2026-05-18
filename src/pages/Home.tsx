import React from 'react';
import { Hero } from '../components/home/Hero';
import { Lookbook } from '../components/home/Lookbook';
import { BeforeAfter } from '../components/home/BeforeAfter';
import { BookingCTA } from '../components/home/BookingCTA';
import { motion } from 'framer-motion';
import { Quote, Calendar, ArrowRight, ChevronDown, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MagneticButton } from '../components/ui/MagneticButton';

export const Home = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="overflow-x-hidden"
    >
      <Hero />

      {/* Editorial Philosophy Section */}
      <section className="py-24 md:py-48 px-6 md:px-12 bg-luxury-nude relative">
        {/* Decorative Silk Overlay */}
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none overflow-hidden">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
            className="absolute -top-1/2 -left-1/2 w-full h-full border-[1px] border-luxury-bronze rounded-full"
          />
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-40 items-center">
          <div className="relative order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5 }}
              className="aspect-[3/4] overflow-hidden rounded-sm shadow-[0_50px_100px_-20px_rgba(110,98,70,0.3)]"
            >
              <img
                src="https://images.unsplash.com/photo-1709477542170-f11ee7d471a0?auto=format&fit=crop&q=80&w=1000"
                alt="Artist at work"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
              />
            </motion.div>
            <motion.div
              initial={{ x: 100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 1.2, delay: 0.5 }}
              className="absolute -bottom-12 -right-6 md:-right-20 w-80 md:w-80 h-100 md:h-80 border border-luxury-bronze/10 p-3 bg-luxury-beige hidden sm:block shadow-2xl"
            >
              <img
                src="https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&q=80&w=500"
                className="w-full h-full object-cover"
                alt="Macro beauty detail"
              />
              <div className="absolute top-6 right-6 text-luxury-bronze/20">
                <Sparkles size={40} />
              </div>
            </motion.div>
          </div>

          <div className="space-y-12 order-1 lg:order-2">
            <div className="space-y-4">
              <span className="text-[10px] uppercase tracking-[0.6em] text-luxury-gold font-bold block">
                The Artistry Philosophy
              </span>
              <h2 className="font-serif text-6xl md:text-8xl text-luxury-bronze leading-[0.9] tracking-tighter">
                Elegance <br />
                <span className="italic font-normal">Redefined</span>
              </h2>
            </div>
            <p className="text-luxury-bronze/70 text-xl md:text-2xl font-light leading-relaxed max-w-xl">
              At Artistry by TJ, we believe makeup is an intimate dialogue
              between light and shadow. Our editorial approach ensures a
              timeless, sophisticated look that feels as luxury as it looks.
            </p>
            <div className="pt-8">
              <MagneticButton className="group">
                <Link
                  to="/about"
                  className="flex items-center text-[10px] uppercase tracking-[0.4em] text-luxury-bronze border border-luxury-bronze/20 px-12 py-5 hover:bg-luxury-bronze hover:text-luxury-nude transition-all duration-500"
                >
                  Explore The Studio{" "}
                  <ArrowRight
                    className="ml-3 group-hover:translate-x-2 transition-transform"
                    size={14}
                  />
                </Link>
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>

      <Lookbook />

      {/* Testimonials Section */}
      <section className="py-48 bg-luxury-beige px-6 md:px-12 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-32">
            <span className="text-[10px] uppercase tracking-[0.6em] text-luxury-gold font-bold mb-6 block">
              Client Chronicles
            </span>
            <h2 className="font-serif text-6xl md:text-8xl text-luxury-bronze italic">
              The Glow Effect
            </h2>
          </div>

          <div className="flex gap-12 overflow-x-auto py-4 hide-scrollbar">
            {[
              {
                name: "Alexandra S.",
                role: "Bride",
                text: "TJ made me feel like the most beautiful version of myself. The makeup lasted all night and looked flawless in every photo.",
              },
              {
                name: "Julian M.",
                role: "Fashion Editor",
                text: "A true visionary. TJ understands the camera and light better than any artist I have worked with in New York.",
              },
              {
                name: "Elena R.",
                role: "Celebrity Client",
                text: "The luxury experience TJ provides is unmatched. Her studio is a sanctuary of beauty and calm.",
              },
            ].map((review, i) => (
              <motion.div
                key={review.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2, duration: 0.8 }}
                className="bg-white/40 backdrop-blur-xl py-8 px-6 rounded-xs border border-luxury-bronze/5 relative group hover:bg-white transition-all duration-700 shadow-sm min-w-[300px] hover:shadow-2xl"
              >
                <Quote
                  className="text-luxury-gold/10 absolute top-12 right-12 group-hover:text-luxury-gold/30 transition-colors duration-700"
                  size={64}
                />
                <p className="text-luxury-bronze/70 font-light leading-relaxed mb-16 italic text-xl">
                  "{review.text}"
                </p>
                <div className="space-y-1">
                  <h4 className="font-serif text-3xl text-luxury-bronze">
                    {review.name}
                  </h4>
                  <span className="text-[10px] uppercase tracking-[0.3em] text-luxury-gold font-bold">
                    {review.role}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <BeforeAfter />

      {/* Events & Academy Section */}
      <section className="py-48 px-6 md:px-12 bg-luxury-charcoal text-luxury-nude relative overflow-hidden">
        {/* Animated Background Text */}
        <motion.div
          animate={{ x: [0, -1000, 0] }}
          transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 -translate-y-1/2 left-0 font-serif text-[30vw] text-white/5 whitespace-nowrap pointer-events-none select-none"
        >
          MASTERCLASS MASTERCLASS MASTERCLASS
        </motion.div>

        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-center gap-24 relative z-10">
          <div className="max-w-2xl">
            <span className="text-[10px] uppercase tracking-[0.6em] text-luxury-gold font-bold mb-6 block">
              The Academy
            </span>
            <h2 className="font-serif text-6xl md:text-9xl mb-12 leading-none">
              Master the <br />
              <span className="italic text-luxury-gold">Art</span>
            </h2>
            <p className="text-luxury-nude/50 text-xl font-light leading-relaxed mb-16">
              Join TJ for exclusive masterclasses. From personal grooming to
              professional editorial techniques, learn the secrets of the
              industry.
            </p>

            <div className="space-y-8">
              {[
                {
                  date: "Nov 15",
                  title: "Paris Fashion Week Masterclass",
                  location: "Paris, FR",
                },
                {
                  date: "Dec 02",
                  title: "The Bridal Glow Workshop",
                  location: "New York, NY",
                },
              ].map((event, i) => (
                <motion.div
                  key={event.title}
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.2 }}
                  className="flex items-center justify-between p-8 border border-white/5 hover:border-luxury-gold/50 transition-all group cursor-pointer bg-white/5 backdrop-blur-sm"
                >
                  <div className="flex items-center space-x-12">
                    <div className="text-center">
                      <span className="block text-3xl font-serif text-luxury-gold">
                        {event.date.split(" ")[1]}
                      </span>
                      <span className="block text-[10px] uppercase tracking-[0.3em] opacity-40">
                        {event.date.split(" ")[0]}
                      </span>
                    </div>
                    <div>
                      <h4 className="text-xl uppercase tracking-[0.2em] group-hover:text-luxury-gold transition-colors font-medium">
                        {event.title}
                      </h4>
                      <span className="text-[10px] uppercase tracking-[0.3em] opacity-40 mt-1 block">
                        {event.location}
                      </span>
                    </div>
                  </div>
                  <ArrowRight
                    className="opacity-0 group-hover:opacity-100 transition-all -translate-x-4 group-hover:translate-x-0 text-luxury-gold"
                    size={24}
                  />
                </motion.div>
              ))}
            </div>
          </div>
          <div className="w-full lg:w-2/5 aspect-[3/4] relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5 }}
              className="w-full h-full overflow-hidden rounded-sm shadow-2xl"
            >
              <img
                src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=800"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                alt="Masterclass session"
              />
            </motion.div>
            <div className="absolute -top-10 -left-10 w-32 h-32 border border-luxury-gold/30 rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* Blog/Journal Preview */}
      <section className="py-48 bg-luxury-cream px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-32 gap-8">
            <div className="space-y-4">
              <span className="text-[10px] uppercase tracking-[0.6em] text-luxury-bronze/40 font-bold block">
                Beauty Journal
              </span>
              <h2 className="font-serif text-6xl md:text-8xl text-luxury-bronze">
                The Edit
              </h2>
            </div>
            <MagneticButton>
              <Link
                to="/blog"
                className="text-[10px] uppercase tracking-[0.4em] text-luxury-bronze border-b border-luxury-bronze/20 pb-4 hover:text-luxury-gold hover:border-luxury-gold transition-all"
              >
                View All Articles
              </Link>
            </MagneticButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {[
              {
                title: "The 2025 Bridal Glow Guide",
                category: "Bridal",
                img: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&q=80&w=800",
              },
              {
                title: "Essential Luxury Skincare",
                category: "Tips",
                img: "https://images.unsplash.com/photo-1613966802194-d46a163af70d?auto=format&fit=crop&q=80&w=800",
              },
              {
                title: "Behind the Scenes: Vogue Shoot",
                category: "Editorial",
                img: "https://images.unsplash.com/photo-1526045612212-70caf35c14df?auto=format&fit=crop&q=80&w=800",
              },
            ].map((post, i) => (
              <motion.article
                key={post.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2 }}
                className="group cursor-pointer"
              >
                <div className="aspect-[16/10] overflow-hidden mb-8 rounded-sm shadow-lg">
                  <img
                    src={post.img}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    alt={post.title}
                  />
                </div>
                <span className="text-[10px] uppercase tracking-[0.4em] text-luxury-gold font-bold mb-4 block">
                  {post.category}
                </span>
                <h3 className="font-serif text-3xl text-luxury-bronze group-hover:italic group-hover:pl-4 transition-all duration-500">
                  {post.title}
                </h3>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-48 bg-luxury-nude px-6 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-32">
            <span className="text-[10px] uppercase tracking-[0.6em] text-luxury-bronze/40 font-bold mb-6 block">
              Common Inquiries
            </span>
            <h2 className="font-serif text-6xl md:text-7xl text-luxury-bronze">
              Questions
            </h2>
          </div>

          <div className="space-y-12">
            {[
              {
                q: "How far in advance should I book?",
                a: "For bridal services, we recommend booking 6-12 months in advance to ensure availability, especially for peak wedding seasons.",
              },
              {
                q: "Do you travel for destination weddings?",
                a: "Yes, TJ is available for international travel. We have handled weddings in Italy, France, and beyond. Travel fees and accommodations apply.",
              },
              {
                q: "What products do you use?",
                a: "We use exclusively premium luxury brands including Chanel, Dior, Tom Ford, and Armani Beauty to ensure a high-definition, long-lasting finish.",
              },
            ].map((faq, i) => (
              <motion.div
                key={faq.q}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="border-b border-luxury-bronze/10 pb-12 group"
              >
                <h3 className="font-serif text-3xl text-luxury-bronze mb-6 flex justify-between items-center cursor-pointer group-hover:text-luxury-gold transition-colors">
                  {faq.q}{" "}
                  <ChevronDown
                    size={24}
                    className="opacity-20 group-hover:opacity-100 transition-all group-hover:rotate-180"
                  />
                </h3>
                <p className="text-luxury-bronze/60 font-light leading-relaxed text-xl max-w-3xl">
                  {faq.a}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <BookingCTA />
    </motion.div>
  );
};
