import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const CartScreen = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { cartItems } = useSelector((state) => state.cart);

  const checkoutHandler = () => {
    navigate('/login?redirect=/shipping');
  };

  return (
    <div className="cart-screen" style={{ padding: '4rem 2rem', maxWidth: '1400px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '3rem', marginBottom: '3rem', textAlign: 'center' }}>YOUR SHOPPING BAG</h1>

      {cartItems.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '5rem 0' }}>
          <ShoppingBag size={64} color="var(--accent-gold)" style={{ marginBottom: '2rem' }} />
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', marginBottom: '2rem' }}>Your bag is currently empty.</p>
          <Link to="/" className="btn-gold">START SHOPPING</Link>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '4rem' }}>
          
          {/* Cart Items */}
          <div>
            {cartItems.map((item) => (
              <motion.div 
                key={item.product}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={{ 
                  display: 'grid', 
                  gridTemplateColumns: '100px 1fr auto', 
                  gap: '2rem', 
                  alignItems: 'center',
                  padding: '2rem 0',
                  borderBottom: '1px solid var(--border-color)'
                }}
              >
                <img src={item.image} alt={item.name} style={{ width: '100%', height: 'auto', backgroundColor: 'var(--card-bg)' }} />
                
                <div>
                  <Link to={`/product/${item.product}`} style={{ fontSize: '1.2rem', fontWeight: '500' }}>{item.name}</Link>
                  <p style={{ color: 'var(--accent-gold)', marginTop: '0.5rem' }}>${item.price}</p>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                    <span style={{ fontSize: '1.1rem' }}>QTY: {item.qty}</span>
                    <button style={{ color: '#ff4d4d' }}><Trash2 size={18} /></button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="glass" style={{ padding: '2rem', height: 'fit-content' }}>
            <h3 style={{ marginBottom: '2rem', letterSpacing: '2px' }}>ORDER SUMMARY</h3>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', color: 'var(--text-secondary)' }}>
              <span>Subtotal ({cartItems.reduce((acc, item) => acc + item.qty, 0)} items)</span>
              <span>${cartItems.reduce((acc, item) => acc + item.qty * item.price, 0).toFixed(2)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', color: 'var(--text-secondary)' }}>
              <span>Shipping</span>
              <span style={{ color: 'var(--accent-gold)' }}>COMPLIMENTARY</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem', fontSize: '1.5rem', borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
              <span>Total</span>
              <span style={{ color: 'var(--accent-gold)' }}>${cartItems.reduce((acc, item) => acc + item.qty * item.price, 0).toFixed(2)}</span>
            </div>

            <button 
              className="btn-gold" 
              style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}
              onClick={checkoutHandler}
            >
              PROCEED TO CHECKOUT <ArrowRight size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartScreen;
