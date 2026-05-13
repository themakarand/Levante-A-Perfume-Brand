import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { orderListMyRequest, orderListMySuccess, orderListMyFail } from '../store/slices/orderSlice';
import { logout, loginRequest, loginSuccess, loginFail } from '../store/slices/authSlice';
import { User, Package, Settings, ChevronRight, LogOut, Mail, Camera, Image as ImageIcon } from 'lucide-react';
import { motion } from 'framer-motion';

const ProfileScreen = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('orders');
  
  const { userInfo } = useSelector((state) => state.auth);
  const { orders, loading: loadingOrders, error: errorOrders } = useSelector((state) => state.order);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [avatar, setAvatar] = useState('');
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (!userInfo) {
      navigate('/login');
    } else {
      setName(userInfo.name);
      setEmail(userInfo.email);
      setAvatar(userInfo.avatar || '');

      const fetchOrders = async () => {
        try {
          dispatch(orderListMyRequest());
          const config = {
            headers: {
              Authorization: `Bearer ${userInfo.token}`,
            },
          };
          const { data } = await axios.get('/api/orders/myorders', config);
          dispatch(orderListMySuccess(data));
        } catch (err) {
          dispatch(orderListMyFail(err.response?.data?.message || err.message));
        }
      };
      fetchOrders();
    }
  }, [dispatch, navigate, userInfo]);

  const uploadFileHandler = async (e) => {
    const file = e.target.files[0];
    const formData = new FormData();
    formData.append('image', file);
    setUploading(true);

    try {
      const config = {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      };

      const { data } = await axios.post('/api/upload', formData, config);
      setAvatar(data);
      setUploading(false);
    } catch (error) {
      console.error(error);
      setUploading(false);
    }
  };

  const updateProfileHandler = async (e) => {
    e.preventDefault();
    try {
      const config = {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${userInfo.token}`,
        },
      };
      const { data } = await axios.put('/api/users/profile', { name, email, password, avatar }, config);
      dispatch(loginSuccess(data));
      alert('Profile Updated Successfully');
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  };

  const logoutHandler = () => {
    dispatch(logout());
    navigate('/');
  };

  return (
    <div className="profile-screen" style={{ padding: '4rem 2rem', maxWidth: '1400px', margin: '0 auto' }}>
      <div className="profile-grid" style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: '4rem' }}>
        
        {/* Sidebar */}
        <aside>
          <div className="glass" style={{ padding: '2.5rem', textAlign: 'center', position: 'sticky', top: '120px' }}>
            <div style={{ position: 'relative', width: '120px', height: '120px', margin: '0 auto 1.5rem' }}>
              <div style={{ 
                width: '100%', height: '100%', 
                backgroundColor: 'var(--accent-gold)', 
                borderRadius: '50%', 
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '3rem', color: '#0D0D0D', fontWeight: 'bold',
                overflow: 'hidden',
                border: '4px solid rgba(255,255,255,0.1)'
              }}>
                {avatar ? (
                  <img src={avatar} alt={name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  name.charAt(0).toUpperCase()
                )}
              </div>
              <button 
                onClick={() => setActiveTab('settings')}
                style={{ 
                  position: 'absolute', bottom: '5px', right: '5px', 
                  backgroundColor: 'var(--accent-gold)', color: '#0D0D0D',
                  padding: '8px', borderRadius: '50%', border: 'none', cursor: 'pointer',
                  boxShadow: '0 4px 10px rgba(0,0,0,0.3)'
                }}
              >
                <Camera size={16} />
              </button>
            </div>

            <h2 style={{ fontSize: '1.4rem', marginBottom: '0.5rem', letterSpacing: '1px' }}>{userInfo?.name.toUpperCase()}</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginBottom: '2.5rem' }}>MEMBER SINCE 2026</p>
            
            <div style={{ textAlign: 'left', borderTop: '1px solid var(--border-color)', paddingTop: '2rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <button 
                onClick={() => setActiveTab('orders')}
                style={{ 
                  display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', width: '100%',
                  color: activeTab === 'orders' ? 'var(--accent-gold)' : 'var(--text-secondary)',
                  backgroundColor: activeTab === 'orders' ? 'rgba(201, 162, 78, 0.05)' : 'transparent',
                  transition: 'var(--transition-smooth)',
                  borderRadius: '4px'
                }}
              >
                <Package size={18} />
                <span style={{ fontSize: '0.8rem', letterSpacing: '1px', fontWeight: '600' }}>MY ORDERS</span>
              </button>
              
              <button 
                onClick={() => setActiveTab('details')}
                style={{ 
                  display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', width: '100%',
                  color: activeTab === 'details' ? 'var(--accent-gold)' : 'var(--text-secondary)',
                  backgroundColor: activeTab === 'details' ? 'rgba(201, 162, 78, 0.05)' : 'transparent',
                  transition: 'var(--transition-smooth)',
                  borderRadius: '4px'
                }}
              >
                <User size={18} />
                <span style={{ fontSize: '0.8rem', letterSpacing: '1px', fontWeight: '600' }}>ACCOUNT DETAILS</span>
              </button>

              <button 
                onClick={() => setActiveTab('settings')}
                style={{ 
                  display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', width: '100%',
                  color: activeTab === 'settings' ? 'var(--accent-gold)' : 'var(--text-secondary)',
                  backgroundColor: activeTab === 'settings' ? 'rgba(201, 162, 78, 0.05)' : 'transparent',
                  transition: 'var(--transition-smooth)',
                  borderRadius: '4px'
                }}
              >
                <Settings size={18} />
                <span style={{ fontSize: '0.8rem', letterSpacing: '1px', fontWeight: '600' }}>SETTINGS</span>
              </button>

              <button 
                onClick={logoutHandler}
                style={{ 
                  display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', width: '100%',
                  color: '#ff4d4d',
                  marginTop: '2rem',
                  borderTop: '1px solid rgba(255,255,255,0.05)',
                  paddingTop: '2rem'
                }}
              >
                <LogOut size={18} />
                <span style={{ fontSize: '0.8rem', letterSpacing: '1px', fontWeight: '600' }}>LOGOUT</span>
              </button>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main>
          {activeTab === 'orders' ? (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h1 style={{ fontSize: '2.5rem', marginBottom: '3rem', letterSpacing: '3px' }}>ORDER HISTORY</h1>
              
              {loadingOrders ? (
                <div style={{ textAlign: 'center', padding: '5rem' }}>Loading your history...</div>
              ) : errorOrders ? (
                <div style={{ color: 'red', textAlign: 'center' }}>{errorOrders}</div>
              ) : orders.length === 0 ? (
                <div style={{ padding: '6rem 4rem', textAlign: 'center', border: '1px dashed var(--border-color)' }}>
                  <Package size={48} color="var(--border-color)" style={{ marginBottom: '2rem' }} />
                  <p style={{ color: 'var(--text-secondary)', marginBottom: '2.5rem', fontSize: '1.1rem' }}>Your order history is currently empty.</p>
                  <Link to="/" className="btn-gold">START YOUR COLLECTION</Link>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  {orders.map((order) => (
                    <motion.div 
                      key={order._id}
                      whileHover={{ x: 5 }}
                      className="glass"
                      style={{ padding: '2rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', alignItems: 'center', gap: '2rem' }}
                    >
                      <div>
                        <p style={{ fontSize: '0.6rem', color: 'var(--text-secondary)', marginBottom: '0.5rem', letterSpacing: '1px' }}>ORDER ID</p>
                        <p style={{ fontSize: '0.8rem', fontWeight: 'bold' }}>#{order._id.substring(15).toUpperCase()}</p>
                      </div>
                      <div>
                        <p style={{ fontSize: '0.6rem', color: 'var(--text-secondary)', marginBottom: '0.5rem', letterSpacing: '1px' }}>DATE</p>
                        <p style={{ fontSize: '0.8rem' }}>{new Date(order.createdAt).toLocaleDateString()}</p>
                      </div>
                      <div>
                        <p style={{ fontSize: '0.6rem', color: 'var(--text-secondary)', marginBottom: '0.5rem', letterSpacing: '1px' }}>TOTAL</p>
                        <p style={{ fontSize: '1rem', color: 'var(--accent-gold)', fontWeight: 'bold' }}>${order.totalPrice.toFixed(2)}</p>
                      </div>
                      <div>
                        <p style={{ fontSize: '0.6rem', color: 'var(--text-secondary)', marginBottom: '0.5rem', letterSpacing: '1px' }}>STATUS</p>
                        <span style={{ 
                          fontSize: '0.6rem', 
                          padding: '4px 12px', 
                          backgroundColor: order.isPaid ? 'rgba(0,255,0,0.1)' : 'rgba(255,165,0,0.1)',
                          color: order.isPaid ? '#00ff00' : '#ffa500',
                          borderRadius: '2px',
                          letterSpacing: '1px',
                          fontWeight: 'bold'
                        }}>
                          {order.isPaid ? 'CONFIRMED' : 'PENDING'}
                        </span>
                      </div>
                      <Link to={`/order/${order._id}`} style={{ justifySelf: 'end' }}>
                        <ChevronRight color="var(--accent-gold)" />
                      </Link>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          ) : activeTab === 'details' ? (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h1 style={{ fontSize: '2.5rem', marginBottom: '3rem', letterSpacing: '3px' }}>ACCOUNT DETAILS</h1>
              
              <div className="glass" style={{ padding: '3rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '3rem' }}>
                   <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                        <User size={20} color="var(--accent-gold)" />
                        <h3 style={{ fontSize: '1rem', letterSpacing: '1px' }}>PERSONAL INFORMATION</h3>
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div>
                          <label style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', letterSpacing: '1px' }}>FULL NAME</label>
                          <p style={{ fontSize: '1.1rem', marginTop: '0.5rem' }}>{userInfo.name}</p>
                        </div>
                        <div>
                          <label style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', letterSpacing: '1px' }}>EMAIL ADDRESS</label>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem' }}>
                            <Mail size={14} color="var(--text-secondary)" />
                            <p style={{ fontSize: '1.1rem' }}>{userInfo.email}</p>
                          </div>
                        </div>
                      </div>
                   </div>

                   <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                        <Settings size={20} color="var(--accent-gold)" />
                        <h3 style={{ fontSize: '1rem', letterSpacing: '1px' }}>SECURITY & PREFERENCES</h3>
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div>
                          <label style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', letterSpacing: '1px' }}>ACCOUNT TYPE</label>
                          <p style={{ fontSize: '1.1rem', marginTop: '0.5rem' }}>{userInfo.isAdmin ? 'ADMINISTRATOR' : 'PREMIUM MEMBER'}</p>
                        </div>
                        <button className="btn-outline" onClick={() => setActiveTab('settings')} style={{ width: 'fit-content', padding: '10px 20px', fontSize: '0.7rem' }}>UPDATE SETTINGS</button>
                      </div>
                   </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h1 style={{ fontSize: '2.5rem', marginBottom: '3rem', letterSpacing: '3px' }}>ACCOUNT SETTINGS</h1>
              <div className="glass" style={{ padding: '3rem' }}>
                <form onSubmit={updateProfileHandler} style={{ maxWidth: '600px' }}>
                  <div style={{ marginBottom: '2.5rem' }}>
                    <label style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-secondary)', letterSpacing: '1px', marginBottom: '1rem' }}>PROFILE PICTURE</label>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                      <div style={{ 
                        width: '80px', height: '80px', 
                        borderRadius: '50%', overflow: 'hidden', 
                        border: '2px solid var(--accent-gold)',
                        backgroundColor: '#1A1A1A',
                        display: 'flex', alignItems: 'center', justifyContent: 'center'
                      }}>
                        {avatar ? (
                          <img src={avatar} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        ) : (
                          <ImageIcon size={30} color="var(--border-color)" />
                        )}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ position: 'relative' }}>
                          <input 
                            type="file" 
                            id="image-file"
                            onChange={uploadFileHandler}
                            style={{ display: 'none' }} 
                          />
                          <label 
                            htmlFor="image-file" 
                            className="btn-outline" 
                            style={{ 
                              display: 'inline-block', 
                              cursor: 'pointer', 
                              padding: '10px 20px', 
                              fontSize: '0.7rem',
                              textAlign: 'center'
                            }}
                          >
                            {uploading ? 'UPLOADING...' : 'CHOOSE FROM DEVICE'}
                          </label>
                        </div>
                        <p style={{ fontSize: '0.6rem', color: 'var(--text-secondary)', marginTop: '0.8rem' }}>JPG, JPEG or PNG. Max size 2MB.</p>
                      </div>
                    </div>
                  </div>

                  <div style={{ marginBottom: '2rem' }}>
                    <label style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-secondary)', letterSpacing: '1px', marginBottom: '0.8rem' }}>NAME</label>
                    <input 
                      type="text" 
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', color: 'white', padding: '1rem', outline: 'none' }} 
                    />
                  </div>
                  <div style={{ marginBottom: '2rem' }}>
                    <label style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-secondary)', letterSpacing: '1px', marginBottom: '0.8rem' }}>EMAIL ADDRESS</label>
                    <input 
                      type="email" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', color: 'white', padding: '1rem', outline: 'none' }} 
                    />
                  </div>
                  <div style={{ marginBottom: '2rem' }}>
                    <label style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-secondary)', letterSpacing: '1px', marginBottom: '0.8rem' }}>NEW PASSWORD</label>
                    <input 
                      type="password" 
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Leave blank to keep current"
                      style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', color: 'white', padding: '1rem', outline: 'none' }} 
                    />
                  </div>
                  <button type="submit" className="btn-gold" style={{ width: '100%', marginTop: '1rem' }}>SAVE CHANGES</button>
                </form>
              </div>
            </motion.div>
          )}
        </main>
      </div>

      <style jsx>{`
        @media (max-width: 992px) {
          .profile-grid {
            grid-template-columns: 1fr !important;
          }
          aside {
            position: static !important;
          }
        }
      `}</style>
    </div>
  );
};

export default ProfileScreen;
