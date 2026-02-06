import React from 'react';
import { useNavigate } from 'react-router-dom';

const Assessment = () => {
    const navigate = useNavigate();

    return (
        <div className="card-container">
            <div className="card-header">
                <h2>Assessment</h2>
                <span className="badge">Stable</span>
            </div>

            <div className="card-body">
                <p className="description-text">
                    Condition appears chronic and irreversible.
                </p>
                <p className="description-text">
                    Patient reports feeling safe, supported, and genuinely happy in your presence.
                </p>
            </div>

            <button className="primary-button" onClick={() => navigate('/recommendation')}>
                Final Recommendation
            </button>
        </div>
    );
};

export default Assessment;
