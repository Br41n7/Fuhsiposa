
import React, { useState, useMemo } from 'react';
import { PUBLICATIONS } from '../constants';

const PublicationHub: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [yearFilter, setYearFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');

  const categories = useMemo(() => ['All', ...new Set(PUBLICATIONS.map(p => p.category))], []);
  const years = useMemo(() => ['All', ...new Set(PUBLICATIONS.map(p => p.year.toString()))].sort().reverse(), []);

  const filteredPublications = useMemo(() => {
    return PUBLICATIONS.filter(p => {
      const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           p.author.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesYear = yearFilter === 'All' || p.year.toString() === yearFilter;
      const matchesCategory = categoryFilter === 'All' || p.category === categoryFilter;
      return matchesSearch && matchesYear && matchesCategory;
    });
  }, [searchTerm, yearFilter, categoryFilter]);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
      <div className="p-8 border-b border-slate-100 bg-slate-50/50">
        <h3 className="text-2xl font-serif font-bold text-slate-900 mb-6">Publication Database</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-2">
            <input 
              type="text"
              placeholder="Search title, author or abstract..."
              className="w-full px-4 py-2 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <select 
            className="px-4 py-2 bg-white border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
            value={yearFilter}
            onChange={(e) => setYearFilter(e.target.value)}
          >
            <option value="All">All Years</option>
            {years.filter(y => y !== 'All').map(y => <option key={y} value={y}>{y}</option>)}
          </select>
          <select 
            className="px-4 py-2 bg-white border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option value="All">All Categories</option>
            {categories.filter(c => c !== 'All').map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>

      <div className="divide-y divide-slate-100 max-h-[600px] overflow-y-auto custom-scrollbar">
        {filteredPublications.length > 0 ? (
          filteredPublications.map(pub => (
            <div key={pub.id} className="p-8 hover:bg-slate-50 transition-colors group">
              <div className="flex justify-between items-start mb-2">
                <span className="text-[10px] font-bold tracking-widest text-indigo-900 bg-indigo-50 px-2 py-1 rounded uppercase">
                  {pub.category} • {pub.year}
                </span>
                <span className="text-xs font-mono text-slate-400">{pub.id}</span>
              </div>
              <h4 className="text-xl font-serif text-slate-900 mb-2 group-hover:text-indigo-900 transition-colors">{pub.title}</h4>
              <p className="text-sm font-medium text-slate-700 mb-3">By {pub.author}</p>
              <p className="text-slate-500 text-sm leading-relaxed mb-4 line-clamp-2 italic">{pub.abstract}</p>
              <a 
                href={pub.link} 
                className="inline-flex items-center text-xs font-bold text-indigo-900 hover:text-indigo-700 uppercase tracking-widest"
              >
                Read Full Paper 
                <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
            </div>
          ))
        ) : (
          <div className="p-12 text-center text-slate-500 italic">No publications found matching your criteria.</div>
        )}
      </div>
    </div>
  );
};

export default PublicationHub;
