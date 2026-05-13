import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { Trash2, ShoppingBag, ArrowRight, MapPin, Map, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { removeFromCart, saveShippingAddress } from '../store/slices/cartSlice';

const CartScreen = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { cartItems, shippingAddress } = useSelector((state) => state.cart);

  const [showAddressForm, setShowAddressForm] = useState(false);
  const [address, setAddress] = useState(shippingAddress.address || '');
  const [city, setCity] = useState(shippingAddress.city || '');
  const [postalCode, setPostalCode] = useState(shippingAddress.postalCode || '');
  const [country, setCountry] = useState(shippingAddress.country || '');

  const removeFromCartHandler = (id) => {
    dispatch(removeFromCart(id));
  };

  const saveAddressHandler = (e) => {
    e.preventDefault();
    dispatch(saveShippingAddress({ address, city, postalCode, country }));
    setShowAddressForm(false);
  };

  const checkoutHandler = () => {
    if (!shippingAddress.address) {
      setShowAddressForm(true);
      return;
    }
    navigate('/login?redirect=/payment');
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
        <div className="cart-layout">
          
          {/* Cart Items */}
          <div className="cart-items">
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
                    <button 
                      style={{ color: '#ff4d4d' }} 
                      onClick={() => removeFromCartHandler(item.product)}
                    >
                      <Trash2 size={18} />
                    </button>
                </div>
              </motion.div>
            ))}

            {/* Address Section */}
            <div style={{ marginTop: '3rem', padding: '2rem', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-color)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <MapPin size={20} color="var(--accent-gold)" />
                  <h3 style={{ fontSize: '1rem', letterSpacing: '1px' }}>DELIVERY ADDRESS</h3>
                </div>
                <button 
                  onClick={() => setShowAddressForm(!showAddressForm)}
                  style={{ color: 'var(--accent-gold)', fontSize: '0.8rem', fontWeight: '700', letterSpacing: '1px' }}
                >
                  {shippingAddress.address ? 'CHANGE ADDRESS' : 'ADD ADDRESS'}
                </button>
              </div>

              {shippingAddress.address ? (
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.6' }}>
                  <p style={{ color: 'white', fontWeight: '600', marginBottom: '0.3rem' }}>Levante Member</p>
                  <p>{shippingAddress.address}, {shippingAddress.city}</p>
                  <p>{shippingAddress.postalCode}, {shippingAddress.country}</p>
                </div>
              ) : (
                <div style={{ padding: '1rem', border: '1px dashed var(--border-color)', textAlign: 'center', cursor: 'pointer' }} onClick={() => setShowAddressForm(true)}>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>No delivery address selected yet.</p>
                </div>
              )}

              <AnimatePresence>
                {showAddressForm && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    style={{ overflow: 'hidden', marginTop: '2rem', paddingTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.05)' }}
                  >
                    <form onSubmit={saveAddressHandler} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                      <div style={{ gridColumn: 'span 2' }}>
                        <label style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '0.8rem' }}>STREET ADDRESS</label>
                        <input 
                          type="text" 
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          placeholder="House No., Building, Street"
                          required
                          style={{ width: '100%', background: '#111', border: '1px solid var(--border-color)', color: 'white', padding: '1rem', outline: 'none' }} 
                        />
                      </div>
                      <div>
                        <label style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '0.8rem' }}>CITY</label>
                        <input 
                          type="text" 
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          placeholder="City"
                          required
                          style={{ width: '100%', background: '#111', border: '1px solid var(--border-color)', color: 'white', padding: '1rem', outline: 'none' }} 
                        />
                      </div>
                      <div>
                        <label style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '0.8rem' }}>POSTAL CODE</label>
                        <input 
                          type="text" 
                          value={postalCode}
                          onChange={(e) => setPostalCode(e.target.value)}
                          placeholder="Pin Code"
                          required
                          style={{ width: '100%', background: '#111', border: '1px solid var(--border-color)', color: 'white', padding: '1rem', outline: 'none' }} 
                        />
                      </div>
                      <div style={{ gridColumn: 'span 2' }}>
                        <label style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '0.8rem' }}>COUNTRY</label>
                        <input 
                          type="text" 
                          value={country}
                          onChange={(e) => setCountry(e.target.value)}
                          placeholder="Country"
                          required
                          style={{ width: '100%', background: '#111', border: '1px solid var(--border-color)', color: 'white', padding: '1rem', outline: 'none' }} 
                        />
                      </div>
                      <button type="submit" className="btn-gold" style={{ gridColumn: 'span 2', marginTop: '1rem' }}>SAVE & DELIVER HERE</button>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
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
      <style jsx>{`
        .cart-layout {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 4rem;
        }
        @media (max-width: 1024px) {
          .cart-layout {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
        }
        @media (max-width: 600px) {
          .cart-screen { padding: 2rem 1rem !important; }
          .cart-screen h1 { font-size: 2rem !important; }
        }
      `}</style>
    </div>
  );
};

export default CartScreen;
