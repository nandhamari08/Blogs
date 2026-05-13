import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { ChevronRight, Share2, Globe } from 'lucide-react';
import { motion } from 'framer-motion';
import blogsData from '../data/blogs.json';
import type { Blog } from '../types/blog';
import BackButton from '../components/BackButton';

const BlogDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const blog = blogsData.find(b => b.id === Number(id)) as Blog | undefined;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!blog) {
    return (
      <div className="pt-48 pb-32 text-center container-custom">
        <h2 className="text-4xl font-display font-black text-slate-900 mb-6">Post not found</h2>
        <BackButton />
      </div>
    );
  }

  return (
    <div className="pt-32 pb-32 bg-white">
      <article className="container-custom max-w-4xl mx-auto">
        {/* Simple Header */}
        <header className="mb-12">
          <div className="mb-8">
            <BackButton />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 text-primary-600 font-bold text-xs uppercase tracking-widest mb-6"
          >
            <span>{blog.category}</span>
            <ChevronRight size={14} />
            <span className="text-slate-400">Article</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-display font-black text-slate-900 mb-8 leading-tight tracking-tight"
          >
            {blog.title}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex items-center justify-between py-6 border-y border-slate-100"
          >
            <div className="flex items-center gap-4">
              <img src={blog.authorImage} alt={blog.author} className="w-12 h-12 rounded-full object-cover shadow-sm" />
              <div>
                <h4 className="font-bold text-slate-900 text-sm">{blog.author}</h4>
                <p className="text-xs text-slate-500 font-medium">{blog.date} • {blog.readTime}</p>
              </div>
            </div>

            <div className="flex gap-2">
              <button className="p-2 hover:bg-slate-50 rounded-lg transition-all text-slate-400 hover:text-primary-600">
                <Share2 size={18} />
              </button>
              <button className="p-2 hover:bg-slate-50 rounded-lg transition-all text-slate-400 hover:text-primary-600">
                <Globe size={18} />
              </button>
            </div>
          </motion.div>
        </header>

        {/* Neat Featured Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="aspect-[16/9] rounded-3xl overflow-hidden mb-16 shadow-lg border border-slate-100"
        >
          <img src={blog.image} alt={blog.title} className="w-full h-full object-cover" />
        </motion.div>

        {/* Clean Content Area */}
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="prose prose-slate prose-lg max-w-none"
          >
            <div
              className="text-slate-600 leading-relaxed text-lg"
              dangerouslySetInnerHTML={{ __html: blog.content.replace(/\n/g, '<br/><br/>') }}
            />
          </motion.div>

          {/* Simple Tags */}
          {blog.tags && (
            <div className="mt-12 pt-8 border-t border-slate-100 flex flex-wrap gap-2">
              {blog.tags.map(tag => (
                <span key={tag} className="px-3 py-1 bg-slate-50 text-slate-500 rounded-lg text-xs font-bold uppercase tracking-wider">
                  #{tag}
                </span>
              ))}
            </div>
          )}

        </div>
      </article>
    </div>
  );
};

export default BlogDetails;
