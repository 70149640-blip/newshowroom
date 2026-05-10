import React from 'react';
import { Link } from 'react-router-dom';

const CarList = ({ cars, onDelete }) => {
  return (
    <div style={gridStyle}>
      {cars.map((car) => (
        <div key={car.id} style={cardStyle}>
          <div style={cardHeader}>
            {/* Safety Fix 1: Check if car.model exists, otherwise show 'Unnamed Asset' */}
            <h3 style={modelText}>{car.model || 'Unnamed Asset'}</h3>
            <div style={priceText}>
              ${car.price ? Number(car.price).toLocaleString() : '0'}
            </div>
          </div>

          <div style={statsContainer}>
            <div style={statBox}>
              <span style={statLabel}>Condition Grade</span>
              <div style={conditionWrapper}>
                <span style={getConditionStyle(car.condition)}>{car.condition || 'N/A'}</span>
                <span style={totalScale}>/10</span>
              </div>
            </div>
            <div style={statusBadge}>
              <span style={dot}></span> Available
            </div>
          </div>

          <div style={actionRow}>
            {/* Safety Fix 2: Ensure ID exists before creating the link */}
            {car.id ? (
              <Link to={`/car/${car.id}`} style={viewBtn}>
                Inspect
              </Link>
            ) : (
              <span style={{color: 'red', fontSize: '10px'}}>Missing ID</span>
            )}
            
            <div style={managementGroup}>
              <Link to={`/edit/${car.id}`} style={editBtn}>
                Edit
              </Link>
              <button onClick={() => onDelete(car.id)} style={deleteBtn}>
                ✕
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

// --- Helper Logic & Styles stay the same ---
const getConditionStyle = (rating) => ({
  color: rating >= 8 ? '#10b981' : rating >= 5 ? '#f59e0b' : '#ef4444',
  fontSize: '1.4rem',
  fontWeight: '900'
});

const gridStyle = { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '25px' };
const cardStyle = { backgroundColor: '#16171d', border: '1px solid #2e303a', borderRadius: '4px', padding: '24px', display: 'flex', flexDirection: 'column' };
const cardHeader = { display: 'flex', justifyContent: 'space-between', marginBottom: '20px' };
const modelText = { color: '#fff', fontSize: '1.1rem', fontWeight: '700', margin: 0 };
const priceText = { color: '#3498db', fontSize: '1rem', fontWeight: '800' };
const statsContainer = { backgroundColor: '#08060d', padding: '15px', borderRadius: '4px', marginBottom: '25px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' };
const statBox = { display: 'flex', flexDirection: 'column', gap: '4px' };
const statLabel = { color: '#4b5563', fontSize: '0.6rem', textTransform: 'uppercase' };
const conditionWrapper = { display: 'flex', alignItems: 'baseline', gap: '2px' };
const totalScale = { color: '#2e303a', fontSize: '0.7rem' };
const statusBadge = { fontSize: '0.65rem', color: '#9ca3af', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '6px' };
const dot = { width: '6px', height: '6px', backgroundColor: '#10b981', borderRadius: '50%' };
const actionRow = { display: 'flex', justifyContent: 'space-between', alignItems: 'center' };
const viewBtn = { backgroundColor: '#fff', color: '#08060d', padding: '10px 20px', borderRadius: '2px', textDecoration: 'none', fontSize: '0.75rem', fontWeight: '800' };
const managementGroup = { display: 'flex', gap: '8px' };
const editBtn = { backgroundColor: '#2e303a', color: '#fff', padding: '10px 15px', textDecoration: 'none', fontSize: '0.75rem' };
const deleteBtn = { backgroundColor: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', border: '1px solid #ef4444', padding: '10px 12px', cursor: 'pointer' };

export default CarList;