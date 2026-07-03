import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaClock } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you ${formData.name}! Your message has been sent successfully.`);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div style={styles.container}>
      {/* Upper Header Header */}
      <div style={styles.headerSection}>
        <hr style={styles.line}></hr>
        <h1 style={styles.title}>Get In Touch</h1>
        <p style={styles.subtitle}>Have any questions about our new collections? Drop us a message and we'll reply within 24 hours.</p>
      </div>

      {/* Main Contact Wrapper Box */}
      <div style={styles.boxWrapper}>
        
        {/* Left Side: Premium Info Card */}
        <div style={styles.infoCard}>
          <h2 style={styles.infoTitle}>Contact Information</h2>
          <p style={styles.infoText}>Fill out the form and our team will guide you through our premium retail premium services.</p>
          
          <div style={styles.infoList}>
            <div style={styles.infoItem}>
              <FaPhoneAlt style={styles.icon} />
              <span>+1 (555) 019-2834</span>
            </div>
            <div style={styles.infoItem}>
              <FaEnvelope style={styles.icon} />
              <span>support@akshayyecom.com</span>
            </div>
            <div style={styles.infoItem}>
              <FaMapMarkerAlt style={styles.icon} />
              <span>123 Luxury Suite, Fashion Block, NY</span>
            </div>
            <div style={styles.infoItem}>
              <FaClock style={styles.icon} />
              <span>Mon - Sat: 9:00 AM - 6:00 PM</span>
            </div>
          </div>
        </div>

        {/* Right Side: Minimalist Interactive Form */}
        <div style={styles.formCard}>
          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Your Name</label>
              <input 
                type="text" 
                required
                placeholder="Enter your full name"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                style={styles.input}
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Email Address</label>
              <input 
                type="email" 
                required
                placeholder="Enter your email address"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                style={styles.input}
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>How can we help?</label>
              <textarea 
                rows="4" 
                required
                placeholder="Type your message here..."
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                style={styles.textarea}
              />
            </div>

            <button type="submit" style={styles.submitBtn}>Send Message</button>
          </form>
        </div>

      </div>

      {/* Bottom Back Button */}
      <div style={styles.bottomNav}>
        <Link to="/" style={styles.backLink}>← Back To Shopping</Link>
      </div>
    </div>
  );
};

// Custom Styles tailored for your theme
const styles = {
  container: {
    maxWidth: '1100px',
    margin: '0 auto',
    padding: '50px 20px',
    fontFamily: 'Jost, sans-serif',
  },
  headerSection: {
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
  },
  subtitle: {
    fontSize: '16px',
    color: '#666',
    maxWidth: '600px',
    margin: '10px auto 0 auto',
    lineHeight: '1.5',
  },
  boxWrapper: {
    display: 'flex',
    background: '#fff',
    borderRadius: '12px',
    overflow: 'hidden',
    boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
    flexWrap: 'wrap', // Responsive mobile layout support
  },
  // Left Teal Card
  infoCard: {
    flex: '1 1 350px',
    background: '#195c5b',
    color: '#fff',
    padding: '40px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
  },
  infoTitle: {
    fontSize: '26px',
    fontWeight: '700',
    marginBottom: '15px',
  },
  infoText: {
    fontSize: '14px',
    opacity: 0.85,
    marginBottom: '35px',
    lineHeight: '1.6',
  },
  infoList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  infoItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
    fontSize: '15px',
  },
  icon: {
    fontSize: '18px',
    color: '#f5f5f5',
  },
  // Right Form Section
  formCard: {
    flex: '1.5 1 450px',
    padding: '40px',
    background: '#f5f5f5', // Secondary light gray preference
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  label: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#212020',
  },
  input: {
    padding: '12px 15px',
    border: '1px solid #ddd',
    borderRadius: '6px',
    fontSize: '14px',
    fontFamily: 'Jost, sans-serif',
    background: '#fff',
    outline: 'none',
    transition: 'border-color 0.3s',
  },
  textarea: {
    padding: '12px 15px',
    border: '1px solid #ddd',
    borderRadius: '6px',
    fontSize: '14px',
    fontFamily: 'Jost, sans-serif',
    background: '#fff',
    outline: 'none',
    resize: 'none',
  },
  submitBtn: {
    background: '#195c5b',
    color: '#fff',
    border: 'none',
    padding: '14px',
    fontSize: '16px',
    fontWeight: '600',
    borderRadius: '6px',
    cursor: 'pointer',
    transition: 'opacity 0.3s',
    marginTop: '10px',
  },
  bottomNav: {
    textAlign: 'center',
    marginTop: '30px',
  },
  backLink: {
    textDecoration: 'none',
    color: '#666',
    fontSize: '15px',
    fontWeight: '600',
  },
};

export default Contact;