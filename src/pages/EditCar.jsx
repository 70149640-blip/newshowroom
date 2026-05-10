import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { db } from '../firebase/config';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import CarForm from '../view/adminview/CarForm';

const EditCar = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({ model: '', condition: '', price: '' });

  useEffect(() => {
    const fetchCar = async () => {
      try {
        const docRef = doc(db, "cars", id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setFormData(docSnap.data());
        } else {
          navigate('/admin');
        }
        setLoading(false);
      } catch (error) {
        console.error("Access error:", error);
      }
    };
    fetchCar();
  }, [id, navigate]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const docRef = doc(db, "cars", id);
      await updateDoc(docRef, {
        model: formData.model,
        condition: Number(formData.condition),
        price: Number(formData.price)
      });
      navigate('/admin');
    } catch (error) {
      console.error("Update failed:", error);
    }
  };

  if (loading) return (
    <div style={loadingState}>
      <div style={pulseDot}></div>
      <p>Synchronizing with Vault...</p>
    </div>
  );

  return (
    <div style={pageWrapper}>
      <div style={editorContainer}>
        {/* Header with Reference ID */}
        <div style={header}>
          <span style={idBadge}>REF: {id.slice(0, 8).toUpperCase()}</span>
          <h2 style={title}>Modify Specifications</h2>
          <p style={subtitle}>Adjusting details for the selected automotive asset.</p>
        </div>

        <div style={formWrapper}>
          <CarForm 
            title="" // Title is handled by the custom header above
            formData={formData}
            setFormData={setFormData}
            onSubmit={handleUpdate}
          />
          
          <div style={actionRow}>
            <button onClick={() => navigate('/admin')} style={cancelBtn}>
              Cancel Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Modern Editor Styles ---

const pageWrapper = {
  display: 'flex',
  justifyContent: 'center',
  padding: '80px 20px',
  minHeight: '90vh',
  animation: 'fadeIn 0.4s ease-out'
};

const editorContainer = {
  width: '100%',
  maxWidth: '550px'
};

const header = {
  textAlign: 'center',
  marginBottom: '30px'
};

const idBadge = {
  display: 'inline-block',
  padding: '4px 12px',
  backgroundColor: 'rgba(52, 152, 219, 0.1)',
  color: '#3498db',
  borderRadius: '4px',
  fontSize: '0.7rem',
  fontWeight: '800',
  marginBottom: '15px',
  border: '1px solid rgba(52, 152, 219, 0.2)'
};

const title = {
  color: '#fff',
  fontSize: '2rem',
  fontWeight: '800',
  margin: '0 0 8px 0'
};

const subtitle = {
  color: '#6b7280',
  fontSize: '0.95rem'
};

const formWrapper = {
  backgroundColor: '#1f2028',
  padding: '40px',
  borderRadius: '16px',
  border: '1px solid #2e303a',
  boxShadow: '0 30px 60px rgba(0,0,0,0.5)'
};

const actionRow = {
  marginTop: '25px',
  display: 'flex',
  justifyContent: 'center'
};

const cancelBtn = {
  background: 'none',
  border: 'none',
  color: '#4b5563',
  cursor: 'pointer',
  fontSize: '0.85rem',
  fontWeight: '600',
  textDecoration: 'underline',
  transition: 'color 0.2s'
};

const loadingState = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  height: '80vh',
  color: '#3498db'
};

const pulseDot = {
  width: '12px',
  height: '12px',
  backgroundColor: '#3498db',
  borderRadius: '50%',
  marginBottom: '20px',
  animation: 'pulse 1.5s infinite ease-in-out'
};

export default EditCar;