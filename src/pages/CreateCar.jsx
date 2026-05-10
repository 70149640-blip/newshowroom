import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { db } from '../firebase/config';
import { collection, addDoc } from 'firebase/firestore';
import CarForm from '../view/adminview/CarForm';

const CreateCar = () => {
  const [formData, setFormData] = useState({ model: '', condition: '', price: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await addDoc(collection(db, "cars"), { 
        ...formData, 
        price: Number(formData.price),
        condition: Number(formData.condition),
        timestamp: new Date() 
      });
      navigate('/admin');
    } catch (error) {
      console.error("Acquisition failed:", error);
      setIsSubmitting(false);
    }
  };

  return (
    <div style={pageWrapper}>
      <header style={header}>
        <h1 style={title}>Asset Acquisition</h1>
        <p style={subtitle}>Enter specifications to register a new vehicle into the showroom vault.</p>
      </header>

      <div style={container}>
        {/* Progress Tracker (Visual only, to look professional) */}
        <div style={stepper}>
          <div style={stepActive}>1. Details</div>
          <div style={line}></div>
          <div style={stepInactive}>2. Verify</div>
          <div style={line}></div>
          <div style={stepInactive}>3. Vault</div>
        </div>

        <div style={formCard}>
          <CarForm 
            title={isSubmitting ? "Processing..." : "Vehicle Specifications"} 
            formData={formData} 
            setFormData={setFormData} 
            onSubmit={handleSubmit} 
          />
          
          <div style={infoFooter}>
            🔒 This asset will be encrypted and synced to the global ledger.
          </div>
        </div>

        <button onClick={() => navigate('/admin')} style={backLink}>
          Cancel and return to dashboard
        </button>
      </div>
    </div>
  );
};

// --- Acquisition Page Styles ---

const pageWrapper = {
  minHeight: '90vh',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  padding: '60px 20px',
  animation: 'fadeIn 0.6s ease-out'
};

const header = {
  textAlign: 'center',
  marginBottom: '40px'
};

const title = {
  color: '#fff',
  fontSize: '2.5rem',
  fontWeight: '800',
  margin: '0 0 10px 0'
};

const subtitle = {
  color: '#6b7280',
  maxWidth: '500px',
  margin: '0 auto'
};

const container = {
  width: '100%',
  maxWidth: '550px'
};

const stepper = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '15px',
  marginBottom: '30px'
};

const stepActive = {
  color: '#3498db',
  fontSize: '0.8rem',
  fontWeight: '800',
  textTransform: 'uppercase',
  letterSpacing: '1px'
};

const stepInactive = {
  color: '#2e303a',
  fontSize: '0.8rem',
  fontWeight: '800',
  textTransform: 'uppercase',
  letterSpacing: '1px'
};

const line = {
  width: '30px',
  height: '1px',
  backgroundColor: '#2e303a'
};

const formCard = {
  backgroundColor: '#1f2028',
  padding: '40px',
  borderRadius: '12px', // Consistency with modern car brands
  border: '1px solid #2e303a',
  boxShadow: '0 20px 40px rgba(0,0,0,0.4)'
};

const infoFooter = {
  marginTop: '25px',
  paddingTop: '20px',
  borderTop: '1px solid #2e303a',
  color: '#4b5563',
  fontSize: '0.75rem',
  textAlign: 'center'
};

const backLink = {
  display: 'block',
  width: '100%',
  textAlign: 'center',
  background: 'none',
  border: 'none',
  color: '#6b7280',
  marginTop: '25px',
  cursor: 'pointer',
  fontSize: '0.9rem',
  textDecoration: 'underline'
};

export default CreateCar;