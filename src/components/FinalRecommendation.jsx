import React from 'react';
import { useNavigate } from 'react-router-dom';

const FinalRecommendation = () => {
    // eslint-disable-next-line no-unused-vars
    const navigate = useNavigate();

    const handleAccept = () => {
        navigate('/case-closed');
    };

    const handleReject = () => {
        navigate('/rejection');
    };

    return (
        <div className="card-container">
            <div className="card-header">
                <h2>Final Recommendation</h2>
                <span className="badge">High Priority</span>
            </div>

            <div className="card-body">
                <div className="recommendation-list">
                    <p>Proceed with Valentine's Day together.</p>
                    <p>Laugh a lot.</p>
                    <p>Eat something good with patient.</p>
                </div>

                <h3 className="question-text">Will you be Patient's Valentine?</h3>
            </div>

            <div className="button-group">
                <button className="primary-button accept" onClick={handleAccept}>
                    Accept 💌
                </button>
                <button className="secondary-button reject" onClick={handleReject}>
                    Reject ❌
                </button>
            </div>
        </div>
    );
};

export default FinalRecommendation;
