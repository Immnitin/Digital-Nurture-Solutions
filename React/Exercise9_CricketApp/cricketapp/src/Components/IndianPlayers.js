import React from 'react';

function IndianPlayers() {
    const originalPlayers = ['Dhoni', 'Virat', 'Rohit', 'Rahul', 'Jadeja', 'Hardik'];

    // Destructuring features of ES6
    const [p1, p2, p3, p4, p5, p6] = originalPlayers;

    const oddPlayers = [p1, p3, p5];  // Odd Team (1st, 3rd, 5th)
    const evenPlayers = [p2, p4, p6]; // Even Team (2nd, 4th, 6th)

    // Declare two arrays for T20 and Ranji players
    const T20players = ['Virat', 'Rohit', 'Hardik'];
    const RanjiTrophyPlayers = ['Pujara', 'Rahane', 'Vihari'];
    
    // Merge feature of ES6 (Spread Operator)
    const mergedPlayers = [...T20players, ...RanjiTrophyPlayers];

    return (
        <div>
            <h2>Destructured Teams</h2>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
                <div style={{ flex: '1', paddingRight: '10px' }}>
                    <h3>Odd Team Players</h3>
                    <ul>
                        {oddPlayers.map((player, idx) => <li key={idx}>{player}</li>)}
                    </ul>
                </div>
                <div style={{ flex: '1', paddingLeft: '10px' }}>
                    <h3>Even Team Players</h3>
                    <ul>
                        {evenPlayers.map((player, idx) => <li key={idx}>{player}</li>)}
                    </ul>
                </div>
            </div>

            <h2>Merged Team (T20 &amp; Ranji Trophy Players)</h2>
            <ul>
                {mergedPlayers.map((player, idx) => <li key={idx}>{player}</li>)}
            </ul>
        </div>
    );
}

export default IndianPlayers;
