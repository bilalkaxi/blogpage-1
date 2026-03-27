import React, { useState } from 'react'
import API from '../api/api.js'
import { useNavigate } from 'react-router-dom';

const CreatePost = () => {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const navigate = useNavigate();

    const handleCreate = async () => {
        try {
            await API.post('/posts', { title, content });
            navigate('/');
        } catch (error) {
            console.log(error);
            alert('Not authorized')
        }
    }

    return (
        <div>
            <h2>Create Post</h2>
            <input type="text" placeholder='Title' onChange={(e) => setTitle(e.target.value)} />
            <textarea name="content" id="content" placeholder='Content Here' onChange={(e) => setContent(e.target.value)}></textarea>
            <button onClick={handleCreate}>Submit Post</button>
        </div>
    )
}

export default CreatePost