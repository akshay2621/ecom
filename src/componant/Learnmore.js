import React from 'react';
import { Link } from 'react-router-dom';

const Learnmore = () => {
  return (
    <div style={styles.container}>
      {/* Hero Section */}
      <div style={styles.heroSection}>
        <hr style={styles.line}></hr>
        <h1 style={styles.title}>About Our Journey</h1>
        <p style={styles.subtitle}>
          We believe in premium quality products, starting at just $5. Crafting modern essentials for your lifestyle.
        </p>
      </div>

      {/* Grid Features Section */}
      <div style={styles.gridSection}>
        <div style={styles.card}>
          <span style={styles.icon}>✨</span>
          <h3 style={styles.cardTitle}>Premium Quality</h3>
          <p style={styles.cardText}>Every material is handpicked to meet global retail standards without heavy price tags.</p>
        </div>

        <div style={styles.card}>
          <span style={styles.icon}>🌱</span>
          <h3 style={styles.cardTitle}>Sustainability</h3>
          <p style={styles.cardText}>Our collections focus on eco-friendly packaging and ethical sourcing at every step.</p>
        </div>

        <div style={styles.card}>
          <span style={styles.icon}>🚚</span>
          <h3 style={styles.cardTitle}>Fast Delivery</h3>
          <p style={styles.cardText}>Get your new collections delivered straight to your doorstep safely with seamless tracking.</p>
        </div>
      </div>

      {/* Story Text Part */}
      <div style={styles.storySection}>
        <h2 style={styles.sectionHeading}>Why Choose Akshay E-Com?</h2>
        <p style={styles.storyText}>
          Founded with a clear vision, we bridge the gap between high-end designs and budget-friendly pricing. 
          Our newly launched collections represent the perfect harmony of aesthetics and day-to-day functionality. 
          Thank you for choosing us to upgrade your style!
        </p>

        {/* Action Button to go back to Home/Shop */}
        <div style={styles.btnWrapper}>
          <Link to="/">
            <button style={styles.backBtn}>Back To Shopping</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

// Inline CSS Styles (Aapke app ke current layout aur teal color #195c5b se matched)
const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '60px 20px',
    fontFamily: 'Jost, sans-serif',
    color: '#212020',
  },
  heroSection: {
    textAlign: 'center',
    marginBottom: '50px',
  },
  line: {
    width: '60px',
    height: '5px',
    background: '#195c5b',
    border: 'none',
    margin: '0 auto 20px auto',
  },
  title: {
    fontSize: '50px',
    fontWeight: '900',
    marginBottom: '15px',
  },
  subtitle: {
    fontSize: '18px',
    color: '#666',
    maxWidth: '600px',
    margin: '0 auto',
    lineHeight: '1.6',
  },
  gridSection: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '30px',
    marginBottom: '60px',
    marginTop: '40px',
  },
  card: {
    background: '#f9f9f9',
    padding: '30px',
    borderRadius: '8px',
    textAlign: 'center',
    boxShadow: '0 4px 6px rgba(0,0,0,0.02)',
    transition: 'transform 0.3s ease',
  },
  icon: {
    fontSize: '40px',
    display: 'block',
    marginBottom: '15px',
  },
  cardTitle: {
    fontSize: '22px',
    fontWeight: '700',
    color: '#195c5b',
    marginBottom: '10px',
  },
  cardText: {
    fontSize: '15px',
    color: '#555',
    lineHeight: '1.5',
  },
  storySection: {
    textAlign: 'center',
    background: '#f4f6f6',
    padding: '40px 30px',
    borderRadius: '12px',
  },
  sectionHeading: {
    fontSize: '28px',
    fontWeight: '800',
    marginBottom: '15px',
  },
  storyText: {
    fontSize: '16px',
    color: '#444',
    maxWidth: '800px',
    margin: '0 auto',
    lineHeight: '1.8',
  },
  btnWrapper: {
    marginTop: '30px',
  },
  backBtn: {
    background: '#195c5b',
    color: '#fff',
    border: 'none',
    padding: '12px 30px',
    fontSize: '16px',
    fontWeight: '600',
    borderRadius: '4px',
    cursor: 'pointer',
    transition: 'background 0.3s ease',
  },
};

export default Learnmore;