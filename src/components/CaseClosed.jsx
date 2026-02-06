import React from 'react';

const CaseClosed = () => {
    return (
        <div className="card-container" style={{ textAlign: 'center' }}>
            <div className="card-header">
                <h2>Case Closed</h2>
                <span className="badge" style={{ backgroundColor: '#dcfce7', color: '#166534' }}>Approved</span>
            </div>

            <div className="card-body">
                <div style={{ fontSize: '48px', margin: '20px 0' }}>🎉🎊🥳</div>

                <p className="description-text" style={{ fontWeight: 'bold' }}>
                    Recommendation accepted!
                </p>
                <p className="description-text">
                    Prognosis: Extremely good.
                </p>
                <p className="description-text">
                    Thank you, Doctor ❤️
                </p>
            </div>

            <button className="primary-button" onClick={() => alert("Happy Valentine's Day! ❤️")}>
                View Treatment Plan
            </button>
        </div>
    );
};

export default CaseClosed;
