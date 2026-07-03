import React from 'react';
import first from '../image/logo-1x.webp';
import { IoLocationSharp } from "react-icons/io5";
import { MdOutlineWifiCalling3 } from "react-icons/md";
import { HiOutlineMailOpen } from "react-icons/hi";

const Footer = () => {
  return (
    <footer style={styles.footerContainer}>
      <div style={styles.footerMain} className='footer-grid-section'>
        
        {/* Column 1: Brand Info */}
        <div style={styles.colOne} className='fo-one'>
          <img src={first} alt="Logo" style={styles.logo} />
          <div style={styles.contactInfo}>
            <p style={styles.infoText}>
              <IoLocationSharp style={styles.icon} /> 123 Main Str, London, UK
            </p>
            <p style={styles.infoText}>
              <MdOutlineWifiCalling3 style={styles.icon} /> 1.800.555.8899
            </p>
            <p style={styles.infoText}>
              <HiOutlineMailOpen style={styles.icon} /> Contact Us
            </p>
          </div>
        </div>

        {/* Column 2: About Us Links */}
        <div style={styles.column} className='fo-two'>
          <h5 style={styles.heading}>About Us</h5>
          <ul style={styles.linkList}>
            <li><a href="#about" style={styles.link}>About Us</a></li>
            <li><a href="#blog" style={styles.link}>Blog</a></li>
            <li><a href="#faq" style={styles.link}>FAQ</a></li>
            <li><a href="#privacy" style={styles.link}>Privacy Policy</a></li>
          </ul>
        </div>

        {/* Column 3: My Account Links */}
        <div style={styles.column} className='fo-two'>
          <h5 style={styles.heading}>My Account</h5>
          <ul style={styles.linkList}>
            <li><a href="#login" style={styles.link}>Login</a></li>
            <li><a href="#history" style={styles.link}>Order History</a></li>
            <li><a href="#affiliates" style={styles.link}>Affiliates</a></li>
            <li><a href="#newsletter" style={styles.link}>Newsletter</a></li>
          </ul>
        </div>

        {/* Column 4: Customer Service Links */}
        <div style={styles.column} className='fo-two'>
          <h5 style={styles.heading}>Customer Service</h5>
          <ul style={styles.linkList}>
            <li><a href="#contact" style={styles.link}>Contact Us</a></li>
            <li><a href="#locations" style={styles.link}>Store Locations</a></li>
            <li><a href="#brands" style={styles.link}>Our Brands</a></li>
            <li><a href="#sitemap" style={styles.link}>Site Map</a></li>
          </ul>
        </div>

      </div>

      {/* Modern Thin Divider */}
      <hr style={styles.divider} />

      {/* Bottom Bar: Copyright Note */}
      <div style={styles.bottomBar}>
        <p style={styles.copyright}>© 2026 YourBrand. All Rights Reserved.</p>
        <div style={styles.paymentIcons}>
          <span style={{ fontSize: '12px', color: '#718096' }}>Secure Payments</span>
        </div>
      </div>
    </footer>
  );
};

// Premium Theme Colors Mapping (#195c5b base theme)
const styles = {
  footerContainer: {
    backgroundColor: '#ffffff',
    borderTop: '1px solid #edf2f7',
    padding: '60px 0 30px 0',
    fontFamily: 'Jost, sans-serif',
  },
  footerMain: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px',
    display: 'flex',
    justifyContent: 'space-between',
    gap: '40px',
    flexWrap: 'wrap',
  },
  colOne: {
    flex: '1 1 250px',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  logo: {
    maxHeight: '45px',
    width: 'auto',
    alignSelf: 'flex-start',
  },
  contactInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  infoText: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    color: '#4a5568',
    fontSize: '14px',
    margin: 0,
  },
  icon: {
    color: '#195c5b', // Main Brand Teal Accent
    fontSize: '18px',
    flexShrink: 0,
  },
  column: {
    flex: '1 1 180px',
  },
  heading: {
    color: '#1a202c',
    fontSize: '16px',
    fontWeight: '700',
    marginBottom: '20px',
    letterSpacing: '-0.2px',
    position: 'relative',
  },
  linkList: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  link: {
    textDecoration: 'none',
    color: '#718096',
    fontSize: '14px',
    fontWeight: '500',
    transition: 'all 0.3s ease',
  },
  divider: {
    maxWidth: '1200px',
    border: 'none',
    height: '1px',
    backgroundColor: '#edf2f7',
    margin: '40px auto 20px auto',
    width: 'calc(100% - 40px)',
  },
  bottomBar: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '15px',
  },
  copyright: {
    margin: 0,
    color: '#a0aec0',
    fontSize: '13px',
  },
};

export default Footer;