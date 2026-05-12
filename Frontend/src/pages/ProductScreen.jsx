import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, Plus, Minus, Star, Shield, Truck, RefreshCw } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { productDetailsRequest, productDetailsSuccess, productDetailsFail } from '../store/slices/productSlice';
import { addToCart } from '../store/slices/cartSlice';
import axios from 'axios';

const ProductScreen = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [qty, setQty] = useState(1);

  const { product, loading, error } = useSelector((state) => state.products);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        dispatch(productDetailsRequest());
        const { data } = await axios.get(`/api/products/${id}`);
        dispatch(productDetailsSuccess(data));
      } catch (err) {
        dispatch(productDetailsFail(err.response?.data?.message || err.message));
      }
    };
    fetchProduct();
  }, [dispatch, id]);

  const addToBagHandler = () => {
    dispatch(addToCart({
      product: product._id,
      name: product.name,
      image: product.image,
      price: product.price,
      countInStock: product.countInStock,
      qty
    }));
    navigate('/cart');
  };

  if (loading) return <div style={{ padding: '10rem', textAlign: 'center' }}>Loading Essence...</div>;
  if (error) return <div style={{ padding: '10rem', textAlign: 'center', color: 'red' }}>{error}</div>;
  if (!product.name) return null;

  return (
    <div className="product-screen" style={{ padding: '2rem', maxWidth: '1400px', margin: '0 auto' }}>
      <button 
        onClick={() => navigate(-1)} 
        style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', marginBottom: '2rem' }}
      >
        <ChevronLeft size={18} /> BACK TO COLLECTION
      </button>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '4rem' }}>
        
        {/* Image Section */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          style={{ backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-color)', padding: '2rem' }}
        >
          <img src={product.image} alt={product.name} style={{ width: '100%', height: 'auto', objectFit: 'contain' }} />
        </motion.div>

        {/* Details Section */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p style={{ color: 'var(--accent-gold)', letterSpacing: '3px', fontSize: '0.8rem', marginBottom: '1rem' }}>
            {product.category}
          </p>
          <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>{product.name}</h1>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem' }}>
            <Star fill="var(--accent-gold)" color="var(--accent-gold)" size={16} />
            <span style={{ fontWeight: 'bold' }}>{product.rating}</span>
            <span style={{ color: 'var(--text-secondary)' }}>({product.numReviews} Reviews)</span>
          </div>

          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--accent-gold)', marginBottom: '2rem' }}>
            ${product.price}
          </p>

          <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8', fontSize: '1.1rem', marginBottom: '3rem' }}>
            {product.description}
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', marginBottom: '3rem' }}>
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              border: '1px solid var(--border-color)',
              padding: '0.5rem 1rem'
            }}>
              <button onClick={() => setQty(Math.max(1, qty - 1))}><Minus size={16} /></button>
              <span style={{ width: '50px', textAlign: 'center', fontSize: '1.2rem' }}>{qty}</span>
              <button onClick={() => setQty(Math.min(product.countInStock, qty + 1))}><Plus size={16} /></button>
            </div>

            <button className="btn-gold" style={{ flex: 1 }} onClick={addToBagHandler}>ADD TO BAG</button>
          </div>

          {/* Features */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', borderTop: '1px solid var(--border-color)', paddingTop: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <Truck size={20} color="var(--accent-gold)" />
              <span style={{ fontSize: '0.9rem' }}>Express Shipping</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <Shield size={20} color="var(--accent-gold)" />
              <span style={{ fontSize: '0.9rem' }}>Secure Payment</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <RefreshCw size={20} color="var(--accent-gold)" />
              <span style={{ fontSize: '0.9rem' }}>Authenticity Guaranteed</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ProductScreen;
