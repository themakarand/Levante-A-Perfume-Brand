import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { productListRequest, productListSuccess, productListFail } from '../store/slices/productSlice';
import ProductCard from '../components/ProductCard';

const CollectionsScreen = () => {
  const dispatch = useDispatch();
  const { products, loading, error } = useSelector((state) => state.products);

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

  const categories = [...new Set(products.map(p => p.category))];

  return (
    <div className="collections-screen" style={{ padding: '4rem 2rem', maxWidth: '1400px', margin: '0 auto' }}>
      <header style={{ textAlign: 'center', marginBottom: '5rem' }}>
        <h1 style={{ fontSize: '4rem', marginBottom: '1.5rem', letterSpacing: '5px' }}>THE COLLECTIONS</h1>
        <div style={{ width: '100px', height: '2px', backgroundColor: 'var(--accent-gold)', margin: '0 auto' }}></div>
      </header>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '5rem' }}>Exploring the archives...</div>
      ) : error ? (
        <div style={{ color: 'red', textAlign: 'center' }}>{error}</div>
      ) : (
        categories.map(category => (
          <div key={category} style={{ marginBottom: '6rem' }}>
            <h2 style={{ fontSize: '1.5rem', color: 'var(--accent-gold)', letterSpacing: '3px', marginBottom: '3rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
              {category.toUpperCase()}
            </h2>
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', 
              gap: '3rem' 
            }}>
              {products
                .filter(p => p.category === category)
                .map(product => (
                  <ProductCard key={product._id} product={product} />
                ))
              }
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default CollectionsScreen;
