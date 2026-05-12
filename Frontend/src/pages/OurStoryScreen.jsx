import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import logo from '../assets/logo.png';

const OurStoryScreen = () => {
  const testimonials = [
    {
      id: 1,
      name: "Isabella V.",
      role: "Fragrance Enthusiast",
      text: "Levante isn't just a perfume; it's an identity. Aurum Noir has become my signature scent, drawing compliments wherever I go.",
      rating: 5
    },
    {
      id: 2,
      name: "Julian M.",
      role: "Collector",
      text: "The craftsmanship in every bottle is evident. From the packaging to the complex notes that evolve over hours, it's true luxury.",
      rating: 5
    },
    {
      id: 3,
      name: "Sophia L.",
      role: "Lifestyle Blogger",
      text: "I've tried hundreds of scents, but Levante captures a certain 'je ne sais quoi' that others simply lack. Simply exquisite.",
      rating: 5
    }
  ];

  return (
    <div className="our-story-screen">
      {/* Narrative Section */}
      <section style={{ padding: '8rem 2rem', maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
        <motion.img 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          src={logo} 
          alt="Levante Logo" 
          style={{ height: '80px', marginBottom: '3rem', opacity: 0.8 }} 
        />
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          style={{ fontSize: '3.5rem', marginBottom: '2.5rem', letterSpacing: '2px' }}
        >
          OUR STORY
        </motion.h1>
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', lineHeight: '2', textAlign: 'justify' }}
        >
          <p style={{ marginBottom: '2rem' }}>
            Founded in 2026, Levante was born from a singular vision: to redefine the landscape of modern perfumery through the lens of ancient artisanal traditions. Our name, inspired by the rising sun of the East, represents a new dawn in luxury scent creation.
          </p>
          <p style={{ marginBottom: '2rem' }}>
            We believe that a fragrance is more than just a scent—it is a silent language, a carrier of memories, and a reflection of one's deepest essence. Every bottle of Levante is hand-poured, featuring rare botanicals and ethically sourced ingredients from around the globe.
          </p>
          <p>
            Our master perfumers spend years perfecting each blend, ensuring that the complexity of the notes evolves beautifully on the skin, creating a unique olfactory journey for every individual who wears them.
          </p>
        </motion.div>
      </section>

      {/* Testimonials Section */}
      <section style={{ padding: '8rem 2rem', backgroundColor: 'var(--card-bg)' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
            <h2 style={{ fontSize: '2.5rem', color: 'var(--accent-gold)', letterSpacing: '3px' }}>VOICES OF ELEGANCE</h2>
            <div style={{ width: '60px', height: '2px', backgroundColor: 'var(--accent-gold)', margin: '1.5rem auto' }}></div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '3rem' }}>
            {testimonials.map((t, index) => (
              <motion.div 
                key={t.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                className="glass"
                style={{ padding: '3rem', position: 'relative' }}
              >
                <Quote size={40} color="var(--accent-gold)" style={{ opacity: 0.2, position: 'absolute', top: '2rem', left: '2rem' }} />
                <p style={{ fontSize: '1.1rem', fontStyle: 'italic', lineHeight: '1.8', marginBottom: '2rem', position: 'relative', zIndex: 1 }}>
                  "{t.text}"
                </p>
                <div>
                  <h4 style={{ color: 'var(--accent-gold)', marginBottom: '0.2rem' }}>{t.name.toUpperCase()}</h4>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', letterSpacing: '1px' }}>{t.role.toUpperCase()}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section style={{ padding: '10rem 2rem', textAlign: 'center', borderTop: '1px solid var(--border-color)' }}>
        <h3 style={{ fontSize: '1.5rem', letterSpacing: '4px', marginBottom: '2rem' }}>AUTHENTICITY & EXCELLENCE</h3>
        <p style={{ maxWidth: '600px', margin: '0 auto', color: 'var(--text-secondary)' }}>
          We invite you to experience the Levante difference. Discover a world where quality is never compromised, and every scent tells a story of unparalleled luxury.
        </p>
      </section>
    </div>
  );
};

export default OurStoryScreen;
