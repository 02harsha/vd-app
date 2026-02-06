import React from 'react';
import { useNavigate } from 'react-router-dom';

const Symptoms = () => {
    const navigate = useNavigate();

    return (
        <div className="card-container">
            <div className="card-header">
                <h2>Symptoms</h2>
                <span className="badge">Well Documented</span>
            </div>

            <div className="card-body">
                <ul className="symptoms-list">
                    <li>Smiling for no reason</li>
                    <li>Feeling calm just by hearing your voice</li>
                    <li>Wanting to share every good moment with you</li>
                    <li>Complete certainty that you're my favorite person</li>
                </ul>
            </div>

            <button className="primary-button" onClick={() => navigate('/assessment')}>
                Assessment
            </button>
        </div>
    );
};

export default Symptoms;
