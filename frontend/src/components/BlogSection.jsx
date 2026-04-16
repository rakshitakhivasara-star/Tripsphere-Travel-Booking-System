import React from 'react';
import './BlogSection.css';

const BLOG_POSTS = [
  {
    id: 1,
    title: "Hidden Gems of Rajasthan: Beyond the Forts",
    excerpt: "Discover the secret stepwells and vibrant traditional crafts that tourists often miss in the Pink City...",
    author: "Arjun Sharma",
    date: "April 12, 2024",
    image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=800&q=80",
    readTime: "5 min read",
    tag: "Culture"
  },
  {
    id: 2,
    title: "A Foodie's Guide to Old Delhi's Street Food",
    excerpt: "From the spicy paranthas of Gali Paranthe Wali to the sweet Jalebis, embark on a culinary journey...",
    author: "Priya Das",
    date: "April 10, 2024",
    image: "https://images.unsplash.com/photo-1585933423012-b4425dd0c917?auto=format&fit=crop&w=800&q=80",
    readTime: "8 min read",
    tag: "Food"
  },
  {
    id: 3,
    title: "Backpacking through the Himalayas on a Budget",
    excerpt: "How I traveled across Spiti Valley and Manali with less than 20,000 INR. Tips on local stays...",
    author: "Rohan Varma",
    date: "April 8, 2024",
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80",
    readTime: "6 min read",
    tag: "Adventure"
  }
];

const BlogSection = () => {
  return (
    <section className="blog-section" id="blog">
      <div className="container">
        <div className="section-header text-center">
          <span className="subtitle">Traveler's Chronicles</span>
          <h2 className="title-font">Travel Blogs & Stories</h2>
          <p className="section-desc">Get inspired by real stories from travelers exploring the world with Tripsphere.</p>
        </div>

        <div className="blog-grid">
          {BLOG_POSTS.map(post => (
            <article key={post.id} className="blog-card animate-fade-up">
              <div className="blog-image-wrapper">
                <img src={post.image} alt={post.title} className="blog-image" />
                <span className="blog-tag">{post.tag}</span>
              </div>
              <div className="blog-content">
                <div className="blog-meta">
                  <span>{post.author}</span>
                  <span className="dot">•</span>
                  <span>{post.date}</span>
                </div>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <div className="blog-footer">
                  <span className="read-time">{post.readTime}</span>
                  <button className="read-more-btn">Read Story →</button>
                </div>
              </div>
            </article>
          ))}
        </div>
        
        <div className="text-center mt-4">
          <button className="btn-outline">Browse All Stories</button>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
