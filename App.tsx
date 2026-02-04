
import React, { useEffect, useState } from 'react';
import Layout from './components/Layout';
import PublicationHub from './components/PublicationHub';
import ContactSection from './components/ContactSection';
import BlogHub from './components/BlogHub';
import FacultySection from './components/FacultySection';
import ResearchProjects from './components/ResearchProjects';
import ResearchImpactVisualization from './components/ResearchImpactVisualization';

const App: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1920" alt="Medical Engineering" className="w-full h-full object-cover opacity-30 grayscale" />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/40 via-slate-900/60 to-slate-900"></div>
        </div>
        <div className={`relative z-10 max-w-5xl mx-auto px-6 text-center transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
          <span className="inline-block text-indigo-400 font-bold tracking-[0.5em] text-[10px] mb-10 uppercase border-b border-indigo-400/30 pb-2">Institutional Excellence Since 1994</span>
          <h1 className="text-6xl md:text-9xl font-serif text-white mb-10 leading-[0.9] tracking-tighter">Human <span className="italic text-indigo-400">Mobility</span> <br /> Redefined</h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-14 leading-relaxed font-light">
            Empowering potential through the synthesis of neural mechanics and advanced bionics. We don't just restore movement; we restore autonomy.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8">
            <a 
              href="#publications" 
              onClick={(e) => handleSmoothScroll(e, 'publications')}
              className="bg-white text-slate-900 px-12 py-5 rounded font-bold tracking-[0.2em] text-[11px] hover:bg-indigo-50 transition-all uppercase shadow-[0_20px_50px_rgba(79,70,229,0.3)]"
            >
              Explore The Archive
            </a>
            <a 
              href="#about" 
              onClick={(e) => handleSmoothScroll(e, 'about')}
              className="group flex items-center space-x-3 text-white text-[11px] font-bold uppercase tracking-[0.2em] cursor-pointer"
            >
              <span className="border-b border-white/20 pb-1 group-hover:border-white transition-all">Our Mythology</span>
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="relative">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-indigo-900 mb-6 block">Our Philosophy</span>
            <h2 className="text-5xl font-serif mb-10 text-slate-900 leading-tight italic">Merging Biology <br /> with <span className="not-italic text-slate-400">Silicon</span></h2>
            <p className="text-slate-600 mb-8 text-lg leading-relaxed font-light">FUHSIPOSA operates at the bleeding edge of the neural-machine interface. Our team is dedicated to creating biocompatible systems that respond at the speed of thought.</p>
            <div className="grid grid-cols-2 gap-12 mt-16 pt-16 border-t border-slate-100">
              <div>
                <div className="text-4xl font-serif text-indigo-900 mb-2">98.4%</div>
                <div className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Gait Precision</div>
              </div>
              <div>
                <div className="text-4xl font-serif text-indigo-900 mb-2">4.1k</div>
                <div className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Patents Held</div>
              </div>
            </div>
          </div>
          <div className="relative rounded-2xl overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800" 
              alt="Medical Research" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-indigo-900/10 mix-blend-multiply"></div>
          </div>
        </div>
      </section>

      {/* Faculty Profiles with Social Links */}
      <FacultySection />

      {/* Publication Database */}
      <section id="publications" className="py-32 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16">
            <h2 className="text-4xl font-serif text-slate-900">Clinical Journal Hub</h2>
            <p className="text-slate-500 mt-3 font-medium">Access our latest verified findings and peer-reviewed studies.</p>
          </div>
          <PublicationHub />
        </div>
      </section>

      {/* Research Insights / Blog */}
      <BlogHub />

      {/* Research Showcase Section with D3 Visualization */}
      <section id="research" className="py-32 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-start gap-24 mb-20">
            <div className="lg:w-1/3">
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-indigo-900 mb-6 block">Our Impact</span>
              <h2 className="text-4xl font-serif mb-8 italic">Scientific Translation & Impact</h2>
              <p className="text-slate-500 mb-10 leading-relaxed font-light text-lg">We prioritize research that has direct clinical translation. Our index tracks progress from benchtop hypothesis to patient bedside autonomy, ensuring every discovery reaches those who need it most.</p>
              
              <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100">
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-indigo-900 mb-4">Quick Stats</h4>
                <div className="space-y-4">
                  <div className="flex justify-between items-center pb-4 border-b border-slate-200/60">
                    <span className="text-xs text-slate-500 font-medium">Active Collaborations</span>
                    <span className="text-sm font-serif font-bold text-slate-900">142</span>
                  </div>
                  <div className="flex justify-between items-center pb-4 border-b border-slate-200/60">
                    <span className="text-xs text-slate-500 font-medium">Global Partners</span>
                    <span className="text-sm font-serif font-bold text-slate-900">18 Countries</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-slate-500 font-medium">Project Completion Rate</span>
                    <span className="text-sm font-serif font-bold text-slate-900">92%</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:w-2/3 w-full">
              <ResearchImpactVisualization />
            </div>
          </div>

          <div className="mb-12">
            <h3 className="text-2xl font-serif text-slate-900">Active Research Portfolio</h3>
            <p className="text-slate-500 text-sm mt-1">Detailed overview of current and historical breakthroughs.</p>
          </div>
          
          <ResearchProjects />
        </div>
      </section>

      {/* Contact Section */}
      <ContactSection />
    </Layout>
  );
};

export default App;
