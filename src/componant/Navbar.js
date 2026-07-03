import React, { useState } from 'react';
import '../App.css';
import logo from '../image/logo-1x.webp';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import InputGroup from 'react-bootstrap/InputGroup';
import { FaSearch } from "react-icons/fa";
import { FaCodeCompare, FaRegHeart, FaRegCircleUser, FaBagShopping } from "react-icons/fa6";

const Navbar = () => {
  const [searchQuery, setSearchQuery] = useState('');

  // Live Counter States (Inhe aap baad me Redux/Context se link kar sakte hain)
  const [wishlistCount] = useState(2);
  const [compareCount] = useState(0);
  const [cartTotal] = useState("₹0.00");

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      alert(`Searching for: ${searchQuery}`);
      // Yahan aap apni search redirection functionality add kar sakte hain
    }
  };

  return (
    <nav style={styles.navWrapper} className="premium-header-nav">
      <div style={styles.navContainer}>
        
        {/* Left Side: Brand Logo */}
        <div style={styles.logoArea}>
          <img src={logo} alt="Brand Logo" style={styles.logoImg} />
        </div>

        {/* Center: Perfect Capsule Search Bar Layout */}
        <form onSubmit={handleSearchSubmit} style={styles.searchForm}>
          <InputGroup style={styles.inputGroup}>
            <Form.Control
              type="text"
              placeholder="Search products, brands and more..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={styles.searchInput}
              className="navbar-search-input"
            />
            <Button type="submit" style={styles.searchButton} className="navbar-search-btn">
              <FaSearch style={{ fontSize: '14px' }} />
            </Button>
          </InputGroup>
        </form>

        {/* Right Side: Navigation Action Boxes */}
        <div style={styles.mainBox} className="nav-actions-wrapper">
          
          {/* 1. Account Action */}
          <div style={styles.navBox} className='nav-action-item'>
            <div style={styles.iconWrapper}>
              <FaRegCircleUser style={styles.navIcon} className="nav-icon-element" />
            </div>
            <div style={styles.textWrapper}>
              <span style={styles.titleText}>Account</span>
              <span style={styles.subText}>Login / Register</span>
            </div>
          </div>

          {/* 2. Wishlist Action with Badge */}
          <div style={styles.navBox} className='nav-action-item'>
            <div style={styles.iconWrapper}>
              <FaRegHeart style={styles.navIcon} className="nav-icon-element" />
              {wishlistCount > 0 && <span style={styles.badge}>{wishlistCount}</span>}
            </div>
            <div style={styles.textWrapper}>
              <span style={styles.titleText}>Wishlist</span>
              <span style={styles.subText}>Your Items</span>
            </div>
          </div>

          {/* 3. Compare Action with Badge */}
          <div style={styles.navBox} className='nav-action-item'>
            <div style={styles.iconWrapper}>
              <FaCodeCompare style={styles.navIcon} className="nav-icon-element" />
              {compareCount > 0 && <span style={styles.badge}>{compareCount}</span>}
            </div>
            <div style={styles.textWrapper}>
              <span style={styles.titleText}>Compare</span>
              <span style={styles.subText}>Products</span>
            </div>
          </div>

          {/* 4. Premium Shopping Cart */}
          <div style={styles.navBox} className='nav-action-item cart-action'>
            <div style={styles.iconWrapper}>
              <FaBagShopping style={{ ...styles.navIcon, color: '#195c5b' }} className="nav-icon-element" />
            </div>
            <div style={styles.textWrapper}>
              <span style={styles.titleText}>Your Cart</span>
              <span style={{ ...styles.subText, color: '#195c5b', fontWeight: '700' }}>{cartTotal}</span>
            </div>
          </div>

        </div>

      </div>
    </nav>
  );
};

// Premium Theme Layout Configuration (#195c5b)
const styles = {
  navWrapper: {
    width: '100%',
    backgroundColor: '#ffffff',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.04)',
    borderBottom: '1px solid #f0f0f0',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
    fontFamily: 'Jost, sans-serif',
  },
  navContainer: {
    maxWidth: '1300px',
    margin: '0 auto',
    padding: '15px 20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '30px',
  },
  logoArea: {
    display: 'flex',
    alignItems: 'center',
  },
  logoImg: {
    maxHeight: '40px',
    width: 'auto',
    cursor: 'pointer',
  },
  searchForm: {
    flex: '1',
    maxWidth: '550px',
    display: 'flex',
    alignItems: 'center',
  },
  inputGroup: {
    borderRadius: '30px', // Uniform Capsule Look
    overflow: 'hidden',
    border: '1.5px solid #195c5b',
    backgroundColor: '#ffffff',
    display: 'flex',
    width: '100%',
  },
  searchInput: {
    border: 'none',
    padding: '12px 20px',
    fontSize: '14px',
    outline: 'none',
    boxShadow: 'none',
    flex: '1',
    height: '44px',
  },
  searchButton: {
    backgroundColor: '#195c5b',
    border: 'none',
    padding: '0 25px',
    color: '#ffffff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '0px',
    height: '44px',
    cursor: 'pointer',
  },
  mainBox: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
  },
  navBox: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    cursor: 'pointer',
    padding: '6px 12px',
    borderRadius: '8px',
    transition: 'all 0.25s ease',
  },
  iconWrapper: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
  },
  navIcon: {
    fontSize: '24px',
    color: '#4a5568',
    transition: 'all 0.25s ease',
  },
  badge: {
    position: 'absolute',
    top: '-8px',
    right: '-10px',
    backgroundColor: '#195c5b',
    color: '#ffffff',
    fontSize: '10px',
    fontWeight: '700',
    width: '18px',
    height: '18px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textWrapper: {
    display: 'flex',
    flexDirection: 'column',
    lineHeight: '1.3',
  },
  titleText: {
    color: '#1a202c',
    fontSize: '14px',
    fontWeight: '700',
    letterSpacing: '-0.1px',
  },
  subText: {
    color: '#718096',
    fontSize: '11px',
    fontWeight: '500',
  },
};

export default Navbar;