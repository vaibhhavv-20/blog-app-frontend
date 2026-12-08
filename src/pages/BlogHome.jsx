
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const BlogHome = () => {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [blogs, setBlogs] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [token, setToken] = useState(sessionStorage.getItem("token"));

  const [editingBlogId, setEditingBlogId] = useState(null);

  const [user, setUser] = useState(
    JSON.parse(sessionStorage.getItem("user"))
  );

  const getBlogs = async () => {
    try {
      let response = await axios.get("https://blog-app-3-vn5y.onrender.com");
      setBlogs(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getBlogs();
  }, []);


  const addBlog = async (e) => {
    e.preventDefault();

    try {
      let response;

      if (editingBlogId) {
        response = await axios.put(
          `https://blog-app-3-vn5y.onrender.com/blog/update?id=${editingBlogId}`,
          { title, description, category },
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );
      } else {
        response = await axios.post(
          "https://blog-app-3-vn5y.onrender.com/blog/add",
          { title, description, category },
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );
      }

      if (typeof response.data === "string") {
        alert(response.data);

        if (response.data !== "Blog deleted successfully") {
          return;
        }
      }

      setTitle("");
      setDescription("");
      setCategory("");
      setEditingBlogId(null);

      getBlogs();

      alert("Blog saved successfully!");

    } catch (error) {
      console.log(error);
      alert("Unable to save blog");
    }
  };


  const editBlog = (blog) => {
    setTitle(blog.title);
    setDescription(blog.description);
    setCategory(blog.category || "");
    setEditingBlogId(blog._id);

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };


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
        alert(response.data);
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


  const handleLogout = () => {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");
    setToken(null);
  };

  const filteredBlogs = blogs.filter((blog) => {
    const matchesSearch =
      blog.title.toLowerCase().includes(search.toLowerCase()) ||
      blog.description.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      blog.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="blog-home">

      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">
          Blog<span>Sphere.</span>
        </h2>
        <div className="search-box">
          <input
            type="text"
            placeholder="Search blogs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button>Search</button>
        </div>


        <div className="nav-buttons">
          {token ? (
            <>
              <button
                className="login-btn-home"
                onClick={() => navigate("/profile")}
              >
                My Profile
              </button>

              <button
                className="logout-btn"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <button
                className="login-btn-home"
                onClick={() => navigate("/login")}
              >
                Login
              </button>

              <button
                className="register-btn-home"
                onClick={() => navigate("/register")}
              >
                Get Started
              </button>
            </>
          )}
        </div>

      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">

          <span className="hero-tag">
            THE WORLD OF STORIES
          </span>

          <h1>
            Every Story Has
            <br />
            A <span>Beautiful Beginning.</span>
          </h1>

          <p>
            A place to express your thoughts, discover new ideas
            and share meaningful stories with the world.
          </p>

          {!token && (
            <button
              className="hero-btn"
              onClick={() => navigate("/register")}
            >
              Start Your Journey →
            </button>
          )}

        </div>
      </section>

      {/* Create Blog */}
      {token && (
        <section className="create-blog-section">

          <div className="create-blog">

            <div className="create-heading">
              <span>YOUR WRITING SPACE</span>
              <h2>Share Your Story</h2>
              <p>Every great idea deserves to be shared.</p>
            </div>

            <form onSubmit={addBlog}>

              <input
                type="text"
                placeholder="Give your story a title..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                required
              >
                <option value="">Select Category</option>
                <option value="Technology">Technology</option>
                <option value="Cricket">Cricket</option>
                <option value="Movies">Movies</option>
                <option value="Education">Education</option>
                <option value="Lifestyle">Lifestyle</option>
                <option value="Travel">Travel</option>
              </select>

              <textarea
                placeholder="Start writing your story..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
              />

              <button type="submit" className="publish-btn">
                {editingBlogId ? "Update Story →" : "Publish Story →"}
              </button>

              {editingBlogId && (
                <button
                  type="button"
                  onClick={() => {
                    setTitle("");
                    setDescription("");
                    setCategory("");
                    setEditingBlogId(null);
                  }}
                >
                  Cancel
                </button>
              )}

            </form>

          </div>

        </section>
      )}

      {/* All Blogs */}
      <section className="blogs-section">

        <div className="blogs-heading">

          <div>
            <span>FRESH PERSPECTIVES</span>
            <h2>Explore Stories</h2>
          </div>

          <p>
            Discover thoughts, experiences and ideas
            shared by our community.
          </p>

        </div>
        <div className="category-filter">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="All">All Categories</option>
            <option value="Technology">Technology</option>
            <option value="Cricket">Cricket</option>
            <option value="Movies">Movies</option>
            <option value="Education">Education</option>
            <option value="Lifestyle">Lifestyle</option>
            <option value="Travel">Travel</option>
          </select>
        </div>

        <div className="blog-grid">

          {filteredBlogs.length === 0 ? (
            <div className="no-blogs">
              <h3>No stories yet</h3>
              <p>Be the first to share something meaningful.</p>
            </div>
          ) : (
            filteredBlogs.map((blog) => (
              <div className="blog-card" key={blog._id}>

                <div className="blog-card-top">
                  <span>✦ BLOG STORY</span>
                  <span>✦ {blog.category || "Other"}</span>
                </div>

                <h3>{blog.title}</h3>

                <p>
                  {blog.description.length > 150
                    ? blog.description.slice(0, 150) + "..."
                    : blog.description}
                </p>

                {blog.description.length > 150 && (
                  <button
                    className="read-more-btn"
                    onClick={() => navigate(`/blog/${blog._id}`)}
                  >
                    Read More →
                  </button>
                )}

                {token && user && user._id === blog.author && (
                  <div className="blog-actions">

                    <button
                      className="edit-btn"
                      onClick={() => editBlog(blog)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => deleteBlog(blog._id)}
                    >
                      Delete
                    </button>

                  </div>
                )}

                <div className="blog-card-footer">
                  <span>READ & DISCOVER</span>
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

        <p>
          Think. Write. Inspire.
        </p>

        <small>
          © 2026 BlogSphere. All rights reserved.
        </small>

      </footer>

    </div>
  );
};

export default BlogHome;
