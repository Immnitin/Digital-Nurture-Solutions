import React from 'react';
import './App.css';
import CounterAndEvents from './Components/CounterAndEvents';
import CurrencyConvertor from './Components/CurrencyConvertor';

function App() {
    return (
        <div className="App" style={{ maxWidth: '650px', margin: '40px auto', fontFamily: 'Arial, sans-serif' }}>
            <h1 style={{ textAlign: 'center', marginBottom: '30px', color: '#0f172a' }}>React Events & Conversion Portal</h1>
            <CounterAndEvents />
            <CurrencyConvertor />
        </div>
    );
}

export default App;
