import React from 'react';
import { FaCaretDown } from "react-icons/fa";
import { Link } from 'react-router-dom';

export const Menubar = () => {
    return (
        <div style={styles.menuContainer} className='menuu'>
            {/* Left Menu Section */}
            <div>
                <ul style={styles.menuList} className='menubarmain'>
                    <li style={styles.menuItem}>Shop <FaCaretDown style={styles.caret} /></li>

                    {/* --- MEGA MENU START --- */}
                    <li style={styles.megaMenuTrigger} className="mega-trigger">
                        Mega Menu <FaCaretDown style={styles.caret} />

                        {/* Hidden Mega Menu Dropdown Box */}
                        <div style={styles.megaMenuDropdown} className="mega-dropdown">
                            <div style={styles.megaGrid}>

                                {/* Column 1 */}
                                <div style={styles.megaColumn}>
                                    <h4 style={styles.columnHeading}>Men's Collection</h4>
                                    <ul style={styles.columnList}>
                                        <li><Link to="/shop" style={styles.columnLink}>T-Shirts & Polos</Link></li>
                                        <li><Link to="/shop" style={styles.columnLink}>Shirts</Link></li>
                                        <li><Link to="/shop" style={styles.columnLink}>Denim & Jeans</Link></li>
                                        <li><Link to="/shop" style={styles.columnLink}>Jackets</Link></li>
                                    </ul>
                                </div>

                                {/* Column 2 */}
                                <div style={styles.megaColumn}>
                                    <h4 style={styles.columnHeading}>Women's Wear</h4>
                                    <ul style={styles.columnList}>
                                        <li><Link to="/shop" style={styles.columnLink}>Dresses</Link></li>
                                        <li><Link to="/shop" style={styles.columnLink}>Tops & Tees</Link></li>
                                        <li><Link to="/shop" style={styles.columnLink}>Ethnic Wear</Link></li>
                                        <li><Link to="/shop" style={styles.columnLink}>Winter Wear</Link></li>
                                    </ul>
                                </div>

                                {/* Column 3 */}
                                <div style={styles.megaColumn}>
                                    <h4 style={styles.columnHeading}>Accessories</h4>
                                    <ul style={styles.columnList}>
                                        <li><Link to="/shop" style={styles.columnLink}>Watches</Link></li>
                                        <li><Link to="/shop" style={styles.columnLink}>Bags & Wallets</Link></li>
                                        <li><Link to="/shop" style={styles.columnLink}>Sunglasses</Link></li>
                                        <li><Link to="/shop" style={styles.columnLink}>Footwear</Link></li>
                                    </ul>
                                </div>

                                {/* Column 4: Unique Promo Card Banner */}
                                <div style={styles.promoCard}>
                                    <h5 style={styles.promoTitle}>New Season</h5>
                                    <p style={styles.promoText}>Get up to 50% off on premium collections.</p>
                                    <Link to="/shop">
                                        <button style={styles.promoBtn}>Shop Now</button>
                                    </Link>
                                </div>

                            </div>
                        </div>
                    </li>
                    {/* --- MEGA MENU END --- */}

                    <li style={styles.menuItem}>Dropdown <FaCaretDown style={styles.caret} /></li>
                    <li style={styles.menuItem}>Demos <FaCaretDown style={styles.caret} /></li>
                    <li style={styles.menuItem}>Sales <FaCaretDown style={styles.caret} /></li>
                </ul>
            </div>

            {/* Right Menu Section */}
            <div>
                <ul style={styles.menuList} className='menubarsecond'>
                    <li style={styles.menuItem}><Link to="/learn" style={{ color: 'inherit', textDecoration: 'none' }}>Aboutus</Link></li>
                    <li style={styles.menuItem}>FAQ</li>
                    <li style={styles.menuItem}>
                        <Link to="/contact" style={{ color: 'inherit', textDecoration: 'none' }}>Contact</Link>
                    </li>
                    <li style={styles.menuItem}>Blog</li>
                </ul>
            </div>
        </div>
    );
};

// Pure Component Custom CSS inline object
const styles = {
    menuContainer: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '0 50px',
        background: '#fff',
        fontFamily: 'Jost, sans-serif',
        position: 'relative', // Zaroori hai taaki mega menu sahi jagah khule
    },
    menuList: {
        display: 'flex',
        listStyle: 'none',
        margin: 0,
        padding: 0,
        gap: '20px',
    },
    menuItem: {
        margin: '-20px 0',
        fontSize: '16px',
        fontWeight: '500',
        color: '#212020',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        gap: '5px',
        transition: 'color 0.3s ease',
    },
    caret: {
        fontSize: '12px',
        color: '#666',
    },
    // Mega Menu Trigger Button (Parent Li)
    megaMenuTrigger: {
        padding: '15px 0',
        fontSize: '16px',
        fontWeight: '500',
        color: '#212020',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        gap: '5px',
    },
    // The actual full-width Box
    megaMenuDropdown: {
        position: 'absolute',
        top: '100%',
        left: '50px',
        right: '50px',
        background: '#f5f5f5', // Light gray color preference
        boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
        borderRadius: '0 0 12px 12px',
        padding: '30px',
        zIndex: 999,
        borderTop: '3px solid #195c5b', // Main Teal Color top accent line
    },
    megaGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '20px',
    },
    megaColumn: {
        display: 'flex',
        flexDirection: 'column',
    },
    columnHeading: {
        fontSize: '16px',
        fontWeight: '700',
        color: '#195c5b', // Main Teal Color
        marginBottom: '15px',
        borderBottom: '1px solid #e0e0e0',
        paddingBottom: '5px',
    },
    columnList: {
        listStyle: 'none',
        padding: 0,
        margin: 0,
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
    },
    columnLink: {
        textDecoration: 'none',
        color: '#444',
        fontSize: '14px',
        transition: 'padding-left 0.2s, color 0.2s',
    },
    // Right-most Promotion Box style
    promoCard: {
        background: '#195c5b', // Main Teal Color
        padding: '20px',
        borderRadius: '8px',
        color: '#fff',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'flex-start',
    },
    promoTitle: {
        fontSize: '18px',
        fontWeight: '700',
        margin: '0 0 5px 0',
    },
    promoText: {
        fontSize: '13px',
        margin: '0 0 15px 0',
        opacity: 0.9,
    },
    promoBtn: {
        background: '#f5f5f5', // Light grey color
        color: '#195c5b',
        border: 'none',
        padding: '8px 16px',
        fontSize: '13px',
        fontWeight: '600',
        borderRadius: '4px',
        cursor: 'pointer',
    },
    menubarsecond: {
        margin: '0px'
    }
};