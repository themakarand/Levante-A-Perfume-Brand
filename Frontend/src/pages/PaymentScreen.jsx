import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import CheckoutSteps from '../components/CheckoutSteps';

const PaymentScreen = () => {
  const cart = useSelector((state) => state.cart);
  const { shippingAddress } = cart;

  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    if (!shippingAddress.address) {
      navigate('/shipping');
    }
  }, [shippingAddress, navigate]);

  const [paymentMethod, setPaymentMethod] = useState('PayPal');

  const submitHandler = (e) => {
    e.preventDefault();
    // In a real app, you might save payment method to state
    navigate('/placeorder');
  };

  return (
    <div className="payment-screen" style={{ padding: '4rem 2rem', maxWidth: '600px', margin: '0 auto' }}>
      <CheckoutSteps step1 step2 step3 />
      
      <div className="glass" style={{ padding: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center', color: 'var(--accent-gold)' }}>PAYMENT METHOD</h1>
        
        <form onSubmit={submitHandler}>
          <div style={{ marginBottom: '3rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '1.5rem', padding: '1rem', border: '1px solid var(--border-color)', cursor: 'pointer' }} onClick={() => setPaymentMethod('PayPal')}>
              <input 
                type="radio" 
                id="PayPal" 
                name="paymentMethod" 
                value="PayPal" 
                checked={paymentMethod === 'PayPal'}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              <label htmlFor="PayPal" style={{ flex: 1, cursor: 'pointer' }}>PayPal or Credit Card</label>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', padding: '1rem', border: '1px solid var(--border-color)', cursor: 'pointer', opacity: 0.5 }} onClick={() => setPaymentMethod('Stripe')}>
              <input 
                type="radio" 
                id="Stripe" 
                name="paymentMethod" 
                value="Stripe" 
                checked={paymentMethod === 'Stripe'}
                disabled
              />
              <label htmlFor="Stripe" style={{ flex: 1, cursor: 'pointer' }}>Stripe (Coming Soon)</label>
            </div>
          </div>

          <button type="submit" className="btn-gold" style={{ width: '100%' }}>CONTINUE TO REVIEW</button>
        </form>
      </div>
    </div>
  );
};

export default PaymentScreen;
