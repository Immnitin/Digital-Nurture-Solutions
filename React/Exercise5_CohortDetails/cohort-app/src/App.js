import React from 'react';
import './App.css';
import CohortDetails from './CohortDetails';

function App() {
    const cohorts = [
        { id: 1, name: 'AWS Cloud Cohort', startDate: '2026-06-01', endDate: '2026-08-30', status: 'ongoing' },
        { id: 2, name: 'React Frontend Cohort', startDate: '2026-05-15', endDate: '2026-07-15', status: 'completed' },
        { id: 3, name: 'Spring Boot Backend Cohort', startDate: '2026-07-01', endDate: '2026-09-30', status: 'ongoing' },
        { id: 4, name: 'Data Science Cohort', startDate: '2026-04-01', endDate: '2026-06-30', status: 'completed' }
    ];

    return (
        <div className="App">
            <h1>Academy Cohort Dashboard</h1>
            <div className="cohorts-list">
                {cohorts.map(cohort => (
                    <CohortDetails key={cohort.id} cohort={cohort} />
                ))}
            </div>
        </div>
    );
}

export default App;
