
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Profile = () => {
    const navigate = useNavigate();

    const [blogs, setBlogs] = useState([]);

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");

    const [editingBlogId, setEditingBlogId] = useState(null);

    const [token] = useState(sessionStorage.getItem("token"));

    const user = JSON.parse(sessionStorage.getItem("user"));

    // Get my published blogs
    const getMyBlogs = async () => {
        try {
            let response = await axios.get(
                "https://blog-app-3-vn5y.onrender.com/blog/my-blogs",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if (Array.isArray(response.data)) {
                setBlogs(response.data);
            } else {
                alert(response.data);
            }

        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        if (!token) {
            navigate("/login");
            return;
        }

        getMyBlogs();
    }, []);

    // Edit blog
    const editBlog = (blog) => {
        setTitle(blog.title);
        setDescription(blog.description);
        setEditingBlogId(blog._id);

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    // Update blog
    const updateBlog = async (e) => {
        e.preventDefault();

        try {
            let response = await axios.put(
                `https://blog-app-3-vn5y.onrender.com/blog/update?id=${editingBlogId}`,
                {
                    title,
                    description
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if (!response.data || typeof response.data === "string") {
                alert(response.data || "Unable to update blog");
                return;
            }

            setTitle("");
            setDescription("");
            setEditingBlogId(null);

            getMyBlogs();

            alert("Blog updated successfully!");

        } catch (error) {
            console.log(error);
            alert("Unable to update blog");
        }
    };

    // Delete blog
    const deleteBlog = async (id) => {
        let confirmDelete = window.confirm(
            "Are you sure you want to delete this blog?"
        );

        if (!confirmDelete) {
            return;
        }

        try {
            let response = await axios.delete(
                `https://blog-app-3-vn5y.onrender.com/blog/delete?id=${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if (response.data !== "Blog deleted successfully") {
                alert(
                    typeof response.data === "string"
                        ? response.data
                        : "Unable to delete blog"
                );
                return;
            }

            setBlogs((previousBlogs) =>
                previousBlogs.filter((blog) => blog._id !== id)
            );

            alert("Blog deleted successfully!");

        } catch (error) {
            console.log(error);
            alert("Unable to delete blog");
        }
    };

    // Logout
    const handleLogout = () => {
        sessionStorage.removeItem("token");
        sessionStorage.removeItem("user");
        navigate("/login");
    };

    return (
        <div className="profile-page">

            {/* Navbar */}
            <nav className="navbar">

                <h2 className="logo">
                    Blog<span>Sphere.</span>
                </h2>

                <div className="nav-buttons">

                    <button
                        className="login-btn-home"
                        onClick={() => navigate("/home")}
                    >
                        Home
                    </button>

                    <button
                        className="logout-btn"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>

                </div>

            </nav>

            {/* Profile Header */}
            <section className="profile-header">

                <div className="profile-avatar">
                    <span>
                        {user?.name?.charAt(0).toUpperCase()}
                    </span>
                </div>

                <h1>{user?.name}</h1>

                <p>{user?.email}</p>

                <div className="profile-stats">
                    <h3>{blogs.length}</h3>
                    <span>Published Stories</span>
                </div>

            </section>

            {/* Edit Blog Form */}
            {editingBlogId && (
                <section className="profile-edit-section">

                    <h2>Update Your Story</h2>

                    <form onSubmit={updateBlog}>

                        <input
                            type="text"
                            placeholder="Blog title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                        />

                        <textarea
                            placeholder="Blog description"
                            value={description}
                            onChange={(e) =>
                                setDescription(e.target.value)
                            }
                            required
                        />

                        <button type="submit" className="publish-btn">
                            Update Story →
                        </button>

                        <button
                            type="button"
                            className="cancel-btn"
                            onClick={() => {
                                setTitle("");
                                setDescription("");
                                setEditingBlogId(null);
                            }}
                        >
                            Cancel
                        </button>

                    </form>

                </section>
            )}

            {/* My Blogs */}
            <section className="blogs-section">

                <div className="blogs-heading">

                    <div>
                        <span>YOUR WRITING JOURNEY</span>
                        <h2>My Published Blogs</h2>
                    </div>

                    <p>
                        Manage, edit and delete your published stories.
                    </p>

                </div>

                <div className="blog-grid">

                    {blogs.length === 0 ? (

                        <div className="no-blogs">
                            <h3>No blogs published yet</h3>

                            <p>
                                Start sharing your stories with the world.
                            </p>

                            <button
                                className="publish-btn"
                                onClick={() => navigate("/home")}
                            >
                                Create Your First Blog
                            </button>
                        </div>

                    ) : (

                        blogs.map((blog) => (

                            <div className="blog-card" key={blog._id}>

                                <div className="blog-card-top">
                                    <span>✦ MY BLOG</span>
                                    <span>01</span>
                                </div>

                                <h3>{blog.title}</h3>

                                <p>{blog.description}</p>

                                <div className="blog-actions">

                                    <button
                                        className="edit-btn"
                                        onClick={() => editBlog(blog)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="delete-btn"
                                        onClick={() =>
                                            deleteBlog(blog._id)
                                        }
                                    >
                                        Delete
                                    </button>

                                </div>

                                <div className="blog-card-footer">
                                    <span>MY STORY</span>
                                    <span>→</span>
                                </div>

                            </div>

                        ))

                    )}

                </div>

            </section>

            {/* Footer */}
            <footer className="blog-footer">

                <h2>
                    Blog<span>Sphere.</span>
                </h2>

                <p>Think. Write. Inspire.</p>

                <small>
                    © 2026 BlogSphere. All rights reserved.
                </small>

            </footer>

        </div>
    );
};

export default Profile;
