import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import logo from '../assets/logo.png';
import wholeLogo from '../assets/wholeLogo.png';

const Instagram = ({ size }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
);

const Facebook = ({ size }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
);

const Twitter = ({ size }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
);

const Footer = () => {
  return (
    <footer style={{ 
      backgroundColor: '#050505', 
      color: 'var(--text-main)', 
      padding: '5rem 2rem 2rem',
      borderTop: '1px solid var(--border-color)',
      marginTop: '5rem'
    }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '4rem' }}>
        
        {/* Brand Section */}
        <div>
          <img src={wholeLogo} alt="LEVANTE" style={{ height: '40px', marginBottom: '1.5rem' }} />
          <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8', marginBottom: '2rem' }}>
            Elevating the art of scent. We create artisanal fragrances for those who appreciate 
            the finer details of luxury and elegance.
          </p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <div className="social-icon"><Instagram size={20} /></div>
            <div className="social-icon"><Facebook size={20} /></div>
            <div className="social-icon"><Twitter size={20} /></div>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 style={{ marginBottom: '1.5rem', letterSpacing: '2px' }}>COLLECTIONS</h4>
          <ul style={{ listStyle: 'none' }}>
            <li style={{ marginBottom: '1rem' }}><Link to="/" className="footer-link">Men's Fragrances</Link></li>
            <li style={{ marginBottom: '1rem' }}><Link to="/" className="footer-link">Women's Fragrances</Link></li>
            <li style={{ marginBottom: '1rem' }}><Link to="/" className="footer-link">Limited Edition</Link></li>
            <li style={{ marginBottom: '1rem' }}><Link to="/" className="footer-link">Gift Sets</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 style={{ marginBottom: '1.5rem', letterSpacing: '2px' }}>CONTACT</h4>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.2rem' }}>
            <Mail size={18} color="var(--accent-gold)" />
            <span style={{ color: 'var(--text-secondary)' }}>concierge@levante.com</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.2rem' }}>
            <Phone size={18} color="var(--accent-gold)" />
            <span style={{ color: 'var(--text-secondary)' }}>+1 (800) LEVANTE</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <MapPin size={18} color="var(--accent-gold)" />
            <span style={{ color: 'var(--text-secondary)' }}>Fifth Avenue, New York, NY</span>
          </div>
        </div>

        {/* Newsletter */}
        <div>
          <h4 style={{ marginBottom: '1.5rem', letterSpacing: '2px' }}>NEWSLETTER</h4>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
            Join our elite circle to receive early access to new releases.
          </p>
          <div style={{ display: 'flex', borderBottom: '1px solid var(--accent-gold)', paddingBottom: '0.5rem' }}>
            <input 
              type="email" 
              placeholder="Your Email" 
              style={{ background: 'none', border: 'none', color: 'white', flex: 1, outline: 'none' }}
            />
            <button style={{ color: 'var(--accent-gold)', fontWeight: 'bold' }}>JOIN</button>
          </div>
        </div>
      </div>

      <div style={{ 
        maxWidth: '1400px', 
        margin: '4rem auto 0', 
        paddingTop: '2rem', 
        borderTop: '1px solid rgba(255,255,255,0.05)',
        textAlign: 'center',
        color: 'var(--text-secondary)',
        fontSize: '0.8rem'
      }}>
        <div style={{ marginBottom: '1rem' }}>
          <img src={logo} alt="L" style={{ height: '30px', opacity: 0.5 }} />
        </div>
        <p>&copy; 2026 LEVANTE LUXURY PERFUMES. ALL RIGHTS RESERVED.</p>
      </div>

      <style jsx>{`
        .footer-link { color: var(--text-secondary); transition: var(--transition-smooth); }
        .footer-link:hover { color: var(--accent-gold); padding-left: 5px; }
        .social-icon { cursor: pointer; transition: var(--transition-smooth); color: var(--text-secondary); }
        .social-icon:hover { color: var(--accent-gold); transform: translateY(-3px); }
      `}</style>
    </footer>
  );
};

export default Footer;
