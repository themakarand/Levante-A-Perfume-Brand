import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, User, ArrowRight } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { loginSuccess } from '../store/slices/authSlice';
import wholeLogo from '../assets/wholeLogo.png';

const RegisterScreen = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState(null);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { userInfo } = useSelector((state) => state.auth);

  useEffect(() => {
    if (userInfo) {
      navigate('/');
    }
  }, [userInfo, navigate]);

  const submitHandler = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setMessage('Passwords do not match');
      return;
    }
    try {
      const { data } = await axios.post('/api/users', { name, email, password });
      dispatch(loginSuccess(data));
    } catch (err) {
      setMessage(err.response?.data?.message || err.message);
    }
  };

  return (
    <div className="register-screen" style={{ 
      minHeight: '80vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      padding: '2rem'
    }}>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass" 
        style={{ width: '100%', maxWidth: '500px', padding: '3rem' }}
      >
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <img src={wholeLogo} alt="LEVANTE" style={{ height: '60px', marginBottom: '1.5rem', objectFit: 'contain' }} />
          <p style={{ color: 'var(--text-secondary)' }}>Create your exclusive account</p>
        </div>

        {message && <div style={{ color: '#ff4d4d', textAlign: 'center', marginBottom: '1rem' }}>{message}</div>}

        <form onSubmit={submitHandler}>
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', fontSize: '0.7rem', letterSpacing: '2px', marginBottom: '0.8rem', color: 'var(--text-secondary)' }}>FULL NAME</label>
            <div style={{ display: 'flex', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
              <User size={18} color="var(--accent-gold)" style={{ marginRight: '1rem' }} />
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{ background: 'none', border: 'none', color: 'white', flex: 1, outline: 'none' }}
                placeholder="John Doe"
                required
              />
            </div>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', fontSize: '0.7rem', letterSpacing: '2px', marginBottom: '0.8rem', color: 'var(--text-secondary)' }}>EMAIL ADDRESS</label>
            <div style={{ display: 'flex', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
              <Mail size={18} color="var(--accent-gold)" style={{ marginRight: '1rem' }} />
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{ background: 'none', border: 'none', color: 'white', flex: 1, outline: 'none' }}
                placeholder="email@example.com"
                required
              />
            </div>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', fontSize: '0.7rem', letterSpacing: '2px', marginBottom: '0.8rem', color: 'var(--text-secondary)' }}>PASSWORD</label>
            <div style={{ display: 'flex', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
              <Lock size={18} color="var(--accent-gold)" style={{ marginRight: '1rem' }} />
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{ background: 'none', border: 'none', color: 'white', flex: 1, outline: 'none' }}
                placeholder="••••••••"
                required
              />
            </div>
          </div>

          <div style={{ marginBottom: '2.5rem' }}>
            <label style={{ display: 'block', fontSize: '0.7rem', letterSpacing: '2px', marginBottom: '0.8rem', color: 'var(--text-secondary)' }}>CONFIRM PASSWORD</label>
            <div style={{ display: 'flex', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
              <Lock size={18} color="var(--accent-gold)" style={{ marginRight: '1rem' }} />
              <input 
                type="password" 
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                style={{ background: 'none', border: 'none', color: 'white', flex: 1, outline: 'none' }}
                placeholder="••••••••"
                required
              />
            </div>
          </div>

          <button className="btn-gold" style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
            CREATE ACCOUNT <ArrowRight size={18} />
          </button>
        </form>

        <div style={{ marginTop: '2rem', textAlign: 'center' }}>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            ALREADY HAVE AN ACCOUNT? <Link to="/login" style={{ color: 'var(--accent-gold)', fontWeight: 'bold', marginLeft: '0.5rem' }}>SIGN IN</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default RegisterScreen;
