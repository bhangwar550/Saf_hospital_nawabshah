import React from 'react';

export default function Services() {
  const services = [
    { 
      id: 1, 
      title: '24/7 Emergency Care', 
      desc: 'Immediate and life-saving medical attention available round-the-clock with an expert rapid response team.', 
      icon: '🚑',
      badge: 'Urgent',
      tagBg: 'bg-rose-100',
      tagText: 'text-rose-700',
      hoverStyle: 'hover:shadow-[0_30px_70px_-15px_rgba(244,63,94,0.4)] hover:border-rose-400 hover:bg-rose-50/40'
    },
    { 
      id: 2, 
      title: 'Pediatric Care', 
      desc: 'Specialized, gentle healthcare for infants, children, and adolescents by experienced child specialists.', 
      icon: '👶',
      badge: 'Specialized',
      tagBg: 'bg-purple-100',
      tagText: 'text-purple-700',
      hoverStyle: 'hover:shadow-[0_30px_70px_-15px_rgba(147,51,235,0.4)] hover:border-purple-400 hover:bg-purple-50/40'
    },
    { 
      id: 3, 
      title: 'General Surgery', 
      desc: 'Advanced, safe, and secure surgical procedures performed in fully equipped modern operation theaters.', 
      icon: '🏥',
      badge: 'Advanced',
      tagBg: 'bg-teal-100',
      tagText: 'text-teal-700',
      hoverStyle: 'hover:shadow-[0_30px_70px_-15px_rgba(20,184,166,0.4)] hover:border-teal-400 hover:bg-teal-50/40'
    },
    { 
      id: 4, 
      title: 'OPD Consultations', 
      desc: 'Daily Out-Patient Department for routine medical checkups, expert advice, and diagnostics.', 
      icon: '🩺',
      badge: 'Routine',
      tagBg: 'bg-indigo-100',
      tagText: 'text-indigo-700',
      hoverStyle: 'hover:shadow-[0_30px_70px_-15px_rgba(99,102,241,0.4)] hover:border-indigo-400 hover:bg-indigo-50/40'
    },
    { 
      id: 5, 
      title: 'Laboratory & Diagnostics', 
      desc: 'High-precision 24/7 laboratory tests ensuring fast and accurate medical reports.', 
      icon: '🔬',
      badge: 'Precision',
      tagBg: 'bg-amber-100',
      tagText: 'text-amber-700',
      hoverStyle: 'hover:shadow-[0_30px_70px_-15px_rgba(245,158,11,0.4)] hover:border-amber-400 hover:bg-amber-50/40'
    },
    { 
      id: 6, 
      title: 'In-House Pharmacy', 
      desc: 'Fully stocked medical store providing 100% genuine and authentic medicines at all times.', 
      icon: '💊',
      badge: 'Available',
      tagBg: 'bg-cyan-100',
      tagText: 'text-cyan-700',
      hoverStyle: 'hover:shadow-[0_30px_70px_-15px_rgba(6,182,212,0.4)] hover:border-cyan-400 hover:bg-cyan-50/40'
    },
  ];

  return (
    <section id="services" className="relative bg-gradient-to-b from-white via-[#F3E8FF]/60 to-white py-32 border-b border-purple-200/80 overflow-hidden shadow-[inset_0_30px_60px_rgba(147,51,235,0.08)]">
      
      {/* CSS Keyframes for Down to Upward Bubbles Movement */}
      <style>{`
        @keyframes floatUp {
          0% {
            transform: translateY(105vh) scale(0.6);
            opacity: 0;
          }
          15% {
            opacity: 0.8;
          }
          85% {
            opacity: 0.8;
          }
          100% {
            transform: translateY(-80px) scale(1.1);
            opacity: 0;
          }
        }
      `}</style>

      {/* 🌟 10 Rising Bubbles (Blue & Orange) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {/* Bubble 1 (Blue) */}
        <div className="absolute left-[8%] w-5 h-5 rounded-full bg-blue-500 shadow-[0_0_12px_#3b82f6] opacity-0 animate-[floatUp_7s_linear_infinite_0s]"></div>
        
        {/* Bubble 2 (Orange) */}
        <div className="absolute left-[18%] w-4 h-4 rounded-full bg-orange-500 shadow-[0_0_10px_#f97316] opacity-0 animate-[floatUp_9s_linear_infinite_2s]"></div>
        
        {/* Bubble 3 (Blue) */}
        <div className="absolute left-[28%] w-6 h-6 rounded-full bg-blue-400 shadow-[0_0_15px_#60a5fa] opacity-0 animate-[floatUp_6s_linear_infinite_1s]"></div>
        
        {/* Bubble 4 (Orange) */}
        <div className="absolute left-[38%] w-3 h-3 rounded-full bg-amber-500 shadow-[0_0_8px_#f59e0b] opacity-0 animate-[floatUp_8s_linear_infinite_3.5s]"></div>
        
        {/* Bubble 5 (Blue) */}
        <div className="absolute left-[48%] w-5 h-5 rounded-full bg-blue-600 shadow-[0_0_12px_#2563eb] opacity-0 animate-[floatUp_7.5s_linear_infinite_0.5s]"></div>
        
        {/* Bubble 6 (Orange) */}
        <div className="absolute left-[58%] w-6 h-6 rounded-full bg-orange-600 shadow-[0_0_15px_#ea580c] opacity-0 animate-[floatUp_6.5s_linear_infinite_2.5s]"></div>
        
        {/* Bubble 7 (Blue) */}
        <div className="absolute left-[68%] w-4 h-4 rounded-full bg-blue-500 shadow-[0_0_10px_#3b82f6] opacity-0 animate-[floatUp_8.5s_linear_infinite_1.5s]"></div>
        
        {/* Bubble 8 (Orange) */}
        <div className="absolute left-[78%] w-5 h-5 rounded-full bg-amber-500 shadow-[0_0_12px_#f59e0b] opacity-0 animate-[floatUp_9.5s_linear_infinite_4s]"></div>
        
        {/* Bubble 9 (Blue) */}
        <div className="absolute left-[88%] w-3 h-3 rounded-full bg-blue-400 shadow-[0_0_8px_#60a5fa] opacity-0 animate-[floatUp_6s_linear_infinite_3s]"></div>
        
        {/* Bubble 10 (Orange) */}
        <div className="absolute left-[94%] w-6 h-6 rounded-full bg-orange-500 shadow-[0_0_15px_#f97316] opacity-0 animate-[floatUp_7s_linear_infinite_1.8s]"></div>
      </div>

      {/* Heavy Multi-layered Rich Background Glow & Section Shadow Accents */}
      <div className="absolute top-1/4 left-5 w-[450px] h-[450px] bg-purple-500/25 rounded-full blur-[140px] pointer-events-none shadow-[0_0_120px_rgba(147,51,235,0.25)] z-0"></div>
      <div className="absolute bottom-10 right-5 w-[450px] h-[450px] bg-pink-500/25 rounded-full blur-[140px] pointer-events-none shadow-[0_0_120px_rgba(236,72,153,0.25)] z-0"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 bg-white border border-purple-200 px-4 py-2 rounded-full text-xs font-bold text-purple-700 shadow-md shadow-purple-950/10">
            <span className="w-2 h-2 rounded-full bg-purple-600 animate-pulse"></span>
            Our Medical Departments
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight">
            Comprehensive Care for <br className="hidden sm:block" /> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-700 via-indigo-600 to-pink-600">
              Your Family
            </span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg font-medium">
            Providing top-tier healthcare facilities in Nawabshah with modern equipment and compassionate staff.
          </p>
        </div>

        {/* Services Grid with Deep Elevated Background Shadows & Colored Hover Glows */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div 
              key={service.id} 
              className={`group relative bg-white/95 border border-purple-200/90 p-8 rounded-3xl shadow-[0_20px_50px_rgba(147,51,235,0.15)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-3.5 ${service.hoverStyle} flex flex-col justify-between overflow-hidden`}
            >
              
              {/* Card Corner Accent */}
              <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-purple-200/70 to-transparent rounded-tl-3xl pointer-events-none"></div>

              <div className="relative z-10">
                {/* Top Row: Icon & Badge */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-purple-50/90 border border-purple-100 flex items-center justify-center text-3xl shadow-md shadow-purple-900/10 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                    {service.icon}
                  </div>
                  <span className={`text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full ${service.tagBg} ${service.tagText} border border-purple-200/50 shadow-xs`}>
                    {service.badge}
                  </span>
                </div>
                
                <h4 className="text-xl font-black text-slate-900 mb-3 group-hover:text-purple-700 transition-colors duration-300">
                  {service.title}
                </h4>
                
                <p className="text-slate-600 leading-relaxed text-sm font-medium mb-6">
                  {service.desc}
                </p>
              </div>

              {/* Bottom Action / Link */}
              <div className="relative z-10 pt-4 border-t border-purple-100/90 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500 group-hover:text-purple-600 transition-colors">
                  Safe Hospital Care
                </span>
                <span className="w-8 h-8 rounded-xl bg-purple-50 border border-purple-200 flex items-center justify-center text-sm text-purple-700 group-hover:translate-x-1 group-hover:bg-purple-100 group-hover:shadow-md transition-all duration-300 cursor-pointer">
                  →
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}