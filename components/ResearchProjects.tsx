
import React, { useState, useEffect } from 'react';
import { PROJECTS } from '../constants';
import { ResearchProject } from '../types';

const ResearchProjects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ResearchProject | null>(null);

  // Prevent background scroll when modal is open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [selectedProject]);

  return (
    <div className="relative">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {PROJECTS.map((project) => (
          <div 
            key={project.id} 
            onClick={() => setSelectedProject(project)}
            className="group bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col h-full relative cursor-pointer hover:-translate-y-1"
          >
            <div className="flex justify-between items-start mb-6">
              <div className="flex items-center space-x-2">
                <span className={`w-2 h-2 rounded-full ${
                  project.status === 'Ongoing' ? 'bg-emerald-500 animate-pulse' : 'bg-blue-500'
                }`} />
                <span className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full ${
                  project.status === 'Ongoing' 
                    ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100' 
                    : 'bg-blue-50 text-blue-700 ring-1 ring-blue-100'
                }`}>
                  {project.status}
                </span>
              </div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-50 px-2 py-1 rounded">
                {project.category}
              </span>
            </div>

            <h3 className="text-2xl font-serif text-slate-900 mb-4 group-hover:text-indigo-900 transition-colors">
              {project.title}
            </h3>

            <p className="text-slate-500 text-sm leading-relaxed mb-8 flex-grow line-clamp-3">
              {project.description}
            </p>

            <div className="pt-6 border-t border-slate-50">
              <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Principal Investigators</h4>
              <div className="flex flex-wrap gap-2">
                {project.leads.slice(0, 2).map((lead) => (
                  <span 
                    key={lead} 
                    className="inline-flex items-center px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-indigo-50 text-indigo-900"
                  >
                    {lead}
                  </span>
                ))}
                {project.leads.length > 2 && (
                  <span className="text-[10px] font-bold text-slate-400 px-2 py-0.5 italic">+{project.leads.length - 2} more</span>
                )}
              </div>
            </div>
            
            <div className="mt-6 flex items-center space-x-2">
              <div className="flex-grow bg-slate-100 h-1.5 rounded-full overflow-hidden">
                <div 
                  className="bg-indigo-900 h-full rounded-full transition-all duration-1000 delay-300" 
                  style={{ width: `${project.impactScore}%` }}
                />
              </div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                Impact: {project.impactScore}%
              </span>
            </div>
            
            <div className="absolute bottom-4 right-8 opacity-0 group-hover:opacity-100 transition-opacity flex items-center text-indigo-900 text-[10px] font-bold uppercase tracking-widest">
              View Details 
              <svg className="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
            </div>
          </div>
        ))}
      </div>

      {/* Project Modal Overlay */}
      <div 
        className={`fixed inset-0 z-[100] flex items-center justify-center p-6 transition-all duration-500 ${
          selectedProject ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div 
          className={`absolute inset-0 backdrop-blur-md animate-shimmer-overlay ${
            selectedProject ? 'opacity-100' : 'opacity-0'
          }`} 
          onClick={() => setSelectedProject(null)}
        />
        
        <div 
          className={`bg-white w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl relative z-10 transform transition-all duration-500 ${
            selectedProject ? 'scale-100 translate-y-0' : 'scale-95 translate-y-8'
          }`}
        >
          {selectedProject && (
            <div className="flex flex-col">
              <div className="relative h-48 bg-slate-900 p-12 flex items-end">
                <div className="absolute inset-0 overflow-hidden">
                   <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent z-10"></div>
                   <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full -mr-20 -mt-20"></div>
                </div>
                <div className="relative z-20 w-full">
                  <div className="flex items-center space-x-3 mb-2">
                    <span className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-white/10 text-white border border-white/20`}>
                      {selectedProject.category}
                    </span>
                    <span className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full ${
                      selectedProject.status === 'Ongoing' ? 'bg-emerald-500 text-white' : 'bg-blue-500 text-white'
                    }`}>
                      {selectedProject.status}
                    </span>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-serif text-white tracking-tight">{selectedProject.title}</h2>
                </div>
                {/* Enhanced Close Button with staggered animation */}
                <button 
                  onClick={() => setSelectedProject(null)}
                  className={`absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-700 z-30 text-white transform ${
                    selectedProject ? 'opacity-100 translate-x-0 rotate-0 scale-100 delay-500' : 'opacity-0 translate-x-4 rotate-90 scale-50'
                  }`}
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>

              <div className="p-12 overflow-y-auto max-h-[60vh] custom-scrollbar">
                <div className="mb-10">
                  <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em] mb-4">Research Objective</h4>
                  <p className="text-slate-600 text-lg leading-relaxed font-light">
                    {selectedProject.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-10 border-t border-slate-100">
                  <div>
                    <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em] mb-4">Project Leads</h4>
                    <div className="space-y-3">
                      {selectedProject.leads.map(lead => (
                        <div key={lead} className="flex items-center space-x-3 group">
                          <div className="w-8 h-8 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-xs font-bold text-indigo-900 group-hover:bg-indigo-900 group-hover:text-white transition-colors">
                            {lead.split(' ').pop()?.charAt(0)}
                          </div>
                          <span className="text-sm font-medium text-slate-700">{lead}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em] mb-4">Current Benchmark</h4>
                    <div className="mb-2 flex justify-between items-end">
                      <span className="text-2xl font-serif text-indigo-900">{selectedProject.impactScore}%</span>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Global Impact Score</span>
                    </div>
                    <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden mb-4">
                      <div 
                        className="bg-indigo-900 h-full rounded-full transition-all duration-1000" 
                        style={{ width: `${selectedProject.impactScore}%` }}
                      />
                    </div>
                    <p className="text-[10px] text-slate-400 leading-relaxed italic">
                      Metric based on clinical trials, patent citations, and peer-reviewed publication impact within the last fiscal year.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-8 bg-slate-50 border-t border-slate-100 flex justify-end">
                 <button 
                  onClick={() => setSelectedProject(null)}
                  className="px-8 py-3 bg-indigo-900 text-white text-xs font-bold uppercase tracking-widest rounded-lg hover:bg-indigo-800 transition-all shadow-lg"
                 >
                  Close Briefing
                 </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResearchProjects;
