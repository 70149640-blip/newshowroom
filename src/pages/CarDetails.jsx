import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { db } from '../firebase/config';
import { doc, getDoc } from 'firebase/firestore';

const CarDetails = () => {
  const { id } = useParams(); // This must match the name in App.jsx path="/car/:id"
  const navigate = useNavigate();
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCar = async () => {
      if (!id) return;
      try {
        const docRef = doc(db, "cars", id);
        const docSnap = await getDoc(docRef);
        
        if (docSnap.exists()) {
          setCar(docSnap.data());
        } else {
          console.error("No such document found in Firestore!");
        }
      } catch (error) {
        console.error("Error fetching vehicle details:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCar();
  }, [id]);

  if (loading) return (
    <div style={loadingWrapper}>
      <p style={{ color: '#3498db' }}>Synchronizing Asset Profile...</p>
    </div>
  );

  if (!car) return (
    <div style={errorStyle}>
      <h2>Asset Not Found</h2>
      <p>The vehicle ID "{id}" does not exist in the vault.</p>
      <button onClick={() => navigate('/admin')} style={secondaryAction}>Return to Inventory</button>
    </div>
  );

  return (
    <div style={pageWrapper}>
      <div style={bgGlow}></div>
      <div style={detailCard}>
        <div style={header}>
          <div style={iconBox}>🏎️</div>
          <div style={titleArea}>
            <h1 style={modelTitle}>{car.model || 'Unknown Model'}</h1>
            <p style={vinNumber}>ASSET ID: {id?.toUpperCase()}</p>
          </div>
        </div>

        <div style={specGrid}>
          <div style={specItem}>
            <label style={specLabel}>Current Condition</label>
            <div style={specValue}>
              <span style={ratingText}>{car.condition || 0}</span>
              <span style={outOf}>/10</span>
            </div>
            <div style={progressBar}>
              <div style={{...progressFill, width: `${(car.condition || 0) * 10}%`}}></div>
            </div>
          </div>

          <div style={specItem}>
            <label style={specLabel}>Market Valuation</label>
            <div style={priceValue}>${Number(car.price || 0).toLocaleString()}</div>
            <div style={currencyTag}>USD • FIXED ASSET</div>
          </div>
        </div>

        <div style={metaInfo}>
          <div style={statusTag}>● VERIFIED INVENTORY</div>
          <p style={timestamp}>Registered to Showroom Vault via Secure Sync</p>
        </div>

        <div style={footerActions}>
          <Link to={`/edit/${id}`} style={primaryAction}>
            Enter Maintenance Mode
          </Link>
          <button onClick={() => navigate('/admin')} style={secondaryAction}>
            Return to Inventory List
          </button>
        </div>
      </div>
    </div>
  );
};

// --- Styles (Keep these as they are in your file) ---
const pageWrapper = { minHeight: '90vh', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '40px 20px', position: 'relative' };
const bgGlow = { position: 'absolute', width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(52, 152, 219, 0.08) 0%, transparent 70%)', zIndex: -1 };
const detailCard = { backgroundColor: 'rgba(31, 32, 40, 0.95)', backdropFilter: 'blur(20px)', border: '1px solid #2e303a', borderRadius: '4px', padding: '50px', width: '100%', maxWidth: '600px', boxShadow: '0 40px 100px rgba(0,0,0,0.6)' };
const header = { display: 'flex', alignItems: 'center', gap: '25px', marginBottom: '45px', borderBottom: '1px solid #2e303a', paddingBottom: '30px' };
const iconBox = { fontSize: '3rem', background: '#16171d', padding: '20px', borderRadius: '8px', border: '1px solid #2e303a' };
const titleArea = { textAlign: 'left' };
const modelTitle = { color: '#fff', fontSize: '2.4rem', margin: 0, fontWeight: '800' };
const vinNumber = { color: '#4b5563', fontSize: '0.7rem', letterSpacing: '2px', marginTop: '5px' };
const specGrid = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '30px', marginBottom: '40px' };
const specLabel = { color: '#9ca3af', fontSize: '0.7rem', textTransform: 'uppercase', fontWeight: '800', display: 'block', marginBottom: '15px' };
const specValue = { display: 'flex', alignItems: 'baseline', gap: '5px' };
const ratingText = { color: '#fff', fontSize: '2.5rem', fontWeight: '800' };
const outOf = { color: '#4b5563', fontSize: '1rem' };
const progressBar = { width: '100%', height: '4px', backgroundColor: '#16171d', marginTop: '10px' };
const progressFill = { height: '100%', backgroundColor: '#3498db' };
const priceValue = { color: '#3498db', fontSize: '2rem', fontWeight: '800' };
const currencyTag = { color: '#4b5563', fontSize: '0.65rem', marginTop: '5px' };
const metaInfo = { backgroundColor: '#16171d', padding: '20px', borderRadius: '8px', marginBottom: '40px' };
const statusTag = { color: '#10b981', fontSize: '0.75rem', fontWeight: '800', marginBottom: '8px' };
const timestamp = { color: '#4b5563', fontSize: '0.8rem', margin: 0 };
const footerActions = { display: 'flex', flexDirection: 'column', gap: '15px' };
const primaryAction = { backgroundColor: '#3498db', color: '#fff', padding: '18px', textAlign: 'center', textDecoration: 'none', fontWeight: '700' };
const secondaryAction = { background: 'none', border: '1px solid #2e303a', color: '#9ca3af', padding: '15px', cursor: 'pointer' };
const loadingWrapper = { display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh' };
const errorStyle = { textAlign: 'center', padding: '100px', color: '#ef4444' };

export default CarDetails;