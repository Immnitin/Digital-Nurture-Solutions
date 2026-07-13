import React from 'react';

function ListofPlayers() {
    // Array of 11 players
    const players = [
        { name: 'Sachin', score: 100 },
        { name: 'Dhoni', score: 95 },
        { name: 'Virat', score: 85 },
        { name: 'Rohit', score: 45 },
        { name: 'Rahul', score: 60 },
        { name: 'Jadeja', score: 72 },
        { name: 'Hardik', score: 55 },
        { name: 'Bumrah', score: 10 },
        { name: 'Shami', score: 15 },
        { name: 'Ashwin', score: 68 },
        { name: 'Pant', score: 78 }
    ];

    // Filter players with scores >= 70 using arrow functions of ES6
    const highScorers = players.filter(player => player.score >= 70);

    return (
        <div>
            <h2>List of Players</h2>
            <table border="1" cellPadding="5" style={{ width: '100%', marginBottom: '20px', borderCollapse: 'collapse', textAlign: 'left' }}>
                <thead>
                    <tr style={{ backgroundColor: '#f2f2f2' }}>
                        <th>Name</th>
                        <th>Score</th>
                    </tr>
                </thead>
                <tbody>
                    {players.map((player, index) => (
                        <tr key={index}>
                            <td>{player.name}</td>
                            <td>{player.score}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <h2>Players list with score &gt;= 70</h2>
            <ul>
                {highScorers.map((player, index) => (
                    <li key={index}>
                        {player.name}: <b>{player.score}</b>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default ListofPlayers;
