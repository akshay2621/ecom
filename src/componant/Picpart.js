import React from 'react';
import { IoCheckmarkDoneCircle } from "react-icons/io5";
import { FaStar } from "react-icons/fa";

// Best matching luxury background image link
import bgImage from '../image/item-6.webp'; 

const Picpart = () => {
  const testimonials = [
    {
      id: 1,
      name: "charlibaltimore",
      role: "Verified Buyer",
      review: "I've purchased hundreds of files over the past 7 years. But there is nothing close to this support and professionalism. Simple, useful and modern!"
    },
    {
      id: 2,
      name: "alex_vance",
      role: "Store Owner",
      review: "Not only is the design absolutely stunning and clean, but the performance is top-notch. My customers love the smooth shopping experience."
    },
    {
      id: 3,
      name: "sophia_design",
      role: "Power User",
      review: "Remarkable code quality and stellar response time. The customizability of the modules allowed me to launch my store in record time. Highly recommended!"
    }
  ];

  const containerStyle = {
    ...styles.parallaxContainer,
    backgroundImage: `linear-gradient(rgba(10, 40, 39, 0.55), rgba(10, 40, 39, 0.75)), url(${bgImage})`,
  };

  return (
    <div className="parallax-container" style={containerStyle}>
      
      <div style={styles.headingArea}>
        <hr style={styles.line}></hr>
        <h2 style={styles.sectionTitle}>What Our Customers Say</h2>
      </div>

      <div style={styles.cardsContainer} className="reviews-grid">
        {testimonials.map((item) => (
          <div key={item.id} style={styles.card} className="luxury-testimonial-card">
            
            <div style={styles.cardHeader}>
              <IoCheckmarkDoneCircle style={styles.checkIcon} className="check-icon-animate" />
              <div style={styles.starsWrapper}>
                {[...Array(5)].map((_, i) => <FaStar key={i} style={styles.star} />)}
              </div>
            </div>

            <p style={styles.reviewText}>"{item.review}"</p>
            
            <div style={styles.cardDivider}></div>

            <div style={styles.userInfo}>
              <span style={styles.userName}>- {item.name}</span>
              <span style={styles.userRole}>{item.role}</span>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};

const styles = {
  parallaxContainer: {
    padding: '140px 20px',
    backgroundSize: 'cover',
    backgroundPosition: 'center center',
    backgroundRepeat: 'no-repeat',
    backgroundAttachment: 'fixed',
    imageRendering: 'high-quality', // Forces browser to render background with best quality
    fontFamily: 'Jost, sans-serif',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '650px',
  },
  headingArea: {
    textAlign: 'center',
    marginBottom: '40px',
  },
  line: {
    width: '45px',
    height: '4px',
    background: '#fff',
    border: 'none',
    margin: '0 auto 15px auto',
  },
  sectionTitle: {
    fontSize: '38px',
    fontWeight: '800',
    color: '#fff',
    letterSpacing: '-0.5px',
    textShadow: '0 4px 15px rgba(0,0,0,0.3)',
  },
  cardsContainer: {
    display: 'flex',
    justifyContent: 'center',
    gap: '30px',
    maxWidth: '1200px',
    width: '100%',
    flexWrap: 'wrap',
  },
  card: {
    width: '340px',
    backgroundColor: 'rgba(245, 245, 245, 1)', 
    padding: '40px 30px',
    borderRadius: '16px', // Rounded corners for premium feel
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.15)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    border: '1px solid rgba(255, 255, 255, 0.8)',
    backdropFilter: 'blur(10px)', // Glassmorphism undertone
    boxSizing: 'border-box',
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '25px',
  },
  checkIcon: {
    fontSize: '42px',
    color: '#195c5b',
  },
  starsWrapper: {
    display: 'flex',
    gap: '3px',
  },
  star: {
    color: '#ffb400',
    fontSize: '14px',
  },
  reviewText: {
    fontSize: '15px',
    lineHeight: '1.75',
    color: '#2d3748',
    fontStyle: 'italic',
    margin: '0 0 25px 0',
  },
  cardDivider: {
    height: '1px',
    background: '#edf2f7',
    width: '100%',
    marginBottom: '20px',
  },
  userInfo: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  userName: {
    fontWeight: '700',
    color: '#1a202c',
    fontSize: '15px',
  },
  userRole: {
    fontSize: '12px',
    color: '#718096',
    marginTop: '3px',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
};

export default Picpart;