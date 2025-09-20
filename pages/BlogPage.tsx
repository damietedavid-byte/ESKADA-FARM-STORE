
import React from 'react';
import { Link } from 'react-router-dom';
import { BLOG_POSTS } from '../constants';

const BlogPage: React.FC = () => {
  return (
    <div className="bg-gray-50 py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-[#0C3B2E]">Eskada Insights</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
            Agricultural and business insights to help you grow.
          </p>
        </header>

        <main className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {BLOG_POSTS.map((post) => (
            <Link to={`/blog/${post.id}`} key={post.id} className="group block bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <img src={post.imageUrl} alt={post.title} className="w-full h-48 object-cover" />
              <div className="p-6">
                <p className="text-sm text-gray-500">{post.date} &bull; by {post.author}</p>
                <h2 className="text-xl font-bold text-gray-800 mt-2 mb-3 group-hover:text-[#0C3B2E] transition-colors">{post.title}</h2>
                <p className="text-gray-600 leading-relaxed">{post.excerpt}</p>
                 <span className="inline-block mt-4 font-semibold text-[#D4AF37] group-hover:underline">
                  Read More &rarr;
                </span>
              </div>
            </Link>
          ))}
        </main>
      </div>
    </div>
  );
};

export default BlogPage;
