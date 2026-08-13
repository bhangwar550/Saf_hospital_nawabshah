import React from 'react';

export default function About() {
  return (
    <section id="about" className="relative bg-gradient-to-b from-white via-[#F3E8FF]/60 to-white py-32 border-b border-purple-200/80 overflow-hidden shadow-[inset_0_30px_60px_rgba(147,51,235,0.08)]">
      
      {/* Heavy Multi-layered Rich Background Glow & Section Shadow Accents */}
      <div className="absolute top-1/4 left-5 w-[450px] h-[450px] bg-purple-500/25 rounded-full blur-[140px] pointer-events-none shadow-[0_0_120px_rgba(147,51,235,0.25)]"></div>
      <div className="absolute bottom-10 right-5 w-[450px] h-[450px] bg-pink-500/25 rounded-full blur-[140px] pointer-events-none shadow-[0_0_120px_rgba(236,72,153,0.25)]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Side: 2x2 Grid where all 4 cards are aligned symmetrically */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            
            {/* Card 1 */}
            <div className="bg-white/95 border border-purple-200/90 p-6 rounded-3xl shadow-[0_20px_50px_rgba(147,51,235,0.15)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-3 hover:scale-105 hover:border-purple-400 hover:shadow-[0_30px_70px_-15px_rgba(147,51,235,0.4)] group cursor-pointer flex flex-col justify-between h-[190px]">
              <div className="w-12 h-12 rounded-2xl bg-purple-50 border border-purple-100 flex items-center justify-center text-2xl group-hover:rotate-6 group-hover:scale-110 transition-transform duration-300 shadow-inner">
                🏥
              </div>
              <div>
                <h4 className="text-slate-900 font-black text-base mb-1 group-hover:text-purple-700 transition-colors">Modern Facility</h4>
                <p className="text-slate-600 text-xs font-medium leading-relaxed">Equipped with cutting-edge medical technology.</p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-gradient-to-br from-purple-600 via-indigo-600 to-pink-500 p-6 rounded-3xl shadow-[0_20px_50px_rgba(147,51,235,0.3)] text-white transition-all duration-500 hover:-translate-y-3 hover:scale-105 hover:shadow-[0_30px_70px_-15px_rgba(236,72,153,0.5)] group cursor-pointer flex flex-col justify-between h-[190px]">
              <div className="w-12 h-12 rounded-2xl bg-white/20 border border-white/40 flex items-center justify-center text-2xl group-hover:-rotate-6 group-hover:scale-110 transition-transform duration-300 shadow-inner">
                🌟
              </div>
              <div>
                <h4 className="font-black text-base mb-1 text-white">Trusted Care</h4>
                <p className="text-white/90 text-xs font-bold leading-relaxed">Years of healthcare excellence in Nawabshah.</p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white/95 border border-purple-200/90 p-6 rounded-3xl shadow-[0_20px_50px_rgba(147,51,235,0.15)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-3 hover:scale-105 hover:border-indigo-400 hover:shadow-[0_30px_70px_-15px_rgba(99,102,241,0.4)] group cursor-pointer flex flex-col justify-between h-[190px]">
              <div className="w-12 h-12 rounded-2xl bg-purple-50 border border-purple-100 flex items-center justify-center text-2xl group-hover:rotate-6 group-hover:scale-110 transition-transform duration-300 shadow-inner">
                👨‍⚕️
              </div>
              <div>
                <h4 className="text-slate-900 font-black text-base mb-1 group-hover:text-indigo-600 transition-colors">Expert Team</h4>
                <p className="text-slate-600 text-xs font-medium leading-relaxed">Qualified doctors available round-the-clock.</p>
              </div>
            </div>

            {/* Card 4 */}
            <div className="bg-white/95 border border-purple-200/90 p-6 rounded-3xl shadow-[0_20px_50px_rgba(147,51,235,0.15)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-3 hover:scale-105 hover:border-pink-400 hover:shadow-[0_30px_70px_-15px_rgba(236,72,153,0.4)] group cursor-pointer flex flex-col justify-between h-[190px]">
              <div className="w-12 h-12 rounded-2xl bg-purple-50 border border-purple-100 flex items-center justify-center text-2xl group-hover:-rotate-6 group-hover:scale-110 transition-transform duration-300 shadow-inner">
                ❤️
              </div>
              <div>
                <h4 className="text-slate-900 font-black text-base mb-1 group-hover:text-pink-600 transition-colors">Patient First</h4>
                <p className="text-slate-600 text-xs font-medium leading-relaxed">Compassionate nursing and comfortable wards.</p>
              </div>
            </div>

          </div>

          {/* Right Side: Animated Content */}
          <div className="space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-white border border-purple-200 px-4 py-2 rounded-full text-xs font-bold text-purple-700 shadow-md shadow-purple-950/10 animate-pulse">
              <span className="w-2 h-2 rounded-full bg-purple-600 animate-ping"></span>
              About Safe Hospital Nawabshah
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
              Dedicated to Your Family's <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-700 via-indigo-600 to-pink-600">Health & Well-being</span>
            </h2>

            <p className="text-slate-600 text-base font-medium leading-relaxed">
              Safe Hospital Nawabshah stands as a beacon of advanced medical care. Founded with a vision to make quality healthcare accessible to everyone in the region, we combine expert clinical skills with state-of-the-art facilities.
            </p>

            <p className="text-slate-500 text-sm font-medium leading-relaxed">
              From routine pediatric checkups to critical 24/7 emergency services, our mission is to ensure every patient receives prompt, safe, and personalized treatment in a secure environment.
            </p>

            {/* Feature Cards / Checkboxes with Small Borders */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="bg-white/90 border border-purple-200 px-4 py-3 rounded-2xl flex items-center justify-between text-slate-800 font-bold text-xs transform hover:scale-[1.02] hover:border-purple-400 hover:shadow-md transition-all duration-300 cursor-pointer shadow-sm">
                <span>24/7 Emergency Support</span>
                <span className="w-6 h-6 rounded-full bg-purple-100 border border-purple-200 flex items-center justify-center text-purple-700 text-xs">✓</span>
              </div>
              
              <div className="bg-white/90 border border-purple-200 px-4 py-3 rounded-2xl flex items-center justify-between text-slate-800 font-bold text-xs transform hover:scale-[1.02] hover:border-purple-400 hover:shadow-md transition-all duration-300 cursor-pointer shadow-sm">
                <span>Affordable Medical Care</span>
                <span className="w-6 h-6 rounded-full bg-purple-100 border border-purple-200 flex items-center justify-center text-purple-700 text-xs">✓</span>
              </div>
              
              <div className="bg-white/90 border border-purple-200 px-4 py-3 rounded-2xl flex items-center justify-between text-slate-800 font-bold text-xs transform hover:scale-[1.02] hover:border-purple-400 hover:shadow-md transition-all duration-300 cursor-pointer shadow-sm">
                <span>Experienced Pediatricians</span>
                <span className="w-6 h-6 rounded-full bg-purple-100 border border-purple-200 flex items-center justify-center text-purple-700 text-xs">✓</span>
              </div>
              
              <div className="bg-white/90 border border-purple-200 px-4 py-3 rounded-2xl flex items-center justify-between text-slate-800 font-bold text-xs transform hover:scale-[1.02] hover:border-purple-400 hover:shadow-md transition-all duration-300 cursor-pointer shadow-sm">
                <span>Advanced Lab Testing</span>
                <span className="w-6 h-6 rounded-full bg-purple-100 border border-purple-200 flex items-center justify-center text-purple-700 text-xs">✓</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}