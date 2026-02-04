
import React from 'react';

const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-slate-900 mb-4">Connect With Our Fellows</h2>
          <p className="text-slate-500 max-w-2xl mx-auto">Whether you're looking for collaboration or academic inquiry, our doors are open to visionary minds.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Map & Info */}
          <div className="space-y-8">
            <div className="h-[400px] w-full rounded-2xl overflow-hidden shadow-lg border border-slate-100 grayscale hover:grayscale-0 transition-all duration-700">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2429.58285517242!2d-1.2575!3d51.7589!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4876c6a9ef8c485b%3A0xd2ff1883a001afed!2sUniversity%20of%20Oxford!5e0!3m2!1sen!2suk!4v1700000000000!5m2!1sen!2suk" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
                <h4 className="font-bold text-slate-900 mb-2">Campus HQ</h4>
                <p className="text-slate-500 text-sm">Oxford Research District,<br />Building 24A, Science Park</p>
              </div>
              <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
                <h4 className="font-bold text-slate-900 mb-2">Direct Line</h4>
                <p className="text-slate-500 text-sm">+44 (0) 123 456 7890<br />admin@fuhsiposa.edu</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-slate-900 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
             <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full -mr-32 -mt-32"></div>
             <form className="relative z-10 space-y-6">
                <div>
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2 block">Official Name</label>
                  <input type="text" className="w-full bg-slate-800 border-none rounded-lg p-4 text-white focus:ring-1 focus:ring-indigo-500 outline-none" required />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2 block">Institutional Email</label>
                  <input type="email" className="w-full bg-slate-800 border-none rounded-lg p-4 text-white focus:ring-1 focus:ring-indigo-500 outline-none" required />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2 block">Inquiry Type</label>
                  <select className="w-full bg-slate-800 border-none rounded-lg p-4 text-white focus:ring-1 focus:ring-indigo-500 outline-none">
                    <option>Research Collaboration</option>
                    <option>Grant Inquiry</option>
                    <option>Media & Press</option>
                    <option>Career Opportunities</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2 block">Summary of Inquiry</label>
                  <textarea rows={4} className="w-full bg-slate-800 border-none rounded-lg p-4 text-white focus:ring-1 focus:ring-indigo-500 outline-none" required></textarea>
                </div>
                <button type="submit" className="w-full bg-white text-slate-900 font-bold py-4 rounded-lg hover:bg-slate-200 transition-colors uppercase tracking-widest text-sm shadow-xl">
                  Send Formal Inquiry
                </button>
             </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
