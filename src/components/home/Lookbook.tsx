import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const galleryItems = [
  {
    id: 1,
    title: "Bridal Elegance",
    category: "Bridal",
    img: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 2,
    title: "Editorial Glow",
    category: "Fashion",
    img: "https://images.unsplash.com/photo-1526045612212-70caf35c14df?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 3,
    title: "Modern Muse",
    category: "Editorial",
    img: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 4,
    title: "Golden Hour",
    category: "Party",
    img: "https://images.unsplash.com/photo-1620464003286-a5b0d79f32c2?auto=format&fit=crop&q=80&w=800",
  },
];

export const Lookbook = () => {
  const navigate = useNavigate();
  return (
    <section id="portfolio" className="py-32 px-6 md:px-12 bg-luxury-cream">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-luxury-bronze/60 mb-4 block">Archive</span>
            <h2 className="font-serif text-5xl md:text-7xl text-luxury-bronze">The Lookbook</h2>
          </div>
          <div className="mt-8 md:mt-0">
            <button className="text-xs uppercase tracking-widest text-luxury-bronze border-b border-luxury-bronze pb-2 hover:text-luxury-gold hover:border-luxury-gold transition-all" onClick={() => navigate('/portfolio')}>
              Explore All Works
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {galleryItems.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative group overflow-hidden cursor-pointer ${
                i % 3 === 0 ? 'md:col-span-7 aspect-[4/5]' : 'md:col-span-5 aspect-[3/4]'
              }`}
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-luxury-bronze/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                <span className="text-[10px] uppercase tracking-[0.4em] text-white mb-2">{item.category}</span>
                <h3 className="font-serif text-3xl text-white">{item.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
