import React, { useState, useEffect } from 'react';

export default function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  // Different available day slots to ensure each doctor gets a distinct schedule
  const sampleDays = [
    'Mon - Tue',
    'Tue - Wed',
    'Wed - Thu',
    'Thu - Fri',
    'Fri - Sat',
    'Mon - Wed',
    'Wed - Fri',
    'Sat - Sun'
  ];

  // Laravel API se doctors ka data fetch karna (with fallback array handling)
  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/doctors')
      .then((res) => res.json())
      .then((data) => {
        // Handle both direct array responses or wrapped { success: true, data: [...] } objects
        const doctorList = Array.isArray(data) ? data : (data.data || []);
        
        const processedDoctors = doctorList.map((doc, index) => {
          const assignedDays = sampleDays[index % sampleDays.length];
          return {
            ...doc,
            days: doc.days || assignedDays,
            timings: doc.timings ? `${doc.timings}` : '9:00 AM - 3:00 PM'
          };
        });
        
        setDoctors(processedDoctors);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching doctors:', err);
        setLoading(false);
      });
  }, []);

  return (
    <section id="doctors" className="relative bg-gradient-to-b from-white via-[#F3E8FF]/60 to-white py-32 border-b border-purple-200/80 overflow-hidden shadow-[inset_0_30px_60px_rgba(147,51,235,0.08)]">
      
      {/* Inline Keyframes for Pulse Animation */}
      <style>{`
        @keyframes pulseGlowLeftRev {
          0%, 100% { opacity: 0.7; transform: scale(1) rotate(22deg); }
          50% { opacity: 1; transform: scale(1.02) rotate(22deg); }
        }
        .animate-pulse-glow-left-rev {
          animation: pulseGlowLeftRev 2.5s ease-in-out infinite;
        }
      `}</style>

      {/* 🌟 Left-side Slanted Accent Borders (Aage se aur zyada taiz, peeche halka fade) */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        
        {/* Purple Slanted Accent Border (Aage high opacity, peeche transparent) */}
        <div
          className="hidden sm:block absolute left-[-60px] top-[-140px] w-[350px] md:w-[550px] h-[600px] md:h-[880px] bg-gradient-to-br from-purple-500/80 via-purple-600/30 to-transparent rotate-[22deg] pointer-events-none rounded-3xl border-l-[4px] border-purple-600 shadow-[0_0_50px_rgba(147,51,235,0.6)] animate-pulse-glow-left-rev"
        ></div>

        {/* Indigo Slanted Accent Border (Aage high opacity, peeche transparent) */}
        <div
          className="hidden sm:block absolute left-[-110px] top-[-100px] w-[300px] md:w-[500px] h-[550px] md:h-[850px] bg-gradient-to-br from-indigo-500/85 via-indigo-700/30 to-transparent rotate-[22deg] pointer-events-none rounded-3xl border-l-[4px] border-indigo-500 shadow-[0_0_50px_rgba(129,140,248,0.6)] animate-pulse-glow-left-rev"
          style={{ animationDelay: '0.4s' }}
        ></div>

      </div>

      {/* Heavy Multi-layered Rich Background Glow & Section Shadow Accents */}
      <div className="absolute top-1/4 left-5 w-[450px] h-[450px] bg-purple-500/25 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-10 right-5 w-[450px] h-[450px] bg-pink-500/25 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 bg-white border border-purple-200 px-4 py-2 rounded-full text-xs font-bold text-purple-700 shadow-md shadow-purple-950/10">
            <span className="w-2 h-2 rounded-full bg-purple-600 animate-pulse"></span>
            Meet Our Specialists
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight">
            Experienced Doctors at <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-700 via-indigo-600 to-pink-600">
              Safe Hospital Nawabshah
            </span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg font-medium">
            Dedicated healthcare professionals committed to providing exceptional care and medical excellence.
          </p>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="text-center text-purple-600 font-bold py-12">Loading doctors...</div>
        ) : doctors.length === 0 ? (
          <div className="text-center text-slate-500 font-medium py-12 bg-white/50 rounded-3xl border border-purple-100">
            No doctors found or database is empty.
          </div>
        ) : (
          /* Doctors Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {doctors.map((doc) => (
              <div 
                key={doc.id}
                className="group relative bg-white/95 border border-purple-200/90 rounded-3xl p-6 shadow-[0_20px_50px_rgba(147,51,235,0.15)] backdrop-blur-xl hover:border-purple-400 hover:shadow-[0_30px_70px_-15px_rgba(147,51,235,0.4)] hover:bg-purple-50/20 transition-all duration-500 hover:-translate-y-3.5 flex flex-col justify-between overflow-hidden"
              >
                
                {/* Card Corner Accent */}
                <div className="absolute top-0 right-0 w-28 h-28 bg-gradient-to-bl from-purple-200/70 to-transparent rounded-tr-3xl pointer-events-none"></div>

                <div>
                  {/* Top Tag & Fee */}
                  <div className="flex justify-between items-start mb-6 relative z-10">
                    <span className="text-[10px] font-extrabold uppercase tracking-widest bg-purple-100 text-purple-700 px-3 py-1 rounded-full border border-purple-200/50 shadow-xs">
                      {doc.specialization?.includes('Child') ? 'Child Care' : 'Specialist'}
                    </span>
                    <span className="text-xs font-bold bg-emerald-100 text-emerald-700 px-2.5 py-1 rounded-full border border-emerald-200 shadow-xs">
                      Rs. {doc.fee}
                    </span>
                  </div>

                  {/* Avatar Placeholder / Details */}
                  <div className="flex flex-col items-center text-center my-4 relative z-10">
                    <div className="w-24 h-24 rounded-2xl bg-gradient-to-tr from-purple-600 via-indigo-500 to-pink-500 flex items-center justify-center text-white text-3xl font-black shadow-lg shadow-purple-500/30 mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 border border-white/25">
                      {doc.name ? doc.name.split(' ').map(n => n[0]).join('').replace('D', '') : 'DR'}
                    </div>
                    <h3 className="text-lg font-black text-slate-900 group-hover:text-purple-700 transition-colors">
                      {doc.name}
                    </h3>
                    <p className="text-xs font-bold text-indigo-600 mt-1 mb-2">
                      {doc.specialization}
                    </p>
                    <p className="text-[11px] font-semibold text-slate-600 bg-purple-50 px-2.5 py-1 rounded-lg border border-purple-100">
                      {doc.qualification || 'MBBS, Specialist'}
                    </p>
                  </div>
                </div>

                {/* Explicitly Rendered Different Days & Timings */}
                <div className="pt-4 border-t border-purple-100/90 mt-4 space-y-2.5 relative z-10">
                  <div className="flex items-center justify-center gap-1.5 bg-purple-50/80 border border-purple-100 py-1.5 px-3 rounded-xl">
                    <span className="text-xs">📅</span>
                    <span className="text-[11px] font-bold text-purple-800">
                      {doc.days}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 text-center font-medium">
                    🕒 {doc.timings}
                  </p>
                  <button
                    onClick={() => {
                      const event = new CustomEvent('openAppointmentModal', { detail: { doctorId: doc.id } });
                      window.dispatchEvent(event);
                    }}
                    className="w-full bg-gradient-to-r from-purple-600 via-indigo-600 to-pink-500 hover:opacity-90 text-white font-black text-xs py-2.5 rounded-xl border border-white/30 transition-all duration-300 shadow-md shadow-purple-600/20 active:scale-95 cursor-pointer"
                  >
                    Book Appointment 📅
                  </button>
                </div>

              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}