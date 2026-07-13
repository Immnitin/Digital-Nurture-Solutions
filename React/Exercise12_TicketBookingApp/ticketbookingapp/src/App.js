import React, { useState } from 'react';
import './App.css';

function App() {
    // 1. Initialize Logged-in state
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    // Dummy flight list
    const flights = [
        { id: 1, flightNo: 'AI-101', route: 'Delhi (DEL) - Mumbai (BOM)', time: '08:00 AM' },
        { id: 2, flightNo: '6E-502', route: 'Hyderabad (HYD) - Bangalore (BLR)', time: '11:30 AM' },
        { id: 3, flightNo: 'SG-303', route: 'Chennai (MAA) - Delhi (DEL)', time: '04:15 PM' }
    ];

    // Login/Logout handlings
    const handleLogin = () => setIsLoggedIn(true);
    const handleLogout = () => setIsLoggedIn(false);

    // Book ticket handling
    const handleBookTicket = (flightNo) => {
        alert(`Successfully booked ticket for Flight ${flightNo}!`);
    };

    // 2. Element Variables: Declaring components as variables to display conditionally
    let authButton;
    let pageContent;

    if (isLoggedIn) {
        authButton = (
            <button 
                onClick={handleLogout} 
                style={{ padding: '10px 20px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
            >
                Logout
            </button>
        );
        pageContent = (
            <div>
                <div style={{ backgroundColor: '#d4edda', color: '#155724', padding: '15px', borderRadius: '6px', marginBottom: '25px', border: '1px solid #c3e6cb' }}>
                    Welcome back, Authorized User! You can now book tickets.
                </div>
                <h2>Available Flight Bookings</h2>
                <div className="flight-list">
                    {flights.map(flight => (
                        <div key={flight.id} style={{ border: '1px solid #e2e8f0', padding: '20px', borderRadius: '8px', backgroundColor: '#f8fafc', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div>
                                <h3 style={{ margin: '0 0 5px 0', color: '#0f172a' }}>{flight.flightNo}</h3>
                                <p style={{ margin: 0, color: '#475569' }}>Route: {flight.route} | Departure: {flight.time}</p>
                            </div>
                            <button 
                                onClick={() => handleBookTicket(flight.flightNo)} 
                                style={{ padding: '8px 16px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
                            >
                                Book Ticket
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        );
    } else {
        authButton = (
            <button 
                onClick={handleLogin} 
                style={{ padding: '10px 20px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
            >
                Login
            </button>
        );
        pageContent = (
            <div>
                <div style={{ backgroundColor: '#fff3cd', color: '#856404', padding: '15px', borderRadius: '6px', marginBottom: '25px', border: '1px solid #ffeeba' }}>
                    Welcome Guest! Please <b>Login</b> to book tickets.
                </div>
                <h2>Browse Available Flights</h2>
                <div className="flight-list">
                    {flights.map(flight => (
                        <div key={flight.id} style={{ border: '1px solid #e2e8f0', padding: '20px', borderRadius: '8px', backgroundColor: '#f8fafc', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div>
                                <h3 style={{ margin: '0 0 5px 0', color: '#0f172a' }}>{flight.flightNo}</h3>
                                <p style={{ margin: 0, color: '#475569' }}>Route: {flight.route} | Departure: {flight.time}</p>
                            </div>
                            <span style={{ color: '#dc3545', fontWeight: 'bold', fontSize: '0.95em' }}>Login to Book</span>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="App" style={{ maxWidth: '750px', margin: '40px auto', fontFamily: 'Arial, sans-serif' }}>
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #e2e8f0', paddingBottom: '15px', marginBottom: '25px' }}>
                <h1 style={{ margin: 0, color: '#0f172a' }}>Flight Booking Portal</h1>
                {authButton}
            </header>

            {/* Displaying target pageContent defined by element variables */}
            {pageContent}
        </div>
    );
}

export default App;
