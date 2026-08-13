import React from 'react';

export default function Footer({ setActiveTab }) {
  
  // Secret function: Footer copyright text par double click karne par admin login mangega
  const handleSecretAdminAccess = () => {
    const password = prompt("Enter Admin Password:");
    if (password === "admin123") { // Yahan aap apna pasandida password change kar sakte hain
      if (setActiveTab) {
        setActiveTab('admin');
      }
    } else if (password !== null) {
      alert("❌ Ghalat Password!");
    }
  };

  return (
    <footer className="bg-gradient-to-b from-white via-[#F3E8FF]/60 to-white text-slate-600 pt-20 pb-12 border-t border-purple-200/80 relative overflow-hidden shadow-[inset_0_30px_60px_rgba(147,51,235,0.08)]">
      
      {/* Heavy Multi-layered Rich Background Glow & Section Shadow Accents */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-40 bg-purple-500/20 rounded-full blur-[140px] pointer-events-none shadow-[0_0_120px_rgba(147,51,235,0.25)]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-purple-200/80">
          
          {/* Column 1: Brand & Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3 cursor-pointer group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-pink-500 flex items-center justify-center text-white text-lg font-black shadow-lg shadow-purple-500/30 border border-white/30 group-hover:rotate-6 transition-transform">
                SH
              </div>
              <div>
                <h3 className="text-base font-black text-slate-900 tracking-tight">
                  Safe Hospital <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-700 via-indigo-600 to-pink-600">Nawabshah</span>
                </h3>
                <p className="text-[9px] font-extrabold text-purple-700 uppercase tracking-widest bg-purple-100 px-2 py-0.5 rounded-full inline-block mt-0.5 border border-purple-200">
                  24/7 Health Care
                </p>
              </div>
            </div>
            <p className="text-slate-600 text-xs font-medium leading-relaxed">
              Providing trusted medical services, advanced diagnostics, expert pediatric care, and 24/7 emergency support in Nawabshah.
            </p>
            <div className="flex space-x-3 pt-2">
              <span className="w-9 h-9 rounded-xl bg-white border border-purple-200 flex items-center justify-center text-purple-600 hover:bg-purple-50 hover:border-purple-300 shadow-sm transition-colors cursor-pointer">🌐</span>
              <span className="w-9 h-9 rounded-xl bg-white border border-purple-200 flex items-center justify-center text-indigo-600 hover:bg-purple-50 hover:border-purple-300 shadow-sm transition-colors cursor-pointer">💬</span>
              <span className="w-9 h-9 rounded-xl bg-white border border-purple-200 flex items-center justify-center text-pink-600 hover:bg-purple-50 hover:border-purple-300 shadow-sm transition-colors cursor-pointer">📞</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h4 className="text-slate-900 font-black text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2.5 text-xs font-bold text-slate-600">
              <li><a href="#home" className="hover:text-purple-700 transition-colors">Home Page</a></li>
              <li><a href="#services" className="hover:text-purple-700 transition-colors">Our Medical Services</a></li>
              <li><a href="#doctors" className="hover:text-purple-700 transition-colors">Meet Specialists</a></li>
              <li><a href="#about" className="hover:text-purple-700 transition-colors">About Hospital</a></li>
              <li><a href="#contact" className="hover:text-purple-700 transition-colors">Contact & Location</a></li>
            </ul>
          </div>

          {/* Column 3: Medical Services */}
          <div className="space-y-4">
            <h4 className="text-slate-900 font-black text-sm uppercase tracking-wider">Departments</h4>
            <ul className="space-y-2.5 text-xs font-bold text-slate-600">
              <li className="hover:text-purple-700 transition-colors cursor-pointer">24/7 Emergency Unit</li>
              <li className="hover:text-purple-700 transition-colors cursor-pointer">Pediatric & Child Care</li>
              <li className="hover:text-purple-700 transition-colors cursor-pointer">General & Laparoscopic Surgery</li>
              <li className="hover:text-purple-700 transition-colors cursor-pointer">OPD Consultations</li>
              <li className="hover:text-purple-700 transition-colors cursor-pointer">Laboratory & Pharmacy</li>
            </ul>
          </div>

          {/* Column 4: Contact Info with Stunning Hover & Shadows */}
          <div className="space-y-4">
            <h4 className="text-slate-900 font-black text-sm uppercase tracking-wider">Emergency Contact</h4>
            <div className="space-y-3 text-xs">
              
              {/* Helpline Box with Interactive Hover & Glow Effect */}
              <a 
                href="tel:03000000000" 
                className="group/card block bg-white/95 p-3.5 rounded-2xl border border-purple-200 shadow-[0_10px_30px_rgba(147,51,235,0.06)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_25px_50px_-10px_rgba(244,63,94,0.3)] hover:border-rose-300 hover:bg-rose-50/20 cursor-pointer"
              >
                <p className="text-slate-500 font-bold group-hover/card:text-rose-600 transition-colors">Helpline Number</p>
                <p className="text-rose-600 font-black text-sm mt-0.5 group-hover/card:scale-105 transition-transform origin-left">0300-0000000</p>
              </a>

              {/* Location Box with Interactive Hover & Glow Effect */}
              <div className="group/loc bg-white/95 p-3.5 rounded-2xl border border-purple-200 shadow-[0_10px_30px_rgba(147,51,235,0.06)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_25px_50px_-10px_rgba(147,51,235,0.3)] hover:border-purple-300 hover:bg-purple-50/20 cursor-pointer">
                <p className="text-slate-500 font-bold group-hover/loc:text-purple-700 transition-colors">Location</p>
                <p className="text-slate-900 font-bold mt-0.5 group-hover/loc:text-purple-900 transition-colors">Hospital Road, Nawabshah, Sindh</p>
              </div>

            </div>
          </div>

        </div>

        {/* Copyright (Secret Admin Trigger on Double Click) */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 font-medium">
          <p 
            onDoubleClick={handleSecretAdminAccess} 
            className="cursor-default select-none"
            title="Double click for admin access"
          >
            © 2026 Safe Hospital Nawabshah. All rights reserved.
          </p>
          <p className="mt-2 sm:mt-0 text-slate-700 font-bold">
            Designed with ❤️ for Healthcare Excellence
          </p>
        </div>

      </div>
    </footer>
  );
}