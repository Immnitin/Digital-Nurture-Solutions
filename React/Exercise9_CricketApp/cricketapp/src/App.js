import React, { useState } from 'react';
import './App.css';
import ListofPlayers from './Components/ListofPlayers';
import IndianPlayers from './Components/IndianPlayers';

function App() {
    // Flag variable state
    const [flag, setFlag] = useState(true);

    return (
        <div className="App" style={{ maxWidth: '600px', margin: '40px auto', fontFamily: 'Arial, sans-serif' }}>
            <h1>Cricket Application</h1>
            <div style={{ marginBottom: '20px' }}>
                <button 
                    onClick={() => setFlag(!flag)} 
                    style={{
                        padding: '10px 20px',
                        fontSize: '1em',
                        backgroundColor: '#007bff',
                        color: 'white',
                        border: 'none',
                        borderRadius: '5px',
                        cursor: 'pointer'
                    }}
                >
                    Toggle View (Current: Flag = {flag.toString()})
                </button>
            </div>

            {/* Conditional rendering using a simple if-else in JSX (ternary) */}
            {flag ? <ListofPlayers /> : <IndianPlayers />}
        </div>
    );
}

export default App;
