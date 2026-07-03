import React from 'react';
import { Link } from 'react-router-dom';

const Shopnow = () => {
  // Dummy Products Data - Aapke collection ke hisab se
  const products = [
    {
      id: 1,
      name: "Minimalist Classic Tee",
      price: "$15.00",
      tag: "Best Seller",
      img: require("../image/armchair-01 (1).webp")
    },
    {
      id: 2,
      name: "Urban Linen Shirt",
      price: "$24.00",
      tag: "New",
      img: require("../image/living-room (3).webp")
    },
    {
      id: 3,
      name: "Comfort Fit Sweatshirt",
      price: "$29.00",
      tag: "Sale",
      img: require('../image/bathroom (3).webp')
    },
    {
      id: 4,
      name: "Premium Denim Jacket",
      price: "$45.00",
      tag: "Trending",
      img: require('../image/bedroom (3).webp')
    }
  ];

  return (
    <div style={styles.container}>
      {/* Header Area */}
      <div style={styles.header}>
        <hr style={styles.line}></hr>
        <h1 style={styles.title}>Shop Our New Collections</h1>
        <p style={styles.subtitle}>Premium styles, ethical sourcing, and unbeatable prices starting at just $5.</p>
      </div>

      {/* Product Grid */}
      <div style={styles.grid}>
        {products.map((product) => (
          <div key={product.id} style={styles.card} className="product-card">
            <div style={styles.imgWrapper}>
              <span style={styles.badge}>{product.tag}</span>
              <img src={product.img} alt={product.name} style={styles.image} />
              <div style={styles.overlay}>
                <button style={styles.quickView}>Quick View</button>
              </div>
            </div>
            
            <div style={styles.info}>
              <h3 style={styles.prodName}>{product.name}</h3>
              <p style={styles.prodPrice}>{product.price}</p>
              <button style={styles.addCartBtn}>Add To Cart</button>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Navigation */}
      <div style={styles.bottomNav}>
        <Link to="/">
          <button style={styles.backBtn}>← Back To Home</button>
        </Link>
      </div>
    </div>
  );
};

// Inline CSS Styles (Aapke project ke matching styles)
const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '40px 20px',
    fontFamily: 'Jost, sans-serif',
  },
  header: {
    textAlign: 'center',
    marginBottom: '40px',
  },
  line: {
    width: '50px',
    height: '5px',
    background: '#195c5b',
    border: 'none',
    margin: '0 auto 15px auto',
  },
  title: {
    fontSize: '42px',
    fontWeight: '900',
    color: '#212020',
    letterSpacing: '-0.5px',
  },
  subtitle: {
    fontSize: '16px',
    color: '#666',
    marginTop: '10px',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
    gap: '30px',
  },
  card: {
    background: '#fff',
    borderRadius: '8px',
    overflow: 'hidden',
    boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
    transition: 'transform 0.3s ease',
    border: '1px solid #f0f0f0',
  },
  imgWrapper: {
    position: 'relative',
    height: '320px',
    overflow: 'hidden',
    background: '#f5f5f5',
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'transform 0.5s ease',
  },
  badge: {
    position: 'absolute',
    top: '15px',
    left: '15px',
    background: '#195c5b',
    color: '#fff',
    padding: '4px 12px',
    fontSize: '12px',
    fontWeight: '600',
    borderRadius: '4px',
    zIndex: '2',
  },
  overlay: {
    position: 'absolute',
    top: '0',
    left: '0',
    width: '100%',
    height: '100%',
    background: 'rgba(25, 92, 91, 0.2)', // Light teal overlay
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    opacity: '0',
    transition: 'opacity 0.3s ease',
    cursor: 'pointer',
  },
  quickView: {
    background: '#fff',
    color: '#212020',
    border: 'none',
    padding: '10px 20px',
    fontWeight: '600',
    fontSize: '14px',
    borderRadius: '4px',
    boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
  },
  info: {
    padding: '20px',
    textAlign: 'center',
  },
  prodName: {
    fontSize: '18px',
    fontWeight: '700',
    color: '#212020',
    marginBottom: '8px',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
  prodPrice: {
    fontSize: '16px',
    color: '#195c5b',
    fontWeight: '600',
    marginBottom: '15px',
  },
  addCartBtn: {
    width: '100%',
    background: 'transparent',
    color: '#195c5b',
    border: '2px solid #195c5b',
    padding: '10px',
    fontSize: '14px',
    fontWeight: '600',
    borderRadius: '4px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  },
  bottomNav: {
    textAlign: 'center',
    marginTop: '50px',
  },
  backBtn: {
    background: 'none',
    border: 'none',
    color: '#666',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
  },
};

export default Shopnow;