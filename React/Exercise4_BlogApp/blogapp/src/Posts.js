import React, { Component } from 'react';
import './App.css';

class Posts extends Component {
    constructor(props) {
        super(props);
        this.state = {
            posts: [],
            error: null
        };
    }

    loadPosts() {
        fetch('https://jsonplaceholder.typicode.com/posts')
            .then(response => {
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                return response.json();
            })
            .then(data => {
                this.setState({ posts: data });
            })
            .catch(err => {
                this.setState({ error: err.message });
                alert("Error loading posts: " + err.message);
            });
    }

    componentDidMount() {
        this.loadPosts();
    }

    componentDidCatch(error, info) {
        // Log the error and display an alert message
        console.error("Component Caught Error:", error, info);
        alert("An error occurred within the application: " + error.toString());
        this.setState({ error: error.toString() });
    }

    render() {
        const { posts, error } = this.state;

        if (error) {
            return (
                <div style={{ color: 'red', padding: '20px' }}>
                    <h2>Something went wrong.</h2>
                    <p>{error}</p>
                </div>
            );
        }

        return (
            <div>
                <h2>Latest Blog Posts</h2>
                <div className="posts-container">
                    {posts.map(post => (
                        <div key={post.id} className="post-card">
                            <h3>{post.title}</h3>
                            <p>{post.body}</p>
                        </div>
                    ))}
                </div>
            </div>
        );
    }
}

export default Posts;
