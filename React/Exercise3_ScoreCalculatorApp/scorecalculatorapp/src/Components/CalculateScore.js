import React from 'react';
import '../Stylesheets/mystyle.css';

function CalculateScore({ name, school, total, goal }) {
    // Calculate the percentage score as average
    const average = (total / goal) * 100;
    
    return (
        <div className="formatstyle">
            <h1>Student Details</h1>
            <div className="detail-item">
                <b>Name:</b> <span>{name}</span>
            </div>
            <div className="detail-item">
                <b>School:</b> <span>{school}</span>
            </div>
            <div className="detail-item">
                <b>Total Marks:</b> <span>{total}</span>
            </div>
            <div className="detail-item">
                <b>Goal (Out of):</b> <span>{goal}</span>
            </div>
            <div className="detail-item score-highlight">
                <b>Average Score (%):</b> <span>{average.toFixed(2)}%</span>
            </div>
        </div>
    );
}

export default CalculateScore;
