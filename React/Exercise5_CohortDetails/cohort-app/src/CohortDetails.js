import React from 'react';
import styles from './CohortDetails.module.css';

function CohortDetails({ cohort }) {
    const { name, startDate, endDate, status } = cohort;
    
    // Inline styling for the h3 element based on status
    const headingStyle = {
        color: status === 'ongoing' ? 'green' : 'blue',
        marginTop: '0',
        marginBottom: '15px'
    };

    return (
        <div className={styles.box}>
            <h3 style={headingStyle}>{name}</h3>
            <dl>
                <dt>Start Date</dt>
                <dd>{startDate}</dd>
                
                <dt>End Date</dt>
                <dd>{endDate}</dd>
                
                <dt>Status</dt>
                <dd style={{ textTransform: 'capitalize' }}>{status}</dd>
            </dl>
        </div>
    );
}

export default CohortDetails;
