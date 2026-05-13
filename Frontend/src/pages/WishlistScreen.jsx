import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';
import ProductCard from '../components/ProductCard';
import { removeFromWishlist } from '../store/slices/wishlistSlice';

const WishlistScreen = () => {
  const dispatch = useDispatch();
  const { wishlistItems } = useSelector((state) => state.wishlist);

  return (
    <div className="wishlist-screen" style={{ padding: '4rem 2rem', maxWidth: '1400px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '3rem', marginBottom: '3rem', textAlign: 'center', letterSpacing: '5px' }}>YOUR WISHLIST</h1>

      {wishlistItems.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '5rem 0' }}>
          <Heart size={64} color="var(--accent-gold)" style={{ marginBottom: '2rem', opacity: 0.3 }} />
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', marginBottom: '2rem' }}>Your wishlist is empty.</p>
          <Link to="/" className="btn-gold">DISCOVER FRAGRANCES</Link>
        </div>
      ) : (
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', 
          gap: '3rem' 
        }}>
          {wishlistItems.map((product) => (
            <div key={product._id} style={{ position: 'relative' }}>
              <ProductCard product={product} />
              <button 
                onClick={() => dispatch(removeFromWishlist(product._id))}
                style={{ 
                  position: 'absolute', 
                  top: '1rem', 
                  right: '1rem', 
                  backgroundColor: 'rgba(0,0,0,0.5)', 
                  padding: '0.5rem', 
                  borderRadius: '50%',
                  color: 'white',
                  zIndex: 10
                }}
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default WishlistScreen;
