import React, { useState } from 'react';
import './App.css';
import BookDetails from './Components/BookDetails';
import BlogDetails from './Components/BlogDetails';
import CourseDetails from './Components/CourseDetails';

function App() {
    const [activeTab, setActiveTab] = useState('books');

    // 1. Conditional Rendering Method A: Element Variables
    let renderedComponent;
    if (activeTab === 'books') {
        renderedComponent = <BookDetails />;
    } else if (activeTab === 'blogs') {
        renderedComponent = <BlogDetails />;
    } else if (activeTab === 'courses') {
        renderedComponent = <CourseDetails />;
    } else {
        renderedComponent = null;
    }

    return (
        <div className="App" style={{ maxWidth: '650px', margin: '40px auto', fontFamily: 'Arial, sans-serif' }}>
            <h1 style={{ color: '#0f172a', textAlign: 'center', marginBottom: '30px' }}>Academy Content Hub</h1>
            
            {/* Tab Navigation Controls */}
            <div style={{ display: 'flex', gap: '10px', marginBottom: '25px', justifyContent: 'center' }}>
                <button 
                    onClick={() => setActiveTab('books')} 
                    style={{ padding: '10px 20px', backgroundColor: activeTab === 'books' ? '#007bff' : '#6c757d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
                >
                    Books
                </button>
                <button 
                    onClick={() => setActiveTab('blogs')} 
                    style={{ padding: '10px 20px', backgroundColor: activeTab === 'blogs' ? '#007bff' : '#6c757d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
                >
                    Blogs
                </button>
                <button 
                    onClick={() => setActiveTab('courses')} 
                    style={{ padding: '10px 20px', backgroundColor: activeTab === 'courses' ? '#007bff' : '#6c757d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
                >
                    Courses
                </button>
            </div>

            <fieldset style={{ border: '1px dashed #cbd5e1', padding: '20px', borderRadius: '8px' }}>
                <legend style={{ padding: '0 10px', color: '#64748b', fontSize: '0.9em', fontWeight: '500' }}>Content View</legend>
                
                {/* Rendering using Method A (Element Variable) */}
                {renderedComponent}

                {/* 2. Conditional Rendering Method B: Ternary Operator */}
                <div style={{ marginTop: '20px', padding: '10px', borderTop: '1px solid #e2e8f0', color: '#64748b', fontSize: '0.85em' }}>
                    {activeTab === 'books' ? (
                        <span>Showing: Books Database.</span>
                    ) : activeTab === 'blogs' ? (
                        <span>Showing: Blogs Feed.</span>
                    ) : (
                        <span>Showing: Courses Index.</span>
                    )}
                </div>

                {/* 3. Conditional Rendering Method C: Logical && Operator */}
                <div style={{ marginTop: '10px', fontSize: '0.85em', color: '#0f172a', fontWeight: 'bold' }}>
                    {activeTab === 'books' && <span>(Short-circuit check: Books tab is active)</span>}
                    {activeTab === 'blogs' && <span>(Short-circuit check: Blogs tab is active)</span>}
                    {activeTab === 'courses' && <span>(Short-circuit check: Courses tab is active)</span>}
                </div>
            </fieldset>
        </div>
    );
}

export default App;
