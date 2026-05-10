import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const location = useLocation();

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth >= 768) setIsOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const navItemStyle = (path) => ({
    color: location.pathname === path ? '#3498db' : '#9ca3af',
    textDecoration: 'none',
    fontWeight: '600',
    fontSize: isMobile ? '1.5rem' : '1rem'
  });

  return (
    <nav style={navStyle}>
      <div style={containerStyle}>
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center' }}>
          <span style={{ fontSize: '1.5rem', marginRight: '8px' }}>🏎️</span>
          <span style={logoTextStyle}>LUXE<span style={{ color: '#3498db', fontWeight: '300' }}>MOTORS</span></span>
        </Link>

        {isMobile ? (
          <button onClick={() => setIsOpen(!isOpen)} style={hamburgerStyle}>
            {isOpen ? '✕' : '☰'}
          </button>
        ) : (
          <div style={linksContainer}>
            <Link to="/" style={navItemStyle('/')}>Showroom</Link>
            <Link to="/admin" style={navItemStyle('/admin')}>Inventory</Link>
            <Link to="/create" style={addBtnStyle}>+ Add Vehicle</Link>
          </div>
        )}
      </div>

      {/* Mobile Sidebar */}
      <div style={{ ...sidebarStyle, right: isOpen ? '0' : '-100%' }}>
        <Link to="/" style={navItemStyle('/')} onClick={() => setIsOpen(false)}>Showroom</Link>
        <Link to="/admin" style={navItemStyle('/admin')} onClick={() => setIsOpen(false)}>Inventory</Link>
        <Link to="/create" style={{...addBtnStyle, textAlign: 'center'}} onClick={() => setIsOpen(false)}>Add Vehicle</Link>
      </div>
      {isOpen && <div onClick={() => setIsOpen(false)} style={overlayStyle} />}
    </nav>
  );
};

// Styles
const navStyle = { height: '80px', background: '#16171d', borderBottom: '1px solid #2e303a', display: 'flex', alignItems: 'center', position: 'sticky', top: 0, zIndex: 1000 };
const containerStyle = { width: '100%', maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 20px' };
const logoTextStyle = { color: '#fff', fontSize: '1.2rem', fontWeight: '800', letterSpacing: '1px' };
const linksContainer = { display: 'flex', gap: '30px', alignItems: 'center' };
const addBtnStyle = { background: '#3498db', color: '#fff', padding: '10px 20px', borderRadius: '8px', textDecoration: 'none', fontWeight: 'bold' };
const hamburgerStyle = { background: 'none', border: 'none', color: '#3498db', fontSize: '1.8rem', cursor: 'pointer' };
const sidebarStyle = { position: 'fixed', top: 0, height: '100vh', width: '250px', background: '#08060d', zIndex: 1100, transition: '0.3s', display: 'flex', flexDirection: 'column', gap: '40px', padding: '100px 30px', borderLeft: '1px solid #2e303a' };
const overlayStyle = { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', zIndex: 1050 };

export default Navbar;