import React from 'react';

function BlogDetails() {
    const blogs = [
        { id: 201, title: 'Introduction to JSX', readTime: '5 min' },
        { id: 202, title: 'Understanding Virtual DOM', readTime: '8 min' },
        { id: 203, title: 'A Guide to React Events', readTime: '6 min' }
    ];

    return (
        <div style={{ padding: '15px', border: '1px solid #ccc', borderRadius: '6px', backgroundColor: '#fdfdfd', textAlign: 'left' }}>
            <h3 style={{ marginTop: '0', color: '#0056b3' }}>Blog Details</h3>
            <ul style={{ paddingLeft: '20px', margin: '0' }}>
                {blogs.map(blog => (
                    <li key={blog.id}>
                        <b>{blog.title}</b> — Read Time: {blog.readTime} (ID: {blog.id})
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default BlogDetails;
