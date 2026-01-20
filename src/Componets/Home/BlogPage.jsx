import React from "react";
import { motion } from "framer-motion";

const blogs = [
  {
    id: 1,
    title: "The Art of Luxury Living",
    desc: "Discover how to add elegance and comfort to your home lifestyle.",
    img: "https://images.unsplash.com/photo-1560184897-6c6a664a4d69?auto=format&fit=crop&w=800&q=80",
    date: "Jan 10, 2026",
  },
  {
    id: 2,
    title: "Top 10 Interior Design Trends",
    desc: "Stay updated with the latest interior design trends for 2026.",
    img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80",
    date: "Jan 12, 2026",
  },
  {
    id: 3,
    title: "How to Choose the Perfect Lighting",
    desc: "Lighting can make or break your space. Learn how to select it right.",
    img: "https://images.unsplash.com/photo-1582719478180-2f7b2c38e8da?auto=format&fit=crop&w=800&q=80",
    date: "Jan 15, 2026",
  },
  {
    id: 4,
    title: "Maximize Small Spaces",
    desc: "Smart hacks to make your small apartment feel spacious and cozy.",
    img: "https://images.unsplash.com/photo-1556911073-52527ac437e4?auto=format&fit=crop&w=800&q=80",
    date: "Jan 18, 2026",
  },
];

const BlogPage = () => {
  return (
    <section className="bg-gray-900 text-white min-h-screen py-20 px-6">
      
      {/* Hero */}
      <div className="max-w-5xl mx-auto text-center mb-16">
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-bold mb-4"
        >
          Our Blog
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-gray-400 text-lg md:text-xl"
        >
          Insights, tips, and stories to inspire your lifestyle.
        </motion.p>
      </div>

      {/* Blog Cards */}
      <div className="max-w-7xl mx-auto grid gap-10 md:grid-cols-2 lg:grid-cols-3">
        {blogs.map((blog) => (
          <motion.div
            key={blog.id}
            whileHover={{ scale: 1.05, y: -5 }}
            className="bg-gray-800 rounded-2xl overflow-hidden shadow-lg cursor-pointer transition"
          >
            <img
              src={blog.img}
              alt={blog.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-2">{blog.title}</h3>
              <p className="text-gray-400 mb-4 text-sm">{blog.desc}</p>
              <span className="text-gray-500 text-xs">{blog.date}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default BlogPage;
