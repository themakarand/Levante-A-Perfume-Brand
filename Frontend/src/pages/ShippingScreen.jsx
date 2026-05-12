import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { saveShippingAddress } from '../store/slices/cartSlice';
import CheckoutSteps from '../components/CheckoutSteps';

const ShippingScreen = () => {
  const cart = useSelector((state) => state.cart);
  const { shippingAddress } = cart;

  const [address, setAddress] = useState(shippingAddress.address || '');
  const [city, setCity] = useState(shippingAddress.city || '');
  const [postalCode, setPostalCode] = useState(shippingAddress.postalCode || '');
  const [country, setCountry] = useState(shippingAddress.country || '');

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(saveShippingAddress({ address, city, postalCode, country }));
    navigate('/payment');
  };

  return (
    <div className="shipping-screen" style={{ padding: '4rem 2rem', maxWidth: '600px', margin: '0 auto' }}>
      <CheckoutSteps step1 step2 />
      
      <div className="glass" style={{ padding: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center', color: 'var(--accent-gold)' }}>SHIPPING DETAILS</h1>
        
        <form onSubmit={submitHandler}>
          <div style={{ marginBottom: '2rem' }}>
            <label style={{ display: 'block', fontSize: '0.8rem', letterSpacing: '2px', marginBottom: '0.8rem', color: 'var(--text-secondary)' }}>ADDRESS</label>
            <input 
              type="text" 
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              style={{ width: '100%', background: 'none', border: 'none', borderBottom: '1px solid var(--border-color)', color: 'white', padding: '0.5rem 0', outline: 'none' }}
              placeholder="Enter address"
              required
            />
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <label style={{ display: 'block', fontSize: '0.8rem', letterSpacing: '2px', marginBottom: '0.8rem', color: 'var(--text-secondary)' }}>CITY</label>
            <input 
              type="text" 
              value={city}
              onChange={(e) => setCity(e.target.value)}
              style={{ width: '100%', background: 'none', border: 'none', borderBottom: '1px solid var(--border-color)', color: 'white', padding: '0.5rem 0', outline: 'none' }}
              placeholder="Enter city"
              required
            />
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <label style={{ display: 'block', fontSize: '0.8rem', letterSpacing: '2px', marginBottom: '0.8rem', color: 'var(--text-secondary)' }}>POSTAL CODE</label>
            <input 
              type="text" 
              value={postalCode}
              onChange={(e) => setPostalCode(e.target.value)}
              style={{ width: '100%', background: 'none', border: 'none', borderBottom: '1px solid var(--border-color)', color: 'white', padding: '0.5rem 0', outline: 'none' }}
              placeholder="Enter postal code"
              required
            />
          </div>

          <div style={{ marginBottom: '3rem' }}>
            <label style={{ display: 'block', fontSize: '0.8rem', letterSpacing: '2px', marginBottom: '0.8rem', color: 'var(--text-secondary)' }}>COUNTRY</label>
            <input 
              type="text" 
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              style={{ width: '100%', background: 'none', border: 'none', borderBottom: '1px solid var(--border-color)', color: 'white', padding: '0.5rem 0', outline: 'none' }}
              placeholder="Enter country"
              required
            />
          </div>

          <button type="submit" className="btn-gold" style={{ width: '100%' }}>CONTINUE TO PAYMENT</button>
        </form>
      </div>
    </div>
  );
};

export default ShippingScreen;
