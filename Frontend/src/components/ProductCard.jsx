import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';

const ProductCard = ({ product }) => {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      transition={{ duration: 0.3 }}
      style={{ 
        backgroundColor: 'var(--card-bg)', 
        borderRadius: '0', 
        overflow: 'hidden',
        border: '1px solid var(--border-color)',
        position: 'relative'
      }}
    >
      <Link to={`/product/${product._id}`}>
        <div style={{ height: '350px', overflow: 'hidden' }}>
          <img 
            src={product.image} 
            alt={product.name} 
            style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }} 
            onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
          />
        </div>
      </Link>

      <div style={{ padding: '1.5rem', textAlign: 'center' }}>
        <p style={{ color: 'var(--accent-gold)', fontSize: '0.7rem', letterSpacing: '2px', marginBottom: '0.5rem' }}>
          {product.category.toUpperCase()}
        </p>
        <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', fontWeight: 'normal' }}>
          {product.name}
        </h3>
        <p style={{ fontSize: '1.1rem', color: 'var(--accent-gold)', fontWeight: 'bold' }}>
          ${product.price}
        </p>
        
        <motion.button
          whileTap={{ scale: 0.95 }}
          className="btn-outline"
          style={{ width: '100%', marginTop: '1.5rem', padding: '10px' }}
        >
          VIEW DETAILS
        </motion.button>
      </div>
    </motion.div>
  );
};

export default ProductCard;
