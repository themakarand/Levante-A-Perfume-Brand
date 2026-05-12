import { Link } from 'react-router-dom';

const CheckoutSteps = ({ step1, step2, step3, step4 }) => {
  return (
    <nav style={{ display: 'flex', justifyContent: 'center', gap: '3rem', marginBottom: '4rem', fontSize: '0.8rem', letterSpacing: '2px' }}>
      <div style={{ color: step1 ? 'var(--accent-gold)' : 'var(--text-secondary)', opacity: step1 ? 1 : 0.5 }}>
        {step1 ? <Link to="/login" style={{ color: 'inherit' }}>SIGN IN</Link> : 'SIGN IN'}
      </div>
      <div style={{ color: step2 ? 'var(--accent-gold)' : 'var(--text-secondary)', opacity: step2 ? 1 : 0.5 }}>
        {step2 ? <Link to="/shipping" style={{ color: 'inherit' }}>SHIPPING</Link> : 'SHIPPING'}
      </div>
      <div style={{ color: step3 ? 'var(--accent-gold)' : 'var(--text-secondary)', opacity: step3 ? 1 : 0.5 }}>
        {step3 ? <Link to="/payment" style={{ color: 'inherit' }}>PAYMENT</Link> : 'PAYMENT'}
      </div>
      <div style={{ color: step4 ? 'var(--accent-gold)' : 'var(--text-secondary)', opacity: step4 ? 1 : 0.5 }}>
        {step4 ? <Link to="/placeorder" style={{ color: 'inherit' }}>PLACE ORDER</Link> : 'PLACE ORDER'}
      </div>
    </nav>
  );
};

export default CheckoutSteps;
