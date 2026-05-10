import React, { useEffect, useState } from 'react';
import { db } from '../firebase/config';
import { collection, getDocs, deleteDoc, doc } from 'firebase/firestore';
import CarList from '../view/adminview/CarList';

const Admin = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);
    try {
      const snap = await getDocs(collection(db, "cars"));
      setCars(snap.docs.map(doc => ({ ...doc.data(), id: doc.id })));
    } catch (error) {
      console.error("Error fetching inventory:", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to remove this asset from the vault?")) {
      await deleteDoc(doc(db, "cars", id));
      setCars(cars.filter(c => c.id !== id));
    }
  };

  // Calculate quick stats for the dashboard
  const totalValue = cars.reduce((acc, car) => acc + (Number(car.price) || 0), 0);
  const avgCondition = cars.length 
    ? (cars.reduce((acc, car) => acc + (Number(car.condition) || 0), 0) / cars.length).toFixed(1) 
    : 0;

  return (
    <div style={container}>
      {/* Admin Hero / Stats Section */}
      <header style={headerStyle}>
        <div>
          <h1 style={titleStyle}>Vault Management</h1>
          <p style={subtitleStyle}>Command center for your luxury automotive fleet.</p>
        </div>
        <button onClick={fetchData} style={refreshBtn}>
          {loading ? '🔄 Scanning...' : 'Refresh Data'}
        </button>
      </header>

      <div style={statsRow}>
        <div style={statCard}>
          <span style={statLabel}>Total Units</span>
          <span style={statValue}>{cars.length}</span>
        </div>
        <div style={statCard}>
          <span style={statLabel}>Portfolio Value</span>
          <span style={{...statValue, color: '#3498db'}}>${totalValue.toLocaleString()}</span>
        </div>
        <div style={statCard}>
          <span style={statLabel}>Avg. Condition</span>
          <span style={statValue}>⭐ {avgCondition}</span>
        </div>
      </div>

      <hr style={divider} />

      {/* Main Content */}
      <section style={contentSection}>
        {loading ? (
          <div style={loadingWrapper}>
            <div style={spinner}></div>
            <p>Accessing Encrypted Inventory...</p>
          </div>
        ) : cars.length > 0 ? (
          <CarList cars={cars} onDelete={handleDelete} />
        ) : (
          <div style={emptyState}>
            <p>No vehicles found in the vault.</p>
          </div>
        )}
      </section>
    </div>
  );
};

// --- Dashboard Styles ---

const container = {
  maxWidth: '1200px',
  margin: '0 auto',
  padding: '60px 20px',
  animation: 'fadeIn 0.5s ease-in'
};

const headerStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '40px',
  flexWrap: 'wrap',
  gap: '20px'
};

const titleStyle = { 
  color: '#fff', 
  fontSize: '2.2rem', 
  fontWeight: '800', 
  margin: 0 
};

const subtitleStyle = { 
  color: '#6b7280', 
  margin: '5px 0 0 0' 
};

const refreshBtn = {
  backgroundColor: 'rgba(52, 152, 219, 0.1)',
  color: '#3498db',
  border: '1px solid rgba(52, 152, 219, 0.3)',
  padding: '10px 20px',
  borderRadius: '8px',
  cursor: 'pointer',
  fontWeight: '600',
  fontSize: '0.9rem'
};

const statsRow = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
  gap: '20px',
  marginBottom: '40px'
};

const statCard = {
  backgroundColor: '#16171d',
  padding: '24px',
  borderRadius: '16px',
  border: '1px solid #2e303a',
};

const statLabel = {
  display: 'block',
  color: '#6b7280',
  fontSize: '0.75rem',
  textTransform: 'uppercase',
  fontWeight: '700',
  marginBottom: '8px'
};

const statValue = {
  color: '#fff',
  fontSize: '1.5rem',
  fontWeight: '800'
};

const divider = {
  border: 'none',
  borderTop: '1px solid #2e303a',
  marginBottom: '40px'
};

const contentSection = {
  minHeight: '300px'
};

const loadingWrapper = {
  textAlign: 'center',
  color: '#3498db',
  padding: '50px'
};

const spinner = {
  width: '30px',
  height: '30px',
  border: '3px solid rgba(52, 152, 219, 0.2)',
  borderTop: '3px solid #3498db',
  borderRadius: '50%',
  margin: '0 auto 15px',
  animation: 'spin 1s linear infinite'
};

const emptyState = {
  textAlign: 'center',
  color: '#4b5563',
  padding: '100px',
  backgroundColor: '#16171d',
  borderRadius: '20px',
  border: '2px dashed #2e303a'
};

export default Admin;