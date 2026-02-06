import React from 'react';
import { useNavigate } from 'react-router-dom';

const PatientCaseFile = () => {
  const navigate = useNavigate();

  return (
    <div className="card-container">
      <div className="card-header">
        <h2>Patient Case File</h2>
        <span className="badge">Confidential</span>
      </div>
      
      <div className="card-body">
        <div className="info-group">
          <label>PATIENT</label>
          <p>One (1) very lucky boyfriend</p>
        </div>
        
        <div className="info-group">
          <label>ATTENDING PHYSICIAN</label>
          <p>Lahari Priya(Pediatrician) 🩺</p>
        </div>
      </div>

      <button className="primary-button" onClick={() => navigate('/chief-complaint')}>
        Open Case
      </button>
    </div>
  );
};

export default PatientCaseFile;
