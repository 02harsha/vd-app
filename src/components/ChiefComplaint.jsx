import React from 'react';
import { useNavigate } from 'react-router-dom';

const ChiefComplaint = () => {
    const navigate = useNavigate();

    return (
        <div className="card-container">
            <div className="card-header">
                <h2>Chief Complaint</h2>
                <span className="badge">Ongoing</span>
            </div>

            <div className="card-body">
                <p className="description-text">
                    Persistent warmth in the chest area when thinking about one incredibly intelligent, kind, and beautiful future doctor.
                </p>
            </div>

            <button className="primary-button" onClick={() => navigate('/symptoms')}>
                Review Symptoms
            </button>
        </div>
    );
};

export default ChiefComplaint;
