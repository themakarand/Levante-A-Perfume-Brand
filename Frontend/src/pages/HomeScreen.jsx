import { motion } from 'framer-motion';
import { useParams, Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import logo from '../assets/logo.png';

import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { productListRequest, productListSuccess, productListFail } from '../store/slices/productSlice';

const HomeScreen = () => {
  const { keyword } = useParams();
  const dispatch = useDispatch();
  const { products, loading, error } = useSelector((state) => state.products);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        dispatch(productListRequest());
        const { data } = await axios.get(`/api/products${keyword ? `?keyword=${keyword}` : ''}`);
        dispatch(productListSuccess(data));
      } catch (err) {
        dispatch(productListFail(err.response?.data?.message || err.message));
      }
    };
    fetchProducts();
  }, [dispatch, keyword]);

  if (loading) return <div style={{ padding: '10rem', textAlign: 'center' }}>Loading Collection...</div>;
  if (error) return <div style={{ padding: '10rem', textAlign: 'center', color: 'red' }}>{error}</div>;

  return (
    <div className="home-screen">
      {/* Hero Section */}
      <section className="hero" style={{ 
        height: '90vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
          backgroundImage: 'url("/hero.png")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.6
        }}></div>
        
        <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', maxWidth: '800px', padding: '2rem' }}>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            style={{ color: 'var(--accent-gold)', letterSpacing: '4px', fontSize: '0.9rem', marginBottom: '1rem' }}
          >
            ESTABLISHED 2026
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ fontSize: 'clamp(3rem, 10vw, 5rem)', lineHeight: 1.1, marginBottom: '2rem' }}
          >
            ESSENCE OF <br /> <span style={{ color: 'var(--accent-gold)' }}>LUXURY</span>
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Link to="/collections">
              <button className="btn-gold" style={{ marginRight: '1rem' }}>SHOP COLLECTION</button>
            </Link>
            <Link to="/our-story">
              <button className="btn-outline">OUR STORY</button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="container" style={{ padding: '5rem 0' }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', marginBottom: '1.5rem', fontFamily: 'Cinzel, serif', letterSpacing: '4px' }}>
            {keyword ? `RESULTS FOR "${keyword.toUpperCase()}"` : 'THE COLLECTION'}
          </h2>
          <div style={{ width: '60px', height: '1px', backgroundColor: 'var(--accent-gold)', margin: '0 auto' }}></div>
        </div>

        <div className="grid-res grid-res-4">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </section>

      {/* Experience Section */}
      <section style={{ padding: '8rem 1rem', backgroundColor: '#0A0A0A', textAlign: 'center' }}>
         <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div style={{ marginBottom: '2rem' }}>
               <img src={logo} alt="Levante Icon" style={{ height: '60px' }} />
            </div>
            <h3 style={{ fontSize: '2rem', color: 'var(--accent-gold)', marginBottom: '1.5rem' }}>BEYOND THE SCENT</h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8', fontSize: '1.1rem' }}>
              Crafted in the heart of artisanal perfumery, each Levante fragrance is a journey of 
              rare ingredients and timeless elegance. We don't just sell perfume; we bottle the 
              indescribable moments of life.
            </p>
         </div>
      </section>
    </div>
  );
};

export default HomeScreen;
