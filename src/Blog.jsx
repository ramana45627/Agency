import React from "react";
import "./Blog.css";

function Blog() {
  const blogPosts = [
    {
      id: 1,
      image: "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg",
      title: "React Blog",
      subtitle: "Getting Started with React",
      description: "Learn the basics of React and how to build modern web apps easily."
    },
    {
      id: 2,
      image: "https://upload.wikimedia.org/wikipedia/commons/6/6a/JavaScript-logo.png",
      title: "JavaScript Blog",
      subtitle: "Why JavaScript is Everywhere",
      description: "From frontend to backend, JavaScript powers the web."
    },
    {
      id: 3,
      image: "https://upload.wikimedia.org/wikipedia/commons/d/d5/CSS3_logo_and_wordmark.svg",
      title: "CSS Blog",
      subtitle: "CSS Tips for Beginners",
      description: "Some easy CSS tricks to make your websites look professional."
    }
  ];

  return (
    <div className="blog">
      <h2>My Blog</h2>

      <div className="blog-list">
        {blogPosts.map((post) => (
          <div className="blog-card" key={post.id}>
            <img src={post.image} alt={post.title} />
            <h3>{post.title}</h3>
            <h4>{post.subtitle}</h4>
            <p>{post.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Blog;
