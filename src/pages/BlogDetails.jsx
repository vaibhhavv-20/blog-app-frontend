import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const BlogDetails = () => {

    const { id } = useParams();
    const navigate = useNavigate();

    const [blog, setBlog] = useState(null);

    const getBlog = async () => {
        try {
            const response = await axios.get(
                `https://blog-app-3-vn5y.onrender.com/blog/${id}`
            );

            if (typeof response.data === "string") {
                alert(response.data);
                navigate("/home");
                return;
            }

            setBlog(response.data);

        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        getBlog();
    }, [id]);

    if (!blog) {
        return <h2>Loading blog...</h2>;
    }

    return (
        <div className="blog-details-page">

            <button
                className="back-btn"
                onClick={() => navigate("/home")}
            >
                ← Back to Blogs
            </button>

            <div className="blog-details-card">

                <span>BLOGSPHERE STORY</span>

                <h1>{blog.title}</h1>

                <p>{blog.description}</p>

            </div>

        </div>
    );
};

export default BlogDetails;