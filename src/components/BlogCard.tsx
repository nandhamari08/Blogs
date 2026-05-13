import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Blog } from '../types/blog';

interface BlogCardProps {
  blog: Blog;
  index: number;
}

const BlogCard: React.FC<BlogCardProps> = ({ blog, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
      className="group relative flex flex-col bg-white rounded-[2.5rem] overflow-hidden border border-slate-100 shadow-[0_8px_30px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] transition-all duration-700"
    >
      {/* Image Container */}
      <div className="relative h-72 overflow-hidden m-3 rounded-[2rem]">
        <img 
          src={blog.image} 
          alt={blog.title} 
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
        
        <div className="absolute top-5 left-5">
          <span className="px-4 py-1.5 bg-white/90 backdrop-blur-md text-primary-700 text-[10px] font-black rounded-full uppercase tracking-[0.2em] border border-white/40 shadow-sm">
            {blog.category}
          </span>
        </div>

        <div className="absolute bottom-5 right-5 translate-y-12 group-hover:translate-y-0 transition-transform duration-500">
           <Link 
            to={`/blog/${blog.id}`}
            className="w-12 h-12 bg-primary-600 rounded-full flex items-center justify-center text-white shadow-xl shadow-primary-500/30 hover:bg-primary-700 transition-colors"
          >
            <ArrowUpRight size={24} />
          </Link>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-8 pb-8 pt-4 flex flex-col">
        {/* Meta Info */}
        <div className="flex items-center gap-5 text-[11px] text-slate-400 font-bold uppercase tracking-widest mb-5">
          <div className="flex items-center gap-2">
            <Calendar size={14} className="text-primary-500" />
            <span>{blog.date}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock size={14} className="text-primary-500" />
            <span>{blog.readTime}</span>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-2xl font-display font-extrabold text-slate-900 mb-4 group-hover:text-primary-600 transition-colors line-clamp-2 leading-[1.2]">
          {blog.title}
        </h3>

        {/* Excerpt */}
        <p className="text-slate-500 text-sm leading-relaxed mb-8 line-clamp-3 flex-1 font-medium">
          {blog.excerpt}
        </p>

        {/* Footer */}
        <div className="mt-auto flex items-center justify-between pt-6 border-t border-slate-50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-100 overflow-hidden ring-4 ring-slate-50 transition-all group-hover:ring-primary-50">
              <img src={blog.authorImage} alt={blog.author} className="w-full h-full object-cover" />
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-black text-slate-900">{blog.author}</span>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{blog.authorRole || 'Author'}</span>
            </div>
          </div>
          
          <Link 
            to={`/blog/${blog.id}`}
            className="flex items-center gap-2 text-primary-600 font-black text-xs uppercase tracking-widest hover:gap-3 transition-all"
          >
            <span>Read</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default BlogCard;
