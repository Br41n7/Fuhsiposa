
import React from 'react';
import { FACULTY } from '../constants';

const FacultySection: React.FC = () => {
  return (
    <section id="faculty" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-serif mb-4">Lead Researchers</h2>
          <p className="text-slate-500 max-w-xl mx-auto italic">Bridging human potential and bio-mechanical engineering.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {FACULTY.map((member) => (
            <div key={member.id} className="group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 hover:border-indigo-100 transition-all duration-500">
              <div className="h-72 overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700 relative">
                <img src={member.imageUrl} alt={member.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute bottom-4 right-4 flex space-x-2 translate-y-10 group-hover:translate-y-0 transition-transform duration-500">
                  {member.socials?.linkedin && (
                    <a href={member.socials.linkedin} target="_blank" rel="noreferrer" className="w-10 h-10 bg-white/90 backdrop-blur rounded-full flex items-center justify-center text-indigo-900 shadow hover:bg-indigo-900 hover:text-white transition-all">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                    </a>
                  )}
                  {member.socials?.scholar && (
                    <a href={member.socials.scholar} target="_blank" rel="noreferrer" className="w-10 h-10 bg-white/90 backdrop-blur rounded-full flex items-center justify-center text-indigo-900 shadow hover:bg-indigo-900 hover:text-white transition-all">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z"/><path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"/><path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"/></svg>
                    </a>
                  )}
                  {member.socials?.email && (
                    <a href={member.socials.email} className="w-10 h-10 bg-white/90 backdrop-blur rounded-full flex items-center justify-center text-indigo-900 shadow hover:bg-indigo-900 hover:text-white transition-all">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                    </a>
                  )}
                </div>
              </div>
              <div className="p-8 text-left">
                <h3 className="text-2xl font-serif text-slate-900 mb-1 leading-tight group-hover:text-indigo-900 transition-colors">{member.name}</h3>
                <p className="text-indigo-900 text-[10px] font-bold uppercase tracking-[0.2em] mb-4">{member.designation}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {member.interests.map(interest => (
                    <span key={interest} className="text-[10px] font-bold text-slate-400 border border-slate-100 px-2 py-0.5 rounded uppercase tracking-wider">
                      {interest}
                    </span>
                  ))}
                </div>
                <p className="text-slate-500 text-sm leading-relaxed line-clamp-3 italic">
                  "{member.bio}"
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FacultySection;
