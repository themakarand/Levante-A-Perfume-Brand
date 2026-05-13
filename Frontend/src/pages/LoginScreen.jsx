import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, ArrowRight } from 'lucide-react';
import wholeLogo from '../assets/wholeLogo.png';

import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { loginRequest, loginSuccess, loginFail } from '../store/slices/authSlice';
import { useEffect } from 'react';

const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { userInfo, loading, error } = useSelector((state) => state.auth);

  useEffect(() => {
    if (userInfo) {
      navigate('/');
    }

    const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;

    if (window.google && clientId) {
      google.accounts.id.initialize({
        client_id: clientId,
        callback: handleGoogleLogin
      });
      google.accounts.id.renderButton(
        document.getElementById("googleSignInDiv"),
        { theme: "outline", size: "large", width: "100%", text: "continue_with" }
      );
    }
  }, [userInfo, navigate]);

  const handleGoogleLogin = async (response) => {
    try {
      dispatch(loginRequest());
      const { data } = await axios.post('/api/users/google', { token: response.credential });
      dispatch(loginSuccess(data));
    } catch (err) {
      dispatch(loginFail(err.response?.data?.message || err.message));
    }
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      dispatch(loginRequest());
      const { data } = await axios.post('/api/users/login', { email, password });
      dispatch(loginSuccess(data));
    } catch (err) {
      dispatch(loginFail(err.response?.data?.message || err.message));
    }
  };

  return (
    <div className="login-screen" style={{ 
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
        style={{ width: '100%', maxWidth: '450px', padding: '3rem' }}
      >
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <img src={wholeLogo} alt="LEVANTE" style={{ height: '60px', marginBottom: '1.5rem', objectFit: 'contain' }} />
          <p style={{ color: 'var(--text-secondary)' }}>Sign in to your exclusive account</p>
        </div>

        {error && <div style={{ color: '#ff4d4d', textAlign: 'center', marginBottom: '1rem', fontSize: '0.9rem' }}>{error}</div>}
        {loading && <div style={{ color: 'var(--accent-gold)', textAlign: 'center', marginBottom: '1rem' }}>Authenticating...</div>}

        <form onSubmit={submitHandler}>
          <div style={{ marginBottom: '2rem' }}>
            <label style={{ display: 'block', fontSize: '0.8rem', letterSpacing: '2px', marginBottom: '0.8rem', color: 'var(--text-secondary)' }}>EMAIL ADDRESS</label>
            <div style={{ display: 'flex', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
              <Mail size={18} color="var(--accent-gold)" style={{ marginRight: '1rem' }} />
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{ background: 'none', border: 'none', color: 'white', flex: 1, outline: 'none', fontSize: '1rem' }}
                placeholder="email@example.com"
              />
            </div>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <label style={{ display: 'block', fontSize: '0.8rem', letterSpacing: '2px', marginBottom: '0.8rem', color: 'var(--text-secondary)' }}>PASSWORD</label>
            <div style={{ display: 'flex', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
              <Lock size={18} color="var(--accent-gold)" style={{ marginRight: '1rem' }} />
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{ background: 'none', border: 'none', color: 'white', flex: 1, outline: 'none', fontSize: '1rem' }}
                placeholder="••••••••"
              />
            </div>
          </div>

          <button 
            type="submit" 
            className="btn-gold" 
            style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', opacity: loading ? 0.7 : 1, marginBottom: '2rem' }}
            disabled={loading}
          >
            {loading ? 'SIGNING IN...' : 'SIGN IN'} <ArrowRight size={18} />
          </button>
        </form>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
           <div style={{ flex: 1, height: '1px', backgroundColor: 'var(--border-color)' }}></div>
           <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', letterSpacing: '2px' }}>OR</span>
           <div style={{ flex: 1, height: '1px', backgroundColor: 'var(--border-color)' }}></div>
        </div>

        <div id="googleSignInDiv" style={{ width: '100%' }}></div>

        <div style={{ marginTop: '2rem', textAlign: 'center' }}>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            NEW TO LEVANTE? <Link to="/register" style={{ color: 'var(--accent-gold)', fontWeight: 'bold', marginLeft: '0.5rem' }}>CREATE ACCOUNT</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default LoginScreen;
