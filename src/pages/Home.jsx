import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div style={container}>
      {/* Decorative Gradient Glow */}
      <div style={glowEffect}></div>

      <main style={heroContent}>
        <div style={badge}>ESTABLISHED 2026</div>
        
        <h1 style={{ ...mainTitle, fontSize: isMobile ? '2.8rem' : '4.5rem' }}>
          Redefining <br />
          <span style={gradientText}>Modern Velocity</span>
        </h1>

        <p style={{ ...description, fontSize: isMobile ? '1rem' : '1.1rem' }}>
          Welcome to the private vault of LuxeMotors. A specialized interface designed 
          for the meticulous management of high-performance automotive assets.
        </p>

        <div style={{ ...ctaWrapper, flexDirection: isMobile ? 'column' : 'row' }}>
          <Link to="/admin" style={primaryBtn}>
            Inventory Access
          </Link>
          <Link to="/create" style={secondaryBtn}>
            Register Asset
          </Link>
        </div>
      </main>

      {/* Showroom Stats Section - Makes it look professional, not just a taxi app */}
      <section style={{ ...statsSection, flexDirection: isMobile ? 'column' : 'row' }}>
        <div style={statItem}>
          <span style={statValue}>0.1s</span>
          <span style={statLabel}>Real-time Sync</span>
        </div>
        <div style={divider}></div>
        <div style={statItem}>
          <span style={statValue}>256-bit</span>
          <span style={statLabel}>Asset Security</span>
        </div>
        <div style={divider}></div>
        <div style={statItem}>
          <span style={statValue}>UHD</span>
          <span style={statLabel}>Fleet Display</span>
        </div>
      </section>
    </div>
  );
};

// --- Modern Styles ---

const container = {
  position: 'relative',
  minHeight: '90vh',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '40px 20px',
  overflow: 'hidden'
};

const glowEffect = {
  position: 'absolute',
  top: '20%',
  left: '50%',
  transform: 'translateX(-50%)',
  width: '400px',
  height: '400px',
  background: 'radial-gradient(circle, rgba(52, 152, 219, 0.15) 0%, rgba(8, 6, 13, 0) 70%)',
  zIndex: -1,
  filter: 'blur(40px)'
};

const heroContent = {
  textAlign: 'center',
  maxWidth: '900px',
  marginBottom: '60px'
};

const badge = {
  color: '#3498db',
  fontSize: '0.75rem',
  fontWeight: '800',
  letterSpacing: '3px',
  marginBottom: '20px',
  textTransform: 'uppercase'
};

const mainTitle = {
  color: '#fff',
  fontWeight: '900',
  lineHeight: '1',
  margin: '0 0 24px 0',
  letterSpacing: '-1px'
};

const gradientText = {
  background: 'linear-gradient(90deg, #3498db, #5dade2)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
};

const description = {
  color: '#9ca3af',
  maxWidth: '650px',
  margin: '0 auto 40px',
  lineHeight: '1.8',
  fontWeight: '400'
};

const ctaWrapper = {
  display: 'flex',
  gap: '15px',
  justifyContent: 'center',
  alignItems: 'center'
};

const primaryBtn = {
  backgroundColor: '#3498db',
  color: '#fff',
  padding: '16px 40px',
  borderRadius: '4px', // Squared corners look more "Luxe/Premium"
  textDecoration: 'none',
  fontWeight: '700',
  fontSize: '1rem',
  transition: 'transform 0.2s',
  border: '1px solid #3498db'
};

const secondaryBtn = {
  backgroundColor: 'transparent',
  color: '#fff',
  padding: '16px 40px',
  borderRadius: '4px',
  textDecoration: 'none',
  fontWeight: '700',
  fontSize: '1rem',
  border: '1px solid #2e303a'
};

const statsSection = {
  display: 'flex',
  alignItems: 'center',
  gap: '40px',
  padding: '30px',
  borderTop: '1px solid #16171d',
  width: '100%',
  maxWidth: '800px',
  justifyContent: 'center'
};

const statItem = {
  textAlign: 'center'
};

const statValue = {
  display: 'block',
  color: '#fff',
  fontSize: '1.4rem',
  fontWeight: '800'
};

const statLabel = {
  color: '#4b5563',
  fontSize: '0.7rem',
  textTransform: 'uppercase',
  letterSpacing: '1px'
};

const divider = {
  width: '1px',
  height: '30px',
  backgroundColor: '#2e303a',
  display: window.innerWidth < 768 ? 'none' : 'block'
};

export default Home;