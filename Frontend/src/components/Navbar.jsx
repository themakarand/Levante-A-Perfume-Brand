import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { ShoppingBag, User, Search, Menu, X, Heart } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { logout } from '../store/slices/authSlice';
import wholeLogo from '../assets/wholeLogo.png';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dispatch = useDispatch();
  const { userInfo } = useSelector((state) => state.auth);
  const { cartItems } = useSelector((state) => state.cart);
  const { wishlistItems } = useSelector((state) => state.wishlist);
  const [keyword, setKeyword] = useState('');
  const navigate = useNavigate();

  const searchHandler = (e) => {
    e.preventDefault();
    if (keyword.trim()) {
      navigate(`/search/${keyword}`);
    } else {
      navigate('/');
    }
  };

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

        {/* Search Bar */}
        <form onSubmit={searchHandler} style={{ flex: 1, maxWidth: '400px', margin: '0 2rem', position: 'relative' }}>
          <input 
            type="text" 
            placeholder="SEARCH FRAGRANCES..." 
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            style={{ 
              width: '100%', 
              background: 'rgba(255,255,255,0.05)', 
              border: '1px solid var(--border-color)', 
              padding: '0.6rem 1rem 0.6rem 2.5rem',
              color: 'white',
              fontSize: '0.8rem',
              letterSpacing: '1px',
              outline: 'none'
            }} 
          />
          <Search size={16} color="var(--text-secondary)" style={{ position: 'absolute', left: '0.8rem', top: '50%', transform: 'translateY(-50%)' }} />
        </form>

        {/* Icons */}
        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
          <Link to="/wishlist" style={{ position: 'relative' }}>
            <Heart size={20} color="var(--text-main)" />
            {wishlistItems.length > 0 && (
              <span style={{ 
                position: 'absolute', top: -10, right: -10, 
                backgroundColor: 'var(--accent-gold)', color: '#0D0D0D', 
                borderRadius: '50%', padding: '2px 6px', fontSize: '10px', fontWeight: 'bold' 
              }}>
                {wishlistItems.length}
              </span>
            )}
          </Link>
          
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
            <Link to="/profile">
              {userInfo.avatar ? (
                <img 
                  src={userInfo.avatar} 
                  alt={userInfo.name} 
                  style={{ width: '28px', height: '28px', borderRadius: '50%', objectFit: 'cover', border: '1px solid var(--accent-gold)' }} 
                />
              ) : (
                <User size={20} color="var(--accent-gold)" />
              )}
            </Link>
          ) : (
            <Link to="/login"><User size={20} color="var(--text-main)" /></Link>
          )}
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            style={{ 
              position: 'fixed', top: 0, right: 0, width: '80%', height: '100vh', 
              background: '#0D0D0D', zIndex: 2000, padding: '2rem',
              boxShadow: '-10px 0 30px rgba(0,0,0,0.5)',
              display: 'flex', flexDirection: 'column', gap: '2rem'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <X color="var(--accent-gold)" onClick={() => setIsOpen(false)} style={{ cursor: 'pointer' }} />
            </div>

            <form onSubmit={searchHandler} style={{ position: 'relative' }}>
              <input 
                type="text" 
                placeholder="SEARCH..." 
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                style={{ 
                  width: '100%', background: 'rgba(255,255,255,0.05)', 
                  border: '1px solid var(--border-color)', padding: '1rem 1rem 1rem 3rem',
                  color: 'white', fontSize: '0.9rem', outline: 'none'
                }} 
              />
              <Search size={18} color="var(--text-secondary)" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
            </form>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', marginTop: '2rem' }}>
              <Link to="/collections" onClick={() => setIsOpen(false)} style={{ fontSize: '1.2rem', letterSpacing: '2px' }}>COLLECTIONS</Link>
              <Link to="/new-arrivals" onClick={() => setIsOpen(false)} style={{ fontSize: '1.2rem', letterSpacing: '2px' }}>NEW ARRIVALS</Link>
              <Link to="/our-story" onClick={() => setIsOpen(false)} style={{ fontSize: '1.2rem', letterSpacing: '2px' }}>OUR STORY</Link>
              <Link to="/wishlist" onClick={() => setIsOpen(false)} style={{ fontSize: '1.2rem', letterSpacing: '2px' }}>WISHLIST</Link>
              <Link to="/profile" onClick={() => setIsOpen(false)} style={{ fontSize: '1.2rem', letterSpacing: '2px', color: 'var(--accent-gold)' }}>MY ACCOUNT</Link>
              {userInfo && (
                <button onClick={() => { logoutHandler(); setIsOpen(false); }} style={{ textAlign: 'left', fontSize: '1.2rem', color: '#ff4d4d', letterSpacing: '2px' }}>LOGOUT</button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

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
        @media (max-width: 1024px) {
          .nav-links, form { display: none !important; }
          .mobile-toggle { display: block !important; }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
