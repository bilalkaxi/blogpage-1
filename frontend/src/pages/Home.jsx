import React, { useState, useEffect } from 'react'
import API from '../api/api.js'

const Home = () => {
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        API.get("/posts")
            .then((res) => setPosts(res.data))
            .catch(() => alert("Error fetching posts"));
    }, []);
    return (
        <div>
            <h2>All Posts</h2>
            {posts.map((post) => (
                <div key={post.id}>
                    <h3>{post.title}</h3>
                    <p>{post.content}</p>
                    <small>By : {post.user.name}</small>
                </div>
            ))}
        </div>
    )
}

export default Home