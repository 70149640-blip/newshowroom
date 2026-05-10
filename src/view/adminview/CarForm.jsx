import React from 'react';

const CarForm = ({ formData, setFormData, onSubmit, title }) => (
  <div style={formWrapper}>
    {title && <h2 style={formTitle}>{title}</h2>}
    
    <form onSubmit={onSubmit} style={formLayout}>
      {/* Model Input */}
      <div style={inputGroup}>
        <label style={labelStyle}>Vehicle Model / Designation</label>
        <input 
          style={inputStyle} 
          type="text" 
          placeholder="e.g. Aventador SVJ"
          value={formData.model} 
          onChange={(e) => setFormData({...formData, model: e.target.value})} 
          required 
        />
      </div>

      <div style={row}>
        {/* Condition Input */}
        <div style={{ ...inputGroup, flex: 1 }}>
          <label style={labelStyle}>Condition Grade</label>
          <input 
            style={inputStyle} 
            type="number" 
            min="1"
            max="10"
            placeholder="1-10"
            value={formData.condition} 
            onChange={(e) => setFormData({...formData, condition: e.target.value})} 
            required 
          />
        </div>

        {/* Price Input */}
        <div style={{ ...inputGroup, flex: 2 }}>
          <label style={labelStyle}>Market Valuation (USD)</label>
          <div style={priceContainer}>
            <span style={currencyPrefix}>$</span>
            <input 
              style={{ ...inputStyle, paddingLeft: '35px' }} 
              type="number" 
              placeholder="0.00"
              value={formData.price} 
              onChange={(e) => setFormData({...formData, price: e.target.value})} 
              required 
            />
          </div>
        </div>
      </div>

      <button type="submit" style={submitBtn}>
        Confirm & Sync to Vault
      </button>
    </form>
  </div>
);

// --- Form Aesthetics ---

const formWrapper = {
  width: '100%',
  animation: 'fadeIn 0.5s ease'
};

const formTitle = { 
  color: '#fff', 
  textAlign: 'left', 
  fontSize: '1.2rem', 
  fontWeight: '700',
  marginBottom: '25px',
  letterSpacing: '-0.5px',
  borderLeft: '4px solid #3498db',
  paddingLeft: '15px'
};

const formLayout = { 
  display: 'flex', 
  flexDirection: 'column', 
  gap: '24px' 
};

const row = {
  display: 'flex',
  gap: '15px',
  width: '100%'
};

const inputGroup = { 
  display: 'flex', 
  flexDirection: 'column', 
  gap: '10px' 
};

const labelStyle = { 
  color: '#6b7280', 
  fontSize: '0.7rem', 
  textTransform: 'uppercase', 
  fontWeight: '800',
  letterSpacing: '1px'
};

const priceContainer = {
  position: 'relative',
  display: 'flex',
  alignItems: 'center'
};

const currencyPrefix = {
  position: 'absolute',
  left: '15px',
  color: '#3498db',
  fontWeight: 'bold',
  fontSize: '0.9rem'
};

const inputStyle = { 
  width: '100%',
  padding: '14px', 
  background: '#08060d', // Darker background for depth
  border: '1px solid #2e303a', 
  borderRadius: '4px', 
  color: '#fff',
  fontSize: '0.95rem',
  outline: 'none',
  transition: 'border-color 0.2s, box-shadow 0.2s',
};

const submitBtn = { 
  padding: '16px', 
  background: '#3498db', 
  color: '#fff', 
  border: 'none', 
  borderRadius: '4px', 
  fontWeight: '800', 
  fontSize: '0.9rem',
  textTransform: 'uppercase',
  letterSpacing: '2px',
  cursor: 'pointer', 
  marginTop: '10px',
  transition: 'background 0.3s'
};

export default CarForm;