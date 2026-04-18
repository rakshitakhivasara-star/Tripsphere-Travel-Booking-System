import React from 'react';
import './BlogSection.css';

// Stable Pexels CDN URLs for blog post images
const BP = (id) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=800`;

const BLOG_POSTS = [
  {
    id: 1,
    title: "Hidden Gems of Rajasthan: Beyond the Forts",
    excerpt: "Discover the secret stepwells, vibrant bazaars, and traditional crafts that most tourists miss in the Pink City and its surroundings.",
    author: "Arjun Sharma",
    date: "April 12, 2024",
    image: BP(3581823),   // Rajasthan fort / pink city
    readTime: "5 min read",
    tag: "Culture"
  },
  {
    id: 2,
    title: "A Foodie's Guide to Old Delhi's Street Food",
    excerpt: "From the spicy paranthas of Gali Paranthe Wali to the sweet Jalebis of Chandni Chowk — embark on an unforgettable culinary journey.",
    author: "Priya Das",
    date: "April 10, 2024",
    image: BP(1640777),   // Indian street food colourful
    readTime: "8 min read",
    tag: "Food"
  },
  {
    id: 3,
    title: "Backpacking through the Himalayas on a Budget",
    excerpt: "How I traveled across Spiti Valley and Manali with less than ₹20,000. Tips on local homestays, cheap permits, and hidden trails.",
    author: "Rohan Varma",
    date: "April 8, 2024",
    image: BP(1366919),   // Himalayan mountain trekking
    readTime: "6 min read",
    tag: "Adventure"
  },
  {
    id: 4,
    title: "Kerala's Backwaters: A Houseboat Diary",
    excerpt: "Floating through Alleppey's emerald canals on a traditional kettuvallam — sunsets, fresh fish curry, and absolute silence.",
    author: "Meera Iyer",
    date: "March 25, 2024",
    image: BP(1007657),   // Kerala backwater houseboat
    readTime: "7 min read",
    tag: "Nature"
  },
  {
    id: 5,
    title: "Varanasi at Dawn: A Spiritual Awakening",
    excerpt: "Taking a boat down the Ganges as the Ganga Aarti lamps flicker in the mist — a morning that changes how you see life forever.",
    author: "Siddharth Rao",
    date: "March 18, 2024",
    image: BP(3537383),   // Varanasi ghats oil lamps
    readTime: "5 min read",
    tag: "Spiritual"
  },
  {
    id: 6,
    title: "Goa Beyond the Beaches: Churches, Spice Farms & Waterfalls",
    excerpt: "The Portuguese heritage, colonial churches, aromatic spice plantations, and the hidden roar of Dudhsagar — Goa's quieter, richer side.",
    author: "Natasha Fernandes",
    date: "March 10, 2024",
    image: BP(962464),    // Goa tropical beach palms
    readTime: "9 min read",
    tag: "Explore"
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