import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Admin from './pages/Admin';
import CreateCar from './pages/CreateCar';
import EditCar from './pages/EditCar';
import CarDetails from './pages/CarDetails';

function App() {
  return (
    <Router>
      <Navbar />
      <div style={{ minHeight: '90vh' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/create" element={<CreateCar />} />
          <Route path="/car/:id" element={<CarDetails />} />
          <Route path="/edit/:id" element={<EditCar />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;