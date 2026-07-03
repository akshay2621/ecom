import React from 'react';
import { Link } from 'react-router-dom';
import first from '../image/1 (2).webp';
import second from '../image/2 (3).webp';
import third from '../image/item-6.webp';
import four from '../image/b4 (1).webp';
import five from '../image/4 (1).webp';

const Imgpart = () => {
  return (
    <div style={styles.sectionContainer} className='imgpart-section-third'>
      
      {/* Left Part: 2 Vertical Banners */}
      <div style={styles.leftGrid} className='firstpart-img'>
        
        {/* Banner 1 */}
        <div style={styles.cardWrapper} className="premium-banner-card">
          <img src={first} alt="Casual Wear" style={styles.image} />
          <div style={styles.overlay} className="banner-overlay">
            <span style={styles.badge}>Trending</span>
            <h3 style={styles.cardTitle}>Casual Essentials</h3>
            <Link to="/shop" style={styles.cardLink}>Explore Collection →</Link>
          </div>
        </div>

        {/* Banner 2 */}
        <div style={styles.cardWrapper} className="premium-banner-card">
          <img src={second} alt="New Arrivals" style={styles.image} />
          <div style={styles.overlay} className="banner-overlay">
            <span style={styles.badge}>New</span>
            <h3 style={styles.cardTitle}>Summer Outfits</h3>
            <Link to="/shop" style={styles.cardLink}>Explore Collection →</Link>
          </div>
        </div>

      </div>

      {/* Right Part: 1 Big Horizontal Banner & 2 Small Banners */}
      <div style={styles.rightGrid} className='secondpart-img'>
        
        {/* Big Top Banner 3 */}
        <div style={{ ...styles.cardWrapper, height: '300px' }} className="premium-banner-card">
          <img src={third} alt="Premium Selection" style={{ ...styles.image, objectFit: 'cover' }} />
          <div style={styles.overlay} className="banner-overlay">
            <span style={styles.badge}>50% OFF</span>
            <h2 style={{ ...styles.cardTitle, fontSize: '28px' }}>Exclusive Premium Selection</h2>
            <Link to="/shop" style={styles.cardLink}>Shop Now →</Link>
          </div>
        </div>

        {/* Bottom 2 Split Banners */}
        <div style={styles.bottomFlex}>
          
          {/* Banner 4 */}
          <div style={{ ...styles.cardWrapper, height: '270px', flex: 1 }} className="premium-banner-card">
            <img src={four} alt="Accessories" style={styles.image} />
            <div style={styles.overlay} className="banner-overlay">
              <h3 style={styles.cardTitle}>Footwear</h3>
              <Link to="/shop" style={styles.cardLink}>View All →</Link>
            </div>
          </div>

          {/* Banner 5 */}
          <div style={{ ...styles.cardWrapper, height: '270px', flex: 1 }} className="premium-banner-card">
            <img src={five} alt="Aesthetics" style={styles.image} />
            <div style={styles.overlay} className="banner-overlay">
              <h3 style={styles.cardTitle}>Accessories</h3>
              <Link to="/shop" style={styles.cardLink}>View All →</Link>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

// Modern Minimalistic Layout Styles
const styles = {
  sectionContainer: {
    maxWidth: '1200px',
    margin: '40px auto',
    padding: '0 20px',
    display: 'flex',
    gap: '20px',
    fontFamily: 'Jost, sans-serif',
    flexWrap: 'wrap',
  },
  leftGrid: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    flex: '1 1 450px',
  },
  rightGrid: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    flex: '1.3 1 550px',
  },
  bottomFlex: {
    display: 'flex',
    gap: '20px',
    flexWrap: 'wrap',
  },
  // Reusable Card Wrapper for handling image zoom
  cardWrapper: {
    position: 'relative',
    borderRadius: '10px',
    overflow: 'hidden',
    height: '290px',
    background: '#f5f5f5',
    boxShadow: '0 4px 15px rgba(0,0,0,0.03)',
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
  },
  // Rich Text Gradient Overlay
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background: 'linear-gradient(to top, rgba(0,0,0,0.7) 10%, rgba(0,0,0,0.1) 70%)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-end',
    padding: '25px',
    boxSizing: 'border-box',
  },
  badge: {
    background: '#195c5b', // Main Brand Teal Color
    color: '#fff',
    alignSelf: 'flex-start',
    padding: '3px 10px',
    fontSize: '11px',
    fontWeight: '700',
    borderRadius: '3px',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    marginBottom: '8px',
  },
  cardTitle: {
    color: '#fff',
    fontSize: '22px',
    fontWeight: '800',
    margin: '0 0 5px 0',
    letterSpacing: '-0.3px',
  },
  cardLink: {
    color: '#f5f5f5',
    fontSize: '14px',
    fontWeight: '600',
    textDecoration: 'none',
    opacity: 0.85,
    transition: 'all 0.3s ease',
  },
};

export default Imgpart;