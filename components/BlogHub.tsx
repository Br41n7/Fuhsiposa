
import React, { useState } from 'react';
import { BLOG_POSTS } from '../constants';
import { BlogPost } from '../types';

const BlogHub: React.FC = () => {
  const [posts, setPosts] = useState<BlogPost[]>(BLOG_POSTS);
  const [activeCategory, setActiveCategory] = useState('All');
  const [isPublishing, setIsPublishing] = useState(false);
  const [newPost, setNewPost] = useState({
    title: '',
    author: '',
    category: 'Clinical Research',
    excerpt: '',
    imageUrl: 'https://images.unsplash.com/photo-1532187875605-1ef6c237a1e0?auto=format&fit=crop&q=80&w=800'
  });

  const categories = ['All', ...new Set(posts.map(post => post.category))];

  const filteredPosts = activeCategory === 'All' 
    ? posts 
    : posts.filter(post => post.category === activeCategory);

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    const post: BlogPost = {
      id: `b${posts.length + 1}`,
      ...newPost,
      content: 'Detailed content coming soon...',
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
      readTime: '5 min'
    };
    setPosts([post, ...posts]);
    setIsPublishing(false);
    setNewPost({
      title: '',
      author: '',
      category: 'Clinical Research',
      excerpt: '',
      imageUrl: 'https://images.unsplash.com/photo-1532187875605-1ef6c237a1e0?auto=format&fit=crop&q=80&w=800'
    });
  };

  return (
    <section id="blog" className="py-32 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-indigo-900 mb-4 block">Knowledge Share</span>
            <h2 className="text-4xl font-serif text-slate-900 mb-4">Research Insights</h2>
            <p className="text-slate-500">Deep dives into our latest discoveries and clinical perspectives.</p>
          </div>
          <div className="flex flex-col items-end gap-4">
            <button 
              onClick={() => setIsPublishing(!isPublishing)}
              className="bg-indigo-900 text-white px-6 py-2.5 rounded text-[11px] font-bold uppercase tracking-widest shadow-lg hover:bg-indigo-800 transition-all"
            >
              {isPublishing ? 'Cancel Publishing' : 'Publish New Insight'}
            </button>
            <div className="flex flex-wrap gap-2">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
                    activeCategory === cat 
                    ? 'bg-indigo-900 text-white shadow-md' 
                    : 'bg-white text-slate-500 hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {isPublishing && (
          <div className="mb-16 bg-white p-8 rounded-3xl shadow-xl border border-indigo-100 animate-in fade-in slide-in-from-top-4 duration-500">
            <h3 className="text-2xl font-serif text-slate-900 mb-8">Draft New Publication</h3>
            <form onSubmit={handlePublish} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2 block">Article Title</label>
                  <input 
                    required
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 outline-none focus:ring-1 focus:ring-indigo-500 transition-all"
                    value={newPost.title}
                    onChange={e => setNewPost({...newPost, title: e.target.value})}
                    placeholder="e.g. Advancements in Haptic Feedback"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2 block">Primary Author</label>
                  <input 
                    required
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 outline-none focus:ring-1 focus:ring-indigo-500 transition-all"
                    value={newPost.author}
                    onChange={e => setNewPost({...newPost, author: e.target.value})}
                    placeholder="Full Name"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2 block">Research Category</label>
                  <select 
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 outline-none focus:ring-1 focus:ring-indigo-500 transition-all"
                    value={newPost.category}
                    onChange={e => setNewPost({...newPost, category: e.target.value})}
                  >
                    <option>Clinical Research</option>
                    <option>Neural Science</option>
                    <option>Robotics</option>
                    <option>Prosthetics</option>
                  </select>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2 block">Abstract / Excerpt</label>
                  <textarea 
                    required
                    rows={4}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 outline-none focus:ring-1 focus:ring-indigo-500 transition-all"
                    value={newPost.excerpt}
                    onChange={e => setNewPost({...newPost, excerpt: e.target.value})}
                    placeholder="A brief summary of the research insight..."
                  />
                </div>
                <button 
                  type="submit"
                  className="w-full bg-indigo-900 text-white font-bold py-4 rounded-lg hover:bg-indigo-800 transition-all uppercase tracking-widest text-xs shadow-xl"
                >
                  Confirm & Post to Hub
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {filteredPosts.map(post => (
            <article key={post.id} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col h-full border border-slate-100">
              <div className="aspect-video overflow-hidden">
                <img 
                  src={post.imageUrl} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                />
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <div className="flex items-center space-x-4 mb-4">
                  <span className="text-[10px] font-bold tracking-widest uppercase text-indigo-900 bg-indigo-50 px-2 py-1 rounded">
                    {post.category}
                  </span>
                  <span className="text-xs text-slate-400 font-medium">{post.date}</span>
                </div>
                <h3 className="text-xl font-serif text-slate-900 mb-4 leading-tight group-hover:text-indigo-900 transition-colors">
                  {post.title}
                </h3>
                <p className="text-slate-500 text-sm mb-6 flex-grow leading-relaxed italic line-clamp-3">
                  "{post.excerpt}"
                </p>
                <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-xs font-bold text-slate-700 uppercase tracking-wider">
                    <div className="w-6 h-6 rounded-full bg-indigo-100 flex items-center justify-center text-[8px] text-indigo-900 font-bold">
                      {post.author.charAt(0)}
                    </div>
                    <span>{post.author}</span>
                  </div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                    {post.readTime}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogHub;
