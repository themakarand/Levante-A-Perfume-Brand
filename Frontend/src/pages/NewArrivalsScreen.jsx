import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { productListRequest, productListSuccess, productListFail } from '../store/slices/productSlice';
import ProductCard from '../components/ProductCard';
import { motion } from 'framer-motion';

const NewArrivalsScreen = () => {
  const dispatch = useDispatch();
  const { products, loading, error } = useSelector((state) => state.products);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        dispatch(productListRequest());
        const { data } = await axios.get('/api/products');
        // In a real app, you might have a specific endpoint for new arrivals
        // Here we'll just sort by createdAt or take the latest few
        const sortedProducts = [...data].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        dispatch(productListSuccess(sortedProducts));
      } catch (err) {
        dispatch(productListFail(err.response?.data?.message || err.message));
      }
    };
    fetchProducts();
  }, [dispatch]);

  return (
    <div className="new-arrivals-screen">
      {/* Hero Section */}
      <section style={{ 
        height: '60vh', 
        backgroundColor: '#050505', 
        display: 'flex', 
        flexDirection: 'column',
        alignItems: 'center', 
        justifyContent: 'center',
        textAlign: 'center',
        padding: '0 2rem',
        borderBottom: '1px solid var(--border-color)'
      }}>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{ color: 'var(--accent-gold)', letterSpacing: '4px', marginBottom: '1rem' }}
        >
          LATEST ADDITIONS
        </motion.p>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ fontSize: '4.5rem', fontWeight: '300' }}
        >
          NEW ARRIVALS
        </motion.h1>
      </section>

      {/* Product Grid */}
      <section style={{ padding: '6rem 2rem', maxWidth: '1400px', margin: '0 auto' }}>
        {loading ? (
          <div style={{ textAlign: 'center' }}>Unveiling new scents...</div>
        ) : error ? (
          <div style={{ color: 'red', textAlign: 'center' }}>{error}</div>
        ) : (
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', 
            gap: '3rem' 
          }}>
            {products.slice(0, 8).map((product, index) => (
              <motion.div
                key={product._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default NewArrivalsScreen;
