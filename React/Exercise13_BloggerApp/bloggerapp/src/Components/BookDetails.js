import React from 'react';

function BookDetails() {
    const books = [
        { id: 101, title: 'React Basics', author: 'John Doe' },
        { id: 102, title: 'Mastering JavaScript', author: 'Jane Smith' },
        { id: 103, title: 'Spring Boot in Action', author: 'Craig Walls' }
    ];

    return (
        <div style={{ padding: '15px', border: '1px solid #ccc', borderRadius: '6px', backgroundColor: '#fdfdfd', textAlign: 'left' }}>
            <h3 style={{ marginTop: '0', color: '#0056b3' }}>Book Details</h3>
            <ul style={{ paddingLeft: '20px', margin: '0' }}>
                {books.map(book => (
                    <li key={book.id}>
                        <b>{book.title}</b> by {book.author} (ID: {book.id})
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default BookDetails;
