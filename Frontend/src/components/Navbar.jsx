import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { ShoppingBag, User, Sun, Moon, Search, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { logout } from '../store/slices/authSlice';
import wholeLogo from '../assets/wholeLogo.png';

const Navbar = ({ toggleTheme, theme }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dispatch = useDispatch();
  const { userInfo } = useSelector((state) => state.auth);
  const { cartItems } = useSelector((state) => state.cart);

  const cartItemsCount = cartItems.reduce((acc, item) => acc + item.qty, 0);

  const logoutHandler = () => {
    dispatch(logout());
  };

  return (
    <nav className="glass" style={{ position: 'sticky', top: 0, zIndex: 1000, padding: '0.8rem 0' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        
        {/* Mobile Menu Toggle */}
        <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)} style={{ display: 'none' }}>
          {isOpen ? <X color="var(--accent-gold)" /> : <Menu color="var(--accent-gold)" />}
        </button>

        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center' }}>
          <img src={wholeLogo} alt="LEVANTE" style={{ height: '55px', objectFit: 'contain' }} />
        </Link>

        {/* Desktop Links */}
        <div className="nav-links" style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
          <Link to="/collections" className="nav-link-item">COLLECTIONS</Link>
          <Link to="/new-arrivals" className="nav-link-item">NEW ARRIVALS</Link>
          <Link to="/our-story" className="nav-link-item">OUR STORY</Link>
        </div>

        {/* Icons */}
        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
          <button onClick={toggleTheme}>
            {theme === 'dark' ? <Sun size={20} color="var(--accent-gold)" /> : <Moon size={20} color="var(--accent-gold)" />}
          </button>
          
          <Link to="/cart" style={{ position: 'relative' }}>
            <ShoppingBag size={20} color="var(--text-main)" />
            {cartItemsCount > 0 && (
              <span style={{ 
                position: 'absolute', top: -10, right: -10, 
                backgroundColor: 'var(--accent-gold)', color: '#0D0D0D', 
                borderRadius: '50%', padding: '2px 6px', fontSize: '10px', fontWeight: 'bold' 
              }}>
                {cartItemsCount}
              </span>
            )}
          </Link>

          {userInfo ? (
            <div style={{ position: 'relative', cursor: 'pointer' }} className="user-dropdown-container">
              <User size={20} color="var(--text-main)" />
              {/* Dropdown would go here */}
              <button onClick={logoutHandler} style={{ fontSize: '0.7rem', marginLeft: '5px', color: 'var(--text-secondary)' }}>LOGOUT</button>
            </div>
          ) : (
            <Link to="/login"><User size={20} color="var(--text-main)" /></Link>
          )}
        </div>
      </div>

      <style jsx>{`
        .nav-link-item {
          font-size: 0.8rem;
          letter-spacing: 2px;
          color: var(--text-secondary);
          font-weight: 500;
        }
        .nav-link-item:hover {
          color: var(--accent-gold);
        }
        @media (max-width: 768px) {
          .nav-links { display: none !important; }
          .mobile-toggle { display: block !important; }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
