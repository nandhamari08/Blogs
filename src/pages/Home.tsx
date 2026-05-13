import React, { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import BlogCard from '../components/BlogCard';
import blogsData from '../data/blogs.json';
import type { Blog } from '../types/blog';

const Home: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(() => {
    const cats = ['All', ...new Set(blogsData.map(blog => blog.category))];
    return cats;
  }, []);

  const filteredBlogs = useMemo(() => {
    return blogsData.filter(blog => {
      const matchesSearch = blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        blog.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || blog.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="relative pt-32 pb-32 overflow-hidden">
      {/* Premium Background Elements */}
      <div className="aurora-bg">
        <div className="aurora-blob bg-primary-400 -top-20 -left-20"></div>
        <div className="aurora-blob bg-indigo-400 top-1/4 -right-20" style={{ animationDelay: '-5s' }}></div>
        <div className="aurora-blob bg-rose-300 bottom-0 left-1/4" style={{ animationDelay: '-10s' }}></div>
      </div>

      {/* Modern Search & Filter Section */}
      <section className="relative mb-20">
        <div className="container-custom">
          <div className="max-w-5xl mx-auto">
            {/* Unified Search Bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative mb-12"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary-500/20 to-indigo-500/20 blur-3xl opacity-30 -z-10"></div>
              <div className="bg-white/80 backdrop-blur-xl border border-white rounded-[2rem] p-2 flex items-center shadow-[0_20px_50px_rgba(0,0,0,0.04)] group focus-within:shadow-[0_20px_60px_rgba(124,58,237,0.1)] transition-all duration-500">
                <div className="pl-6 pr-4 text-slate-400 group-focus-within:text-primary-500 transition-colors">
                  <Search size={24} />
                </div>
                <input
                  type="text"
                  placeholder="Search articles, topics or authors..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 bg-transparent border-none py-5 text-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-0 font-medium"
                />
                <div className="hidden md:flex items-center gap-2 pr-4">
                  <div className="flex items-center gap-1.5 px-3 py-2 bg-slate-50 rounded-xl border border-slate-100 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    <span>Showing {filteredBlogs.length} results</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Premium Category Filter */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="flex flex-wrap items-center justify-center gap-3"
            >
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative px-8 py-3 rounded-2xl text-sm font-black uppercase tracking-widest transition-all duration-500 overflow-hidden ${selectedCategory === cat
                    ? 'text-white'
                    : 'text-slate-500 hover:text-slate-900 bg-white shadow-sm border border-slate-100'
                    }`}
                >
                  {selectedCategory === cat && (
                    <motion.div
                      layoutId="activeCategory"
                      className="absolute inset-0 bg-gradient-to-r from-primary-600 to-indigo-600"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Blogs Grid */}
      <section className="container-custom min-h-[400px]">
        <AnimatePresence mode="popLayout">
          {filteredBlogs.length > 0 ? (
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
            >
              {filteredBlogs.map((blog, index) => (
                <BlogCard key={blog.id} blog={blog as Blog} index={index} />
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="py-32 text-center bg-white/50 backdrop-blur-sm rounded-[3rem] border border-slate-100"
            >
              <div className="inline-flex items-center justify-center w-24 h-24 bg-slate-50 rounded-full mb-8 border border-slate-100 shadow-inner">
                <Search size={40} className="text-slate-300" />
              </div>
              <h3 className="text-4xl font-display font-black text-slate-900 mb-4">No results found</h3>
              <p className="text-slate-500 text-lg max-w-md mx-auto mb-10 font-medium">We couldn't find any articles matching "{searchQuery}". Try something else!</p>
              <button
                onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
                className="btn-primary inline-flex"
              >
                Clear all filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </div>
  );
};

export default Home;
