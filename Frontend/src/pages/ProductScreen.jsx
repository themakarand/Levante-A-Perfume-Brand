import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, Plus, Minus, Star, Shield, Truck, RefreshCw } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { productDetailsRequest, productDetailsSuccess, productDetailsFail, productReviewCreateRequest, productReviewCreateSuccess, productReviewCreateFail, productReviewCreateReset } from '../store/slices/productSlice';
import { addToCart } from '../store/slices/cartSlice';
import axios from 'axios';
import ProductCard from '../components/ProductCard';

const ProductScreen = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [qty, setQty] = useState(1);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [relatedProducts, setRelatedProducts] = useState([]);

  const { product, loading, error, success: successProductReview } = useSelector((state) => state.products);
  const { userInfo } = useSelector((state) => state.auth);

  useEffect(() => {
    if (successProductReview) {
      alert('Review Submitted!');
      setRating(0);
      setComment('');
      dispatch(productReviewCreateReset());
    }
    const fetchProduct = async () => {
      try {
        dispatch(productDetailsRequest());
        const { data } = await axios.get(`/api/products/${id}`);
        dispatch(productDetailsSuccess(data));
        
        // Ensure page starts at the top
        window.scrollTo(0, 0);
        
        // Fetch related products
        const { data: allProducts } = await axios.get(`/api/products?category=${data.category}`);
        setRelatedProducts(allProducts.filter(p => p._id !== data._id).slice(0, 4));
      } catch (err) {
        dispatch(productDetailsFail(err.response?.data?.message || err.message));
      }
    };
    fetchProduct();
  }, [dispatch, id, successProductReview]);

  const addToBagHandler = () => {
    dispatch(addToCart({
      _id: product._id,
      product: product._id,
      name: product.name,
      image: product.image,
      price: product.price,
      countInStock: product.countInStock,
      qty
    }));
    navigate('/cart');
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      dispatch(productReviewCreateRequest());
      const config = {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${userInfo.token}`,
        },
      };
      await axios.post(`/api/products/${id}/reviews`, { rating, comment }, config);
      dispatch(productReviewCreateSuccess());
    } catch (err) {
      dispatch(productReviewCreateFail(err.response?.data?.message || err.message));
    }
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

      {/* Reviews Section */}
      <div style={{ marginTop: '5rem', borderTop: '1px solid var(--border-color)', paddingTop: '5rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '5rem' }}>
          
          {/* List Reviews */}
          <div>
            <h2 style={{ fontSize: '2rem', marginBottom: '3rem', letterSpacing: '2px' }}>REVIEWS</h2>
            {product.reviews.length === 0 && <p style={{ color: 'var(--text-secondary)' }}>No reviews yet. Be the first to share your experience.</p>}
            {product.reviews.map((review) => (
              <div key={review._id} style={{ marginBottom: '2.5rem', paddingBottom: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <strong style={{ fontSize: '1.1rem' }}>{review.name.toUpperCase()}</strong>
                  <div style={{ display: 'flex', gap: '2px' }}>
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={12} fill={i < review.rating ? 'var(--accent-gold)' : 'none'} color={i < review.rating ? 'var(--accent-gold)' : 'var(--text-secondary)'} />
                    ))}
                  </div>
                </div>
                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>{review.comment}</p>
                <p style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.2)', marginTop: '1rem' }}>{review.createdAt.substring(0, 10)}</p>
              </div>
            ))}
          </div>

          {/* Write Review */}
          <div className="glass" style={{ padding: '3rem' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '2rem', letterSpacing: '2px' }}>WRITE A REVIEW</h3>
            {userInfo ? (
              <form onSubmit={submitHandler}>
                <div style={{ marginBottom: '2rem' }}>
                  <label style={{ display: 'block', marginBottom: '1rem', color: 'var(--text-secondary)', fontSize: '0.8rem', letterSpacing: '1px' }}>RATING</label>
                  <select 
                    value={rating} 
                    onChange={(e) => setRating(e.target.value)}
                    style={{ width: '100%', background: 'none', border: '1px solid var(--border-color)', color: 'white', padding: '1rem', outline: 'none' }}
                  >
                    <option value="">Select...</option>
                    <option value="1">1 - Poor</option>
                    <option value="2">2 - Fair</option>
                    <option value="3">3 - Good</option>
                    <option value="4">4 - Very Good</option>
                    <option value="5">5 - Exceptional</option>
                  </select>
                </div>
                <div style={{ marginBottom: '2rem' }}>
                  <label style={{ display: 'block', marginBottom: '1rem', color: 'var(--text-secondary)', fontSize: '0.8rem', letterSpacing: '1px' }}>COMMENT</label>
                  <textarea 
                    rows="5" 
                    value={comment} 
                    onChange={(e) => setComment(e.target.value)}
                    style={{ width: '100%', background: 'none', border: '1px solid var(--border-color)', color: 'white', padding: '1rem', outline: 'none', resize: 'none' }}
                  ></textarea>
                </div>
                <button type="submit" className="btn-gold" style={{ width: '100%' }}>SUBMIT REVIEW</button>
              </form>
            ) : (
              <p style={{ color: 'var(--text-secondary)' }}>Please <Link to="/login" style={{ color: 'var(--accent-gold)' }}>sign in</Link> to write a review.</p>
            )}
          </div>

        </div>
      </div>

      {/* Recommended Products */}
      {relatedProducts.length > 0 && (
        <div style={{ marginTop: '5rem', borderTop: '1px solid var(--border-color)', paddingTop: '5rem' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '3rem', letterSpacing: '2px', textAlign: 'center' }}>YOU MAY ALSO LIKE</h2>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
            gap: '2rem' 
          }}>
            {relatedProducts.map(p => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductScreen;
