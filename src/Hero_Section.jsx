import React, { useState, useEffect } from 'react';

export default function Hero_Section() {
  // Typewriter effect state
  const words = ["Top Priority", "Expert Care", "24/7 Support"];
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    const fullText = words[currentWordIndex];

    const handleTyping = () => {
      if (!isDeleting) {
        setCurrentText(fullText.substring(0, currentText.length + 1));
        if (currentText === fullText) {
          setTimeout(() => setIsDeleting(true), 2000);
          setTypingSpeed(100);
        }
      } else {
        setCurrentText(fullText.substring(0, currentText.length - 1));
        if (currentText === "") {
          setIsDeleting(false);
          setCurrentWordIndex((prev) => (prev + 1) % words.length);
          setTypingSpeed(150);
        }
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex, typingSpeed]);

  return (
    <section id="home" className="relative bg-gradient-to-b from-[#F3E8FF]/50 via-[#FAF5FF] to-white text-slate-900 overflow-hidden lg:py-36 border-b border-purple-200/60">
      
      {/* CSS Keyframes for Floating Cube Boxes Animation */}
      <style>{`
        @keyframes floatBox {
          0% {
            transform: translateY(0px) rotate(0deg);
            opacity: 0.3;
          }
          50% {
            transform: translateY(-50px) rotate(180deg);
            opacity: 0.65;
          }
          100% {
            transform: translateY(0px) rotate(360deg);
            opacity: 0.3;
          }
        }
        .animate-cube-1 { animation: floatBox 8s ease-in-out infinite; }
        .animate-cube-2 { animation: floatBox 12s ease-in-out infinite 2s; }
        .animate-cube-3 { animation: floatBox 10s ease-in-out infinite 1s; }
        .animate-cube-4 { animation: floatBox 14s ease-in-out infinite 3s; }
        .animate-cube-5 { animation: floatBox 9s ease-in-out infinite 1.5s; }
        .animate-cube-6 { animation: floatBox 11s ease-in-out infinite 2.5s; }
        .animate-cube-7 { animation: floatBox 13s ease-in-out infinite 0.5s; }
        .animate-cube-8 { animation: floatBox 10s ease-in-out infinite 3.5s; }
        .animate-cube-9 { animation: floatBox 15s ease-in-out infinite 1.2s; }
        .animate-cube-10 { animation: floatBox 7s ease-in-out infinite 2.2s; }
      `}</style>

      {/* Animated Floating 10 Cube Boxes in Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-16 left-[6%] w-16 h-16 rounded-2xl border-2 border-fuchsia-400 bg-fuchsia-300/40 backdrop-blur-xs animate-cube-1 shadow-xl shadow-fuchsia-500/30"></div>
        <div className="absolute top-1/4 left-[88%] w-20 h-20 rounded-3xl border-2 border-pink-400 bg-pink-300/40 backdrop-blur-xs animate-cube-2 shadow-xl shadow-pink-500/30"></div>
        <div className="absolute bottom-20 left-[10%] w-24 h-24 rounded-2xl border-2 border-violet-400 bg-violet-300/40 backdrop-blur-xs animate-cube-3 shadow-xl shadow-violet-500/30"></div>
        <div className="absolute top-1/2 left-[50%] w-14 h-14 rounded-xl border-2 border-cyan-400 bg-cyan-300/40 backdrop-blur-xs animate-cube-4 shadow-xl shadow-cyan-500/30"></div>
        <div className="absolute top-12 left-[40%] w-18 h-18 rounded-2xl border-2 border-amber-400 bg-amber-300/40 backdrop-blur-xs animate-cube-5 shadow-xl shadow-amber-500/30"></div>
        <div className="absolute bottom-16 left-[78%] w-20 h-20 rounded-3xl border-2 border-rose-400 bg-rose-300/40 backdrop-blur-xs animate-cube-6 shadow-xl shadow-rose-500/30"></div>
        <div className="absolute top-[65%] left-[5%] w-16 h-16 rounded-2xl border-2 border-indigo-400 bg-indigo-300/40 backdrop-blur-xs animate-cube-7 shadow-xl shadow-indigo-500/30"></div>
        <div className="absolute top-[20%] left-[25%] w-12 h-12 rounded-xl border-2 border-teal-400 bg-teal-300/40 backdrop-blur-xs animate-cube-8 shadow-xl shadow-teal-500/30"></div>
        <div className="absolute bottom-[30%] left-[90%] w-16 h-16 rounded-2xl border-2 border-purple-400 bg-purple-300/40 backdrop-blur-xs animate-cube-9 shadow-xl shadow-purple-500/30"></div>
        <div className="absolute top-[80%] left-[35%] w-22 h-22 rounded-3xl border-2 border-emerald-400 bg-emerald-300/40 backdrop-blur-xs animate-cube-10 shadow-xl shadow-emerald-500/30"></div>
      </div>

      {/* Soft Background Glow Effects */}
      <div className="absolute top-1/4 left-10 w-80 h-80 bg-fuchsia-400/25 rounded-full blur-[100px] pointer-events-none animate-pulse"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyan-400/25 rounded-full blur-[120px] pointer-events-none animate-pulse"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <div className="space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-white/95 border border-purple-200 px-4 py-2 rounded-full text-xs font-bold text-purple-700 shadow-md shadow-purple-900/10">
              <span className="w-2 h-2 rounded-full bg-purple-600 animate-ping"></span>
              Trusted Healthcare Provider in Nawabshah
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight text-slate-900">
              Your Health Is Our <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-indigo-600 to-teal-600">
                {currentText}
              </span>
              <span className="animate-pulse text-purple-600">|</span>
            </h1>

            <p className="text-slate-600 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 font-medium leading-relaxed">
              SaF Hospital Nawabshah provides state-of-the-art medical technology, 24/7 emergency services, and expert pediatric care with experienced doctors.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <button
                onClick={() => alert('Appointment Booking modal open hoga')}
                className="w-full sm:w-auto bg-gradient-to-r from-purple-600 via-indigo-600 to-teal-500 text-white font-black px-8 py-4 rounded-2xl shadow-xl shadow-purple-600/35 hover:shadow-purple-600/50 transform hover:-translate-y-1 transition-all duration-300 cursor-pointer active:scale-95"
              >
                Book Appointment 📅
              </button>
              
              <a
                href="#services"
                className="w-full sm:w-auto bg-white hover:bg-slate-50 text-slate-800 font-bold px-8 py-4 rounded-2xl border border-purple-200 transition-all duration-300 text-center hover:-translate-y-1 shadow-lg shadow-purple-900/15 hover:shadow-xl hover:shadow-purple-950/20"
              >
                Explore Services 🩺
              </a>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-purple-100 mt-8">
              <div className="transform hover:scale-105 transition-transform duration-300">
                <h3 className="text-2xl font-black text-purple-600">15+</h3>
                <p className="text-xs text-slate-500 font-bold">Expert Doctors</p>
              </div>
              <div className="transform hover:scale-105 transition-transform duration-300">
                <h3 className="text-2xl font-black text-indigo-600">24/7</h3>
                <p className="text-xs text-slate-500 font-bold">Emergency Care</p>
              </div>
              <div className="transform hover:scale-105 transition-transform duration-300">
                <h3 className="text-2xl font-black text-teal-600">100%</h3>
                <p className="text-xs text-slate-500 font-bold">Patient Care</p>
              </div>
            </div>

          </div>

          {/* Right Visual Card with Hospital Branding & Interactive Polish */}
          <div className="relative flex justify-center">
            <div className="w-full max-w-md bg-white border border-purple-200/80 p-6 sm:p-8 rounded-3xl shadow-2xl shadow-purple-950/20 backdrop-blur-xl relative transition-all duration-500 hover:scale-[1.02] hover:border-purple-300 hover:shadow-purple-900/30 group">
              
              {/* Card Diagonal Accent Line */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-purple-200/60 to-transparent rounded-tr-3xl pointer-events-none"></div>

              {/* Status Badge */}
              <div className="absolute -top-4 -right-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-black text-xs px-4 py-2 rounded-xl shadow-lg shadow-purple-900/25 border border-white/30 animate-bounce">
                Open 24 Hours ✨
              </div>

              {/* Hospital Header Branding inside Card */}
              <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-purple-100">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 via-indigo-500 to-teal-500 flex items-center justify-center text-white shadow-lg shadow-purple-500/30 border border-white/20 group-hover:rotate-6 transition-transform">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15"></path>
                  </svg>
                </div>
                <div>
                  <h3 className="text-base font-black text-slate-900 tracking-tight group-hover:text-purple-600 transition-colors">
                    SaF Hospital <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600">Nawabshah</span>
                  </h3>
                  <p className="text-[10px] font-extrabold text-purple-700 uppercase tracking-widest bg-purple-100 px-2 py-0.5 rounded-full inline-block mt-0.5 border border-purple-200">
                    Emergency Care Unit
                  </p>
                </div>
              </div>

              <p className="text-sm text-slate-600 mb-6 font-medium">
                Get instant medical support, book ambulance service, or consult emergency doctors instantly in Nawabshah.
              </p>

              <div className="space-y-4">
                {/* Emergency Helpline Box */}
                <div className="bg-purple-50/80 p-4 rounded-2xl border border-purple-100 shadow-sm shadow-purple-900/5 flex items-center justify-between transform transition-all duration-300 hover:border-rose-300 hover:bg-rose-50/60 hover:shadow-md">
                  <div>
                    <p className="text-xs text-slate-500 font-bold">Emergency Hotline</p>
                    <p className="text-lg font-black text-rose-600 tracking-wide">0305-3035304</p>
                  </div>
                  <a href="tel:03053035304" className="w-12 h-12 bg-rose-100 border border-rose-200 rounded-xl flex items-center justify-center text-rose-600 font-bold hover:bg-rose-200 transition-colors shadow-sm">
                    🚨
                  </a>
                </div>

                {/* Location Box */}
                <div className="bg-purple-50/80 p-4 rounded-2xl border border-purple-100 shadow-sm shadow-purple-900/5 flex items-center justify-between transform transition-all duration-300 hover:border-purple-300 hover:bg-purple-100/70 hover:shadow-md">
                  <div>
                    <p className="text-xs text-slate-500 font-bold">Main Branch</p>
                    <p className="text-sm font-bold text-slate-800">BisMillah Hotel Sakrand Road, Nawabshah, Sindh</p>
                  </div>
                  <span className="text-2xl p-2 bg-purple-100 rounded-xl border border-purple-200 shadow-xs">📍</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}