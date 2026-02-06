import React from 'react';
import { useNavigate } from 'react-router-dom';

const RejectionScreen = () => {
    const navigate = useNavigate();

    return (
        <div className="card-container">
            <div className="card-header">
                <h2>Wait!</h2>
                <span className="badge" style={{ backgroundColor: '#ffe4e6', color: '#881337' }}>Critical Error</span>
            </div>

            <div className="card-body">
                <p className="description-text">
                    Your medical license doesn't cover rejection of this specific patient.
                </p>

                <p className="description-text">Look how sad he'll be:</p>

                <div style={{ display: 'flex', gap: '10px', marginBottom: '16px' }}>
                    <div style={{ width: '150px', height: '150px', backgroundColor: '#e5e7eb', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <span style={{ fontSize: '40px' }}>👶😢</span>
                    </div>
                    <div style={{ width: '150px', height: '150px', backgroundColor: '#e5e7eb', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <span style={{ fontSize: '40px' }}>🐱😿</span>
                    </div>
                </div>

                <p className="description-text" style={{ fontStyle: 'italic' }}>
                    Please reconsider the correct medical procedure.
                </p>
            </div>

            <button className="primary-button" onClick={() => navigate('/case-closed')}>
                Accept 💌
            </button>
        </div>
    );
};

export default RejectionScreen;
