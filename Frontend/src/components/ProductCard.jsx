import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShoppingBag, Heart } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { addToWishlist, removeFromWishlist } from '../store/slices/wishlistSlice';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const { wishlistItems } = useSelector((state) => state.wishlist);
  const isWishlisted = wishlistItems.find((x) => x._id === product._id);

  const toggleWishlist = (e) => {
    e.preventDefault();
    if (isWishlisted) {
      dispatch(removeFromWishlist(product._id));
    } else {
      dispatch(addToWishlist(product));
    }
  };
  return (
    <motion.div
      whileHover={{ y: -15, boxShadow: '0 20px 40px rgba(201, 162, 78, 0.1)' }}
      transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
      style={{ 
        backgroundColor: '#0D0D0D', 
        borderRadius: '0', 
        overflow: 'hidden',
        border: '1px solid var(--border-color)',
        position: 'relative'
      }}
    >
      <button 
        onClick={toggleWishlist}
        style={{ 
          position: 'absolute', 
          top: '1.5rem', 
          right: '1.5rem', 
          zIndex: 10, 
          backgroundColor: 'rgba(0,0,0,0.5)', 
          backdropFilter: 'blur(10px)',
          padding: '0.8rem', 
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'var(--transition-smooth)',
          border: '1px solid rgba(255,255,255,0.1)'
        }}
      >
        <Heart 
          size={16} 
          color={isWishlisted ? 'var(--accent-gold)' : 'white'} 
          fill={isWishlisted ? 'var(--accent-gold)' : 'none'} 
        />
      </button>
      <Link to={`/product/${product._id || product.id}`}>
        <div style={{ height: '400px', overflow: 'hidden', position: 'relative' }}>
          <img 
            src={product.image || (product.images && product.images[0])} 
            alt={product.name} 
            style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)' }} 
            onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.15)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
          />
          <div style={{ 
            position: 'absolute', bottom: 0, left: 0, right: 0, 
            height: '40%', background: 'linear-gradient(to top, rgba(13,13,13,0.8), transparent)',
            pointerEvents: 'none'
          }}></div>
        </div>
      </Link>

      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <p style={{ 
          color: 'var(--accent-gold)', 
          fontSize: '0.65rem', 
          letterSpacing: '4px', 
          marginBottom: '1rem',
          fontWeight: '700'
        }}>
          {product.category.toUpperCase()} — {product.productType?.toUpperCase()}
        </p>
        <h3 style={{ 
          fontSize: '1.4rem', 
          marginBottom: '0.8rem', 
          fontWeight: '400',
          fontFamily: 'Cinzel, serif',
          letterSpacing: '1px'
        }}>
          {product.name}
        </h3>
        <p style={{ 
          fontSize: '1.2rem', 
          color: 'white', 
          fontWeight: '300',
          letterSpacing: '2px'
        }}>
          ${product.price.toFixed(2)}
        </p>
        
        <Link to={`/product/${product._id || product.id}`}>
          <motion.button
            whileTap={{ scale: 0.95 }}
            style={{ 
              width: '100%', 
              marginTop: '2rem', 
              padding: '14px', 
              backgroundColor: 'transparent',
              border: '1px solid var(--accent-gold)',
              color: 'var(--accent-gold)',
              fontSize: '0.75rem',
              letterSpacing: '3px',
              fontWeight: '700',
              cursor: 'pointer',
              transition: 'var(--transition-smooth)'
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = 'var(--accent-gold)';
              e.target.style.color = '#0D0D0D';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = 'transparent';
              e.target.style.color = 'var(--accent-gold)';
            }}
          >
            EXPLORE SCENT
          </motion.button>
        </Link>
      </div>
    </motion.div>
  );
};

export default ProductCard;
