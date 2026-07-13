import React from 'react';
import './App.css';

function App() {
    // 1. Heading element
    const heading = <h1>Premium Office Space Rentals</h1>;

    // 2. Main office details object
    const primaryOffice = {
        name: 'DBS Alliance Space',
        rent: 75000,
        address: '12th Floor, Phase 2, IT Park, Hyderabad'
    };

    // 3. List of office space objects for looping
    const officeSpaces = [
        { id: 1, name: 'DBS Alliance Space', rent: 75000, address: '12th Floor, Phase 2, IT Park, Hyderabad' },
        { id: 2, name: 'Innov8 Coworking Space', rent: 45000, address: 'Plot 4, Sector 5, Hitech City, Hyderabad' },
        { id: 3, name: 'WeWork IT Hub', rent: 90000, address: 'Financial District, Gachibowli, Hyderabad' },
        { id: 4, name: 'Regus Executive Suite', rent: 55000, address: 'Level 1, Corporate Tower, Begumpet, Hyderabad' }
    ];

    return (
        <div className="App">
            {/* Display Heading element */}
            {heading}

            {/* Display image using src attribute */}
            <div className="office-image-container">
                <img 
                    src="/office.png" 
                    alt="Office Space" 
                    className="office-main-img" 
                />
            </div>

            <h2>Available Office Spaces</h2>
            <div className="office-grid">
                {/* Loop through list of office space objects using map */}
                {officeSpaces.map(office => {
                    // Inline styling based on Rent value condition
                    const rentStyle = {
                        color: office.rent >= 60000 ? 'green' : 'red'
                    };

                    return (
                        <div key={office.id} className="office-card">
                            <h3>{office.name}</h3>
                            <div className="office-details">
                                <p>
                                    <b>Rent: </b>
                                    <span style={rentStyle} className="rent-value">
                                        Rs. {office.rent.toLocaleString()}/month
                                    </span>
                                </p>
                                <p><b>Address: </b>{office.address}</p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default App;
