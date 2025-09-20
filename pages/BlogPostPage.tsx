
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { BLOG_POSTS } from '../constants';

const BlogPostPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const post = BLOG_POSTS.find(p => p.id === id);

  if (!post) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <h1 className="text-2xl font-bold">Post not found</h1>
        <Link to="/blog" className="text-[#D4AF37] hover:underline mt-4 inline-block">Back to Blog</Link>
      </div>
    );
  }

  return (
    <div className="bg-white py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <article className="max-w-3xl mx-auto">
          <header className="mb-8">
            <h1 className="text-4xl md:text-5xl font-extrabold text-[#0C3B2E] leading-tight mb-4">{post.title}</h1>
            <p className="text-gray-500">
              By <span className="font-semibold text-gray-700">{post.author}</span> on {post.date}
            </p>
          </header>
          <img src={post.imageUrl} alt={post.title} className="w-full rounded-lg shadow-lg mb-8" />
          <div
            className="prose prose-lg max-w-none"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
          <div className="mt-12 text-center">
            <Link to="/blog" className="bg-[#0C3B2E] text-white py-2 px-6 rounded-md hover:bg-opacity-80 transition-colors">
                &larr; Back to All Posts
            </Link>
          </div>
        </article>
      </div>
    </div>
  );
};

export default BlogPostPage;
