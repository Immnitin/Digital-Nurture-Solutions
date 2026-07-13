import React, { useState } from 'react';

function CurrencyConvertor() {
    const [rupees, setRupees] = useState('');
    const [euros, setEuros] = useState(0);

    const handleSubmit = (e) => {
        e.preventDefault(); // Handle submission event and prevent reload
        const parsedRupees = parseFloat(rupees);
        if (!isNaN(parsedRupees) && parsedRupees >= 0) {
            // Conversion rate: 1 Euro = 90.0 Rupees
            const converted = parsedRupees / 90.0;
            setEuros(converted);
        } else {
            alert("Please enter a valid amount in Rupees");
        }
    };

    return (
        <div style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '8px', backgroundColor: '#fdfdfd', textAlign: 'left' }}>
            <h2 style={{ color: '#0f172a', borderBottom: '1px solid #eee', paddingBottom: '10px' }}>4. Currency Convertor (Rupees to Euro)</h2>
            <form onSubmit={handleSubmit} style={{ marginTop: '15px' }}>
                <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Amount in Rupees (INR):</label>
                    <input 
                        type="number" 
                        value={rupees} 
                        onChange={(e) => setRupees(e.target.value)} 
                        placeholder="Enter amount"
                        style={{ padding: '10px', width: '250px', fontSize: '1em', border: '1px solid #ccc', borderRadius: '4px' }}
                        required
                    />
                </div>
                <button type="submit" style={{ padding: '10px 20px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                    Convert
                </button>
            </form>
            {euros > 0 && (
                <div style={{ marginTop: '20px', fontSize: '1.15em', color: '#155724', backgroundColor: '#d4edda', padding: '12px 20px', borderRadius: '4px', border: '1px solid #c3e6cb', display: 'inline-block' }}>
                    Equivalent Amount in Euros: <b>€ {euros.toFixed(2)}</b>
                </div>
            )}
        </div>
    );
}

export default CurrencyConvertor;
