import React, { useState } from 'react';

function CounterAndEvents() {
    const [counter, setCounter] = useState(0);
    const [helloMessage, setHelloMessage] = useState('');
    const [welcomeMessage, setWelcomeMessage] = useState('');
    const [syntheticMessage, setSyntheticMessage] = useState('');

    // Invokes multiple methods
    const handleIncrement = () => {
        setCounter(prev => prev + 1);
        sayHello();
    };

    const sayHello = () => {
        setHelloMessage("Hello! Counter incremented successfully.");
    };

    const handleDecrement = () => {
        setCounter(prev => prev - 1);
        setHelloMessage('');
    };

    // Accepts argument
    const handleSayWelcome = (msg) => {
        setWelcomeMessage(`Function invoked with argument: "${msg}"`);
    };

    // Synthetic event
    const handleSyntheticEvent = (e) => {
        setSyntheticMessage(`Synthetic event type: "${e.type}". Output: "I was clicked"`);
    };

    return (
        <div style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '8px', backgroundColor: '#fdfdfd', marginBottom: '20px', textAlign: 'left' }}>
            <h2 style={{ color: '#0f172a', borderBottom: '1px solid #eee', paddingBottom: '10px' }}>1. Counter (Multiple Handlers)</h2>
            <p style={{ fontSize: '1.2em' }}>Counter Value: <b>{counter}</b></p>
            <div style={{ display: 'flex', gap: '10px' }}>
                <button onClick={handleIncrement} style={{ padding: '10px 20px' }}>Increment</button>
                <button onClick={handleDecrement} style={{ padding: '10px 20px', backgroundColor: '#6c757d' }}>Decrement</button>
            </div>
            {helloMessage && <p style={{ color: 'green', fontWeight: '500', marginTop: '10px' }}>{helloMessage}</p>}

            <h2 style={{ color: '#0f172a', borderBottom: '1px solid #eee', paddingBottom: '10px', marginTop: '30px' }}>2. Event with Arguments</h2>
            <button onClick={() => handleSayWelcome('welcome')} style={{ padding: '10px 20px' }}>Say Welcome</button>
            {welcomeMessage && <p style={{ color: '#0056b3', fontWeight: '500', marginTop: '10px' }}>{welcomeMessage}</p>}

            <h2 style={{ color: '#0f172a', borderBottom: '1px solid #eee', paddingBottom: '10px', marginTop: '30px' }}>3. Synthetic Event</h2>
            <button onClick={handleSyntheticEvent} style={{ padding: '10px 20px', backgroundColor: '#17a2b8' }}>Trigger OnPress</button>
            {syntheticMessage && <p style={{ color: '#6f42c1', fontWeight: '500', marginTop: '10px' }}>{syntheticMessage}</p>}
        </div>
    );
}

export default CounterAndEvents;
