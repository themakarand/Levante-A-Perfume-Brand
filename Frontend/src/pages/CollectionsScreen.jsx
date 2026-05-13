import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { productListRequest, productListSuccess, productListFail } from '../store/slices/productSlice';
import ProductCard from '../components/ProductCard';
import { Filter, SlidersHorizontal, ChevronDown, Sparkles, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const CollectionsScreen = () => {
  const dispatch = useDispatch();
  const { products, loading, error } = useSelector((state) => state.products);
  
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedGender, setSelectedGender] = useState('All');
  const [selectedType, setSelectedType] = useState('All');
  const [sortBy, setSortBy] = useState('newest');
  const [priceRange, setPriceRange] = useState(1000);
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        dispatch(productListRequest());
        const { data } = await axios.get('/api/products');
        dispatch(productListSuccess(data));
      } catch (err) {
        dispatch(productListFail(err.response?.data?.message || err.message));
      }
    };
    fetchProducts();
  }, [dispatch]);

  const categories = ['All', ...new Set(products.map(p => p.category))];
  const genders = ['All', 'Men', 'Women', 'Unisex'];
  const types = ['All', 'Perfume Spray', 'Body Spray', 'Attar'];

  const sortOptions = [
    { label: 'NEWEST ARRIVALS', value: 'newest' },
    { label: 'PRICE: ASCENDING', value: 'price-low' },
    { label: 'PRICE: DESCENDING', value: 'price-high' },
    { label: 'HIGHEST RATING', value: 'rating' }
  ];

  const filteredProducts = products
    .filter(p => (selectedCategory === 'All' || p.category === selectedCategory))
    .filter(p => (selectedGender === 'All' || p.gender === selectedGender))
    .filter(p => (selectedType === 'All' || p.productType === selectedType))
    .filter(p => p.price <= priceRange)
    .sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return new Date(b.createdAt) - new Date(a.createdAt);
    });

  return (
    <div className="collections-screen" style={{ padding: '4rem 1rem', maxWidth: '1600px', margin: '0 auto' }}>
      
      {/* Premium Header */}
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ textAlign: 'center', marginBottom: 'clamp(4rem, 10vw, 8rem)' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
          <Sparkles size={16} color="var(--accent-gold)" />
          <p style={{ color: 'var(--accent-gold)', letterSpacing: '4px', fontSize: '0.7rem', fontWeight: '700' }}>DISCOVER THE ART OF SCENT</p>
          <Sparkles size={16} color="var(--accent-gold)" />
        </div>
        <h1 style={{ fontSize: 'clamp(2.5rem, 8vw, 6rem)', marginBottom: '2.5rem', letterSpacing: '10px', fontFamily: 'Cinzel, serif', fontWeight: '400' }}>
          THE COLLECTIONS
        </h1>
        <div style={{ width: '80px', height: '1px', backgroundColor: 'var(--accent-gold)', margin: '0 auto', opacity: 0.6 }}></div>
      </motion.header>

      <div className="collections-layout">
        
        {/* Desktop Sidebar (Hidden on Mobile) */}
        <aside className="filter-sidebar-desktop">
          <div style={{ position: 'sticky', top: '140px' }}>
            <h3 style={{ 
              fontSize: '1.6rem', 
              fontFamily: 'Cinzel, serif',
              letterSpacing: '4px', 
              marginBottom: '3.5rem', 
              display: 'flex', 
              alignItems: 'center', 
              gap: '1.2rem',
              fontWeight: '700'
            }}>
              <Filter size={22} color="var(--accent-gold)" /> FILTERS
            </h3>
            
            {[
              { title: 'CATEGORIES', items: categories, state: selectedCategory, setState: setSelectedCategory },
              { title: 'GENDER', items: genders, state: selectedGender, setState: setSelectedGender },
              { title: 'PRODUCT TYPE', items: types, state: selectedType, setState: setSelectedType }
            ].map((section, idx) => (
              <div key={idx} style={{ marginBottom: '4.5rem' }}>
                <h4 style={{ 
                  fontSize: '0.7rem', 
                  color: 'var(--text-secondary)', 
                  marginBottom: '2rem', 
                  letterSpacing: '3px',
                  fontWeight: '800',
                  fontFamily: 'Cinzel, serif'
                }}>
                  {section.title}
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.4rem' }}>
                  {section.items.map(item => (
                    <div 
                      key={item} 
                      onClick={() => section.setState(item)}
                      style={{ 
                        cursor: 'pointer', 
                        color: section.state === item ? 'var(--accent-gold)' : 'var(--text-main)',
                        fontSize: '1.05rem',
                        fontWeight: section.state === item ? '700' : '400',
                        letterSpacing: '1.5px',
                        transition: 'var(--transition-smooth)',
                        textTransform: 'uppercase',
                        position: 'relative',
                        paddingLeft: section.state === item ? '15px' : '0'
                      }}
                    >
                      {section.state === item && (
                        <motion.div 
                          layoutId={`active-desktop-${section.title}`}
                          style={{ position: 'absolute', left: 0, top: '50%', transform: 'translateY(-50%)', width: '5px', height: '1px', backgroundColor: 'var(--accent-gold)' }}
                        />
                      )}
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            ))}

            <div style={{ marginBottom: '4.5rem' }}>
              <h4 style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '2.5rem', letterSpacing: '3px', fontWeight: '800', fontFamily: 'Cinzel, serif' }}>PRICE RANGE</h4>
              <input 
                type="range" 
                min="0" 
                max="1000" 
                step="50" 
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
                style={{ width: '100%', accentColor: 'var(--accent-gold)', background: 'rgba(255,255,255,0.1)', height: '2px', cursor: 'pointer' }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginTop: '1.5rem', letterSpacing: '1px', color: 'var(--text-secondary)' }}>
                <span>$0</span>
                <span style={{ color: 'var(--accent-gold)', fontWeight: '700' }}>UP TO ${priceRange}</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Mobile Filter Toggle & Drawer */}
        <div className="mobile-filter-controls">
           <button 
             onClick={() => setIsFilterOpen(true)}
             style={{ 
               display: 'flex', alignItems: 'center', gap: '1rem', 
               padding: '12px 24px', border: '1px solid var(--border-color)',
               fontSize: '0.8rem', letterSpacing: '2px', fontWeight: '700',
               color: 'white', background: 'rgba(255,255,255,0.02)', cursor: 'pointer'
             }}
           >
             <Filter size={16} color="var(--accent-gold)" /> FILTERS
           </button>
        </div>

        <AnimatePresence>
          {isFilterOpen && (
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              style={{ 
                position: 'fixed', top: 0, left: 0, width: '100%', height: '100vh', 
                background: '#0D0D0D', zIndex: 3000, padding: '2rem',
                overflowY: 'auto'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
                <h3 style={{ fontSize: '1.2rem', letterSpacing: '3px', fontFamily: 'Cinzel, serif' }}>REFINE SELECTION</h3>
                <X color="var(--accent-gold)" onClick={() => setIsFilterOpen(false)} style={{ cursor: 'pointer' }} />
              </div>

              {[
                { title: 'CATEGORIES', items: categories, state: selectedCategory, setState: setSelectedCategory },
                { title: 'GENDER', items: genders, state: selectedGender, setState: setSelectedGender },
                { title: 'PRODUCT TYPE', items: types, state: selectedType, setState: setSelectedType }
              ].map((section, idx) => (
                <div key={idx} style={{ marginBottom: '3rem' }}>
                  <h4 style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', letterSpacing: '2px' }}>{section.title}</h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                    {section.items.map(item => (
                      <button 
                        key={item}
                        onClick={() => section.setState(item)}
                        style={{ 
                          padding: '10px 20px', 
                          border: '1px solid',
                          background: 'none',
                          borderColor: section.state === item ? 'var(--accent-gold)' : 'var(--border-color)',
                          color: section.state === item ? 'var(--accent-gold)' : 'white',
                          fontSize: '0.75rem',
                          letterSpacing: '1px',
                          cursor: 'pointer'
                        }}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
              ))}

              <div style={{ marginTop: '3rem' }}>
                <button className="btn-gold" style={{ width: '100%' }} onClick={() => setIsFilterOpen(false)}>APPLY FILTERS</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Product Showcase */}
        <main>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '5rem' }}>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.75rem', letterSpacing: '2px', fontWeight: '600' }}>
              REVEALING <span style={{ color: 'var(--accent-gold)', fontWeight: '800' }}>{filteredProducts.length}</span> MASTERPIECES
            </p>
            
            <div style={{ position: 'relative', zIndex: 100 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <span style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', letterSpacing: '2px', fontWeight: '700' }}>SORT BY</span>
                <motion.div 
                  whileHover={{ borderColor: 'var(--accent-gold)', boxShadow: '0 0 15px rgba(201, 162, 78, 0.1)' }}
                  onClick={() => setIsSortOpen(!isSortOpen)}
                  style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '2.5rem', 
                    cursor: 'pointer',
                    padding: '12px 24px',
                    border: '1px solid var(--border-color)',
                    background: 'rgba(255,255,255,0.02)',
                    backdropFilter: 'blur(10px)',
                    transition: 'all 0.4s ease'
                  }}
                >
                  <span style={{ fontSize: '0.75rem', letterSpacing: '3px', fontWeight: '400', fontFamily: 'Cinzel, serif', color: 'white', minWidth: '150px' }}>
                    {sortOptions.find(o => o.value === sortBy).label.toUpperCase()}
                  </span>
                  <ChevronDown size={14} color="var(--accent-gold)" style={{ transform: isSortOpen ? 'rotate(180deg)' : 'rotate(0)', transition: '0.4s cubic-bezier(0.4, 0, 0.2, 1)' }} />
                </motion.div>
              </div>

              <AnimatePresence>
                {isSortOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.98 }}
                    style={{ 
                      position: 'absolute', 
                      top: '110%', 
                      right: 0, 
                      width: '100%', 
                      background: 'rgba(13, 13, 13, 0.95)', 
                      border: '1px solid var(--border-color)',
                      boxShadow: '0 20px 40px rgba(0,0,0,0.6)',
                      padding: '10px 0',
                      backdropFilter: 'blur(20px)',
                      zIndex: 1000
                    }}
                  >
                    {sortOptions.map(option => (
                      <motion.div 
                        key={option.value}
                        whileHover={{ backgroundColor: 'rgba(201, 162, 78, 0.1)', x: 5 }}
                        onClick={() => {
                          setSortBy(option.value);
                          setIsSortOpen(false);
                        }}
                        style={{ 
                          padding: '12px 24px', 
                          fontSize: '0.7rem', 
                          letterSpacing: '2px',
                          cursor: 'pointer',
                          color: sortBy === option.value ? 'var(--accent-gold)' : 'var(--text-secondary)',
                          transition: '0.3s',
                          fontFamily: 'Cinzel, serif',
                          fontWeight: sortBy === option.value ? '700' : '400'
                        }}
                      >
                        {option.label.toUpperCase()}
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {loading ? (
            <div style={{ textAlign: 'center', padding: '10rem', letterSpacing: '4px', color: 'var(--text-secondary)' }}>CURATING YOUR SELECTION...</div>
          ) : error ? (
            <div style={{ color: '#ff4d4d', textAlign: 'center', padding: '5rem' }}>{error}</div>
          ) : (
            <motion.div 
              layout
              style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', 
                gap: '4rem' 
              }}
            >
              <AnimatePresence>
                {filteredProducts.map((product, index) => (
                  <motion.div
                    key={product._id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </main>
      </div>
      <style jsx>{`
        .collections-layout {
          display: grid;
          grid-template-columns: 300px 1fr;
          gap: 4rem;
        }

        .mobile-filter-controls {
          display: none;
        }

        @media (max-width: 1024px) {
          .collections-layout {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
          .filter-sidebar-desktop {
            display: none;
          }
          .mobile-filter-controls {
            display: flex;
            justify-content: flex-start;
            margin-bottom: 2rem;
          }
        }

        @media (max-width: 600px) {
          .collections-screen { padding: 2rem 1rem !important; }
        }
      `}</style>
    </div>
  );
};

export default CollectionsScreen;
