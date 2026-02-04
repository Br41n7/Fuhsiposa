
import React, { useState, useEffect } from 'react';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      
      const sections = ['hero', 'about', 'faculty', 'publications', 'blog', 'research', 'contact'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Faculty', href: '#faculty', id: 'faculty' },
    { name: 'Journal', href: '#publications', id: 'publications' },
    { name: 'Insights', href: '#blog', id: 'blog' },
    { name: 'Research', href: '#research', id: 'research' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMenuOpen(false);
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-[60] bg-slate-900 transition-all duration-500 lg:hidden ${isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="flex flex-col h-full p-12">
          <div className="flex justify-between items-center mb-16">
            <span className="text-2xl font-serif font-bold text-white tracking-tight">FUHSIPOSA</span>
            <button onClick={() => setIsMenuOpen(false)} className="text-white p-2">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
          <div className="flex flex-col space-y-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`text-3xl font-serif transition-all ${activeSection === link.id ? 'text-indigo-400' : 'text-slate-400'}`}
              >
                {link.name}
              </a>
            ))}
          </div>
          <div className="mt-auto border-t border-white/10 pt-12">
            <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-4">Get In Touch</p>
            <p className="text-white text-lg">admin@fuhsiposa.edu</p>
          </div>
        </div>
      </div>

      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'glass-nav shadow-lg py-4' : 'bg-transparent py-8'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <a href="#hero" onClick={(e) => handleNavClick(e, '#hero')} className="flex items-center space-x-2 group">
            <div className={`w-10 h-10 transition-colors duration-500 rounded flex items-center justify-center font-serif font-bold italic text-xl ${isScrolled ? 'bg-indigo-900 text-white' : 'bg-white text-indigo-900'}`}>
              F
            </div>
            <span className={`text-xl font-serif font-bold tracking-tight transition-colors duration-500 ${isScrolled ? 'text-slate-900' : 'text-white'}`}>
              FUHSIPOSA
            </span>
          </a>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-10">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`text-[11px] font-bold transition-all uppercase tracking-[0.2em] relative py-1 ${
                  activeSection === link.id
                    ? (isScrolled ? 'text-indigo-900' : 'text-white')
                    : (isScrolled ? 'text-slate-500 hover:text-slate-900' : 'text-slate-300 hover:text-white')
                }`}
              >
                {link.name}
                {activeSection === link.id && (
                  <span className={`absolute bottom-0 left-0 w-full h-0.5 transition-all duration-300 ${isScrolled ? 'bg-indigo-900' : 'bg-white'}`} />
                )}
              </a>
            ))}
            <a 
              href="#contact" 
              onClick={(e) => handleNavClick(e, '#contact')}
              className={`px-6 py-2.5 rounded text-[11px] font-bold uppercase tracking-widest transition-all ${
                isScrolled 
                ? 'bg-indigo-900 text-white shadow-md hover:bg-indigo-800 hover:-translate-y-0.5' 
                : 'bg-white/10 text-white border border-white/20 hover:bg-white/20'
              }`}
            >
              Partner With Us
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setIsMenuOpen(true)}
            className={`md:hidden p-2 rounded-lg transition-colors ${isScrolled ? 'text-slate-900 bg-slate-100' : 'text-white bg-white/10'}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </button>
        </div>
      </nav>

      <main className="flex-grow">
        {children}
      </main>

      <footer className="bg-slate-900 text-white pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center space-x-2 mb-8">
                <div className="w-10 h-10 bg-white rounded flex items-center justify-center text-indigo-900 font-serif font-bold italic text-xl">F</div>
                <span className="text-2xl font-serif font-bold tracking-tight">FUHSIPOSA</span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed font-light">
                Advancing human mobility through rigorous peer-reviewed research and next-generation clinical technology.
              </p>
            </div>
            
            <div>
              <h4 className="font-serif text-lg mb-8 text-white">Academic Focus</h4>
              <ul className="space-y-4 text-xs font-bold uppercase tracking-widest text-slate-500">
                <li><a href="#" className="hover:text-indigo-400 transition-colors">Micro-Kinetics</a></li>
                <li><a href="#" className="hover:text-indigo-400 transition-colors">Neural Plasticity</a></li>
                <li><a href="#" className="hover:text-indigo-400 transition-colors">Soft Robotics</a></li>
                <li><a href="#" className="hover:text-indigo-400 transition-colors">Gait Analysis</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-serif text-lg mb-8 text-white">Institutional</h4>
              <ul className="space-y-4 text-xs font-bold uppercase tracking-widest text-slate-500">
                <li><a href="#faculty" className="hover:text-indigo-400 transition-colors">Faculty Directory</a></li>
                <li><a href="#publications" className="hover:text-indigo-400 transition-colors">Journal Archive</a></li>
                <li><a href="#blog" className="hover:text-indigo-400 transition-colors">Research Blog</a></li>
                <li><a href="#contact" className="hover:text-indigo-400 transition-colors">Contact Ethics Board</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-serif text-lg mb-8 text-white">Insights Monthly</h4>
              <p className="text-xs text-slate-500 mb-6 font-bold uppercase tracking-widest leading-relaxed">Join 5k+ professionals receiving our clinical breakthroughs.</p>
              <div className="flex flex-col space-y-3">
                <input 
                  type="email" 
                  placeholder="Clinical Email Address" 
                  className="bg-slate-800 border-none px-4 py-3 text-sm w-full focus:ring-2 focus:ring-indigo-500 rounded outline-none transition-all"
                />
                <button className="bg-white text-slate-900 px-4 py-3 text-xs font-bold uppercase tracking-[0.2em] rounded hover:bg-indigo-50 transition-colors shadow-lg">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
          
          <div className="border-t border-slate-800/50 pt-10 flex flex-col md:flex-row justify-between items-center text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 space-y-6 md:space-y-0">
            <p>© 2024 FUHSIPOSA Research Institute. Excellence In Motion.</p>
            <div className="flex space-x-8">
              <a href="#" className="hover:text-white transition-colors">Patient Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Ethical Guidelines</a>
              <a href="#" className="hover:text-white transition-colors">Academic Standards</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
