import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import axios from 'axios';
import { CheckCircle, Clock, AlertTriangle } from 'lucide-react';

const OrderScreen = () => {
  const { id: orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { userInfo } = useSelector((state) => state.auth);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        setLoading(true);
        const config = {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        };
        const { data } = await axios.get(`/api/orders/${orderId}`, config);
        setOrder(data);
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || err.message);
        setLoading(false);
      }
    };

    if (userInfo) {
      fetchOrder();
    }
  }, [orderId, userInfo]);

  if (loading) return <div style={{ padding: '10rem', textAlign: 'center' }}>Loading Order Details...</div>;
  if (error) return <div style={{ padding: '10rem', textAlign: 'center', color: 'red' }}>{error}</div>;

  return (
    <div className="order-screen" style={{ padding: '4rem 2rem', maxWidth: '1400px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '3rem', color: 'var(--accent-gold)' }}>ORDER #{order._id}</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '4rem' }}>
        <div>
          <div className="glass" style={{ padding: '2rem', marginBottom: '2rem' }}>
            <h2 style={{ marginBottom: '1.5rem', letterSpacing: '2px' }}>SHIPPING</h2>
            <p style={{ marginBottom: '1rem' }}>
              <strong>Name: </strong> {order.user.name}
            </p>
            <p style={{ marginBottom: '1rem' }}>
              <strong>Email: </strong> {order.user.email}
            </p>
            <p style={{ marginBottom: '1.5rem' }}>
              <strong>Address: </strong>
              {order.shippingAddress.address}, {order.shippingAddress.city}{' '}
              {order.shippingAddress.postalCode}, {order.shippingAddress.country}
            </p>
            {order.isDelivered ? (
              <div style={{ backgroundColor: 'rgba(76, 175, 80, 0.1)', color: '#4caf50', padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <CheckCircle size={20} /> Delivered on {order.deliveredAt}
              </div>
            ) : (
              <div style={{ backgroundColor: 'rgba(255, 152, 0, 0.1)', color: '#ff9800', padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <Clock size={20} /> Not Delivered
              </div>
            )}
          </div>

          <div className="glass" style={{ padding: '2rem', marginBottom: '2rem' }}>
            <h2 style={{ marginBottom: '1.5rem', letterSpacing: '2px' }}>PAYMENT METHOD</h2>
            <p style={{ marginBottom: '1.5rem' }}>
              <strong>Method: </strong> {order.paymentMethod}
            </p>
            {order.isPaid ? (
              <div style={{ backgroundColor: 'rgba(76, 175, 80, 0.1)', color: '#4caf50', padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <CheckCircle size={20} /> Paid on {order.paidAt}
              </div>
            ) : (
              <div style={{ backgroundColor: 'rgba(244, 67, 54, 0.1)', color: '#f44336', padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <AlertTriangle size={20} /> Not Paid
              </div>
            )}
          </div>

          <div className="glass" style={{ padding: '2rem' }}>
            <h2 style={{ marginBottom: '1.5rem', letterSpacing: '2px' }}>ORDER ITEMS</h2>
            {order.orderItems.map((item, index) => (
              <div key={index} style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', padding: '1rem 0', borderBottom: index !== order.orderItems.length - 1 ? '1px solid var(--border-color)' : 'none' }}>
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
        </div>

        <div className="glass" style={{ padding: '2rem', height: 'fit-content' }}>
          <h2 style={{ marginBottom: '2rem', letterSpacing: '2px' }}>ORDER SUMMARY</h2>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <span>Items</span>
            <span>${order.itemsPrice}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <span>Shipping</span>
            <span>${order.shippingPrice}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <span>Tax</span>
            <span>${order.taxPrice}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.5rem', fontWeight: 'bold', borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
            <span>Total</span>
            <span style={{ color: 'var(--accent-gold)' }}>${order.totalPrice}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderScreen;
