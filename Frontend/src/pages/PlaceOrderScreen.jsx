import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import CheckoutSteps from '../components/CheckoutSteps';
import { clearCart } from '../store/slices/cartSlice';
import axios from 'axios';

const PlaceOrderScreen = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart);
  const { userInfo } = useSelector((state) => state.auth);

  const addDecimals = (num) => {
    return (Math.round(num * 100) / 100).toFixed(2);
  };

  const itemsPrice = addDecimals(
    cart.cartItems.reduce((acc, item) => acc + item.price * item.qty, 0)
  );
  const shippingPrice = addDecimals(itemsPrice > 500 ? 0 : 0); // Complimentary for now
  const taxPrice = addDecimals(Number((0.15 * itemsPrice).toFixed(2)));
  const totalPrice = (
    Number(itemsPrice) +
    Number(shippingPrice) +
    Number(taxPrice)
  ).toFixed(2);

  useEffect(() => {
    if (!cart.shippingAddress.address) {
      navigate('/shipping');
    }
  }, [cart.shippingAddress, navigate]);

  const placeOrderHandler = async () => {
    try {
      const config = {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${userInfo.token}`,
        },
      };

      const { data } = await axios.post(
        '/api/orders',
        {
          orderItems: cart.cartItems,
          shippingAddress: cart.shippingAddress,
          paymentMethod: 'PayPal',
          itemsPrice,
          shippingPrice,
          taxPrice,
          totalPrice,
        },
        config
      );

      dispatch(clearCart());
      navigate(`/order/${data._id}`);
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || error.message);
    }
  };

  return (
    <div className="placeorder-screen" style={{ padding: '4rem 2rem', maxWidth: '1400px', margin: '0 auto' }}>
      <CheckoutSteps step1 step2 step3 step4 />
      
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '4rem' }}>
        <div>
          <div className="glass" style={{ padding: '2rem', marginBottom: '2rem' }}>
            <h2 style={{ color: 'var(--accent-gold)', marginBottom: '1rem', letterSpacing: '2px' }}>SHIPPING</h2>
            <p>
              <strong style={{ color: 'var(--text-secondary)' }}>Address: </strong>
              {cart.shippingAddress.address}, {cart.shippingAddress.city}{' '}
              {cart.shippingAddress.postalCode}, {cart.shippingAddress.country}
            </p>
          </div>

          <div className="glass" style={{ padding: '2rem', marginBottom: '2rem' }}>
            <h2 style={{ color: 'var(--accent-gold)', marginBottom: '1rem', letterSpacing: '2px' }}>PAYMENT METHOD</h2>
            <p>
              <strong style={{ color: 'var(--text-secondary)' }}>Method: </strong>
              PayPal
            </p>
          </div>

          <div className="glass" style={{ padding: '2rem' }}>
            <h2 style={{ color: 'var(--accent-gold)', marginBottom: '1rem', letterSpacing: '2px' }}>ORDER ITEMS</h2>
            {cart.cartItems.length === 0 ? (
              <p>Your cart is empty</p>
            ) : (
              <div>
                {cart.cartItems.map((item, index) => (
                  <div key={index} style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', padding: '1rem 0', borderBottom: index !== cart.cartItems.length - 1 ? '1px solid var(--border-color)' : 'none' }}>
                    <img src={item.image} alt={item.name} style={{ width: '50px', height: '50px', objectFit: 'cover' }} />
                    <div style={{ flex: 1 }}>
                      <Link to={`/product/${item.product}`}>{item.name}</Link>
                    </div>
                    <div>
                      {item.qty} x ${item.price} = ${item.qty * item.price}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="glass" style={{ padding: '2rem', height: 'fit-content' }}>
          <h2 style={{ marginBottom: '2rem', letterSpacing: '2px' }}>ORDER SUMMARY</h2>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <span>Items</span>
            <span>${itemsPrice}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <span>Shipping</span>
            <span>${shippingPrice}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <span>Tax</span>
            <span>${taxPrice}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem', fontSize: '1.5rem', fontWeight: 'bold', borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
            <span>Total</span>
            <span style={{ color: 'var(--accent-gold)' }}>${totalPrice}</span>
          </div>
          
          <button 
            type="button" 
            className="btn-gold" 
            style={{ width: '100%' }}
            disabled={cart.cartItems === 0}
            onClick={placeOrderHandler}
          >
            PLACE ORDER
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlaceOrderScreen;
