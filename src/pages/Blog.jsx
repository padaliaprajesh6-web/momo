import React, { useEffect } from "react";

const blogPosts = [
  {
    id: 1,
    title: "Top 5 Sneaker Trends in 2026",
    date: "January 1, 2026",
    author: "ShoeFlex Team",
    readTime: "5 min read",
    summary:
      "From chunky soles to minimalistic designs, explore the hottest sneaker trends shaping streetwear and performance footwear this year.",
  },
  {
    id: 2,
    title: "How to Style Your Sneakers for Any Occasion",
    date: "December 28, 2025",
    author: "Fashion Guru",
    readTime: "6 min read",
    summary:
      "Sneakers are no longer just for sports. Learn how to style them with casual outfits, smart wear, and even party looks.",
  },
  {
    id: 3,
    title: "Caring for Your Sneakers: Tips & Tricks",
    date: "December 20, 2025",
    author: "ShoeFlex Team",
    readTime: "4 min read",
    summary:
      "Keep your kicks looking fresh with proven cleaning methods, smart storage ideas, and long-term care techniques.",
  },
  {
    id: 4,
    title: "Tips & Tricks",
    date: "December 20, 2090",
    author: "ShoeFlex Team",
    readTime: "4 min read",
    summary:
      "Keep your kicks looking fresh with proven cleaning methods, smart storage ideas, and long-term care techniques.",
  },
  {
    id: 5,
    title: "Caring for Your Sneakers",
    date: "December 20, 2027",
    author: "ShoeFlex Team",
    readTime: "4 min read",
    summary:
      "Keep your kicks looking fresh with proven cleaning methods, smart storage ideas, and long-term care techniques.",
  },
];

const Blog = () => {
  useEffect(() => {
    document.title = "ShoeFlex | Blog";
  }, []);

  return (
    <section className="page">
      <h1 className="blog-title">Latest Sneaker Insights</h1>
      <p className="blog-subtitle">
        Expert tips, style guides, and sneaker culture updates curated by ShoeFlex.
      </p>

      <div className="blog-posts">
        {blogPosts.map((post) => (
          <article key={post.id} className="blog-card">
            <h2 className="blog-heading">{post.title}</h2>

            <div className="blog-meta">
              <span>{post.author}</span>
              <span>• {post.date}</span>
              <span>• {post.readTime}</span>
            </div>

            <p className="blog-summary">{post.summary}</p>

            <button className="read-more">Read More</button>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Blog;
