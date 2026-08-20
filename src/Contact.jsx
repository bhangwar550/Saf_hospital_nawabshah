import React, { useState, useEffect } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({ 
    name: '', 
    father_name: '', 
    cast: '', 
    phone: '', 
    service: 'General Consultation', 
    message: '' 
  });
  const [loading, setLoading] = useState(false);
  const [responseMessage, setResponseMessage] = useState(null);

  // Doctors section se "Book Appointment" click hone par smooth scroll karne ke liye
  useEffect(() => {
    const handleOpenModal = (e) => {
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    };

    window.addEventListener('openAppointmentModal', handleOpenModal);
    return () => window.removeEventListener('openAppointmentModal', handleOpenModal);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResponseMessage(null);

    const tokenNumber = 'SH-' + Math.floor(1000 + Math.random() * 9000);

    const payload = {
      doctor_id: 1,
      patient_name: formData.name,
      father_name: formData.father_name,
      cast: formData.cast,
      phone: formData.phone,
      email: 'contact@safehospital.com',
      appointment_date: new Date().toISOString().split('T')[0],
      appointment_time: '12:00 PM',
      message: `Father: ${formData.father_name} | Cast: ${formData.cast} | Dept: ${formData.service} | Note: ${formData.message} | Token: ${tokenNumber}`,
      status: 'pending'
    };

    try {
      const response = await fetch('http://127.0.0.1:8000/api/appointments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setResponseMessage({ 
          type: 'success', 
          text: `✅ Success! Token Number: ${tokenNumber} (Saved in Database)` 
        });
        setFormData({ name: '', father_name: '', cast: '', phone: '', service: 'General Consultation', message: '' });
      } else {
        setResponseMessage({ 
          type: 'error', 
          text: '❌ Something went wrong. Please check your inputs.' 
        });
      }
    } catch (error) {
      console.error('Error connecting to backend:', error);
      setResponseMessage({ 
        type: 'error', 
        text: '❌ Server error or backend offline.' 
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="relative bg-gradient-to-b from-white via-[#F3E8FF]/60 to-white py-24 border-b border-purple-200/80 overflow-hidden shadow-[inset_0_30px_60px_rgba(147,51,235,0.08)]">
      
      {/* Inline Keyframes for Ambulance & Emergency Glow */}
      <style>{`
        @keyframes emergencyGlow {
          0%, 100% { opacity: 0.35; transform: scale(1); }
          50% { opacity: 0.7; transform: scale(1.08); }
        }
        .animate-emergency-glow {
          animation: emergencyGlow 3s ease-in-out infinite;
        }

        @keyframes ambulanceDrive {
          0% {
            transform: translateX(110vw);
          }
          100% {
            transform: translateX(-150px);
          }
        }
        .animate-ambulance-drive {
          animation: ambulanceDrive 9s linear infinite;
        }
      `}</style>

      {/* Pure Section Background Diagonal Lines */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-40 -right-40 w-[800px] h-[800px] bg-gradient-to-bl from-blue-500/15 via-orange-500/15 to-transparent rotate-[-25deg] blur-2xl"></div>
        <div className="absolute top-1/2 -right-20 w-[900px] h-[900px] bg-gradient-to-bl from-purple-500/10 via-pink-500/10 to-transparent rotate-[-25deg] blur-3xl"></div>
      </div>

      {/* Heavy Multi-layered Rich Background Glow with Emergency Red/Rose Animation */}
      <div className="absolute top-1/4 left-5 w-[450px] h-[450px] bg-purple-500/25 rounded-full blur-[140px] pointer-events-none shadow-[0_0_120px_rgba(147,51,235,0.25)] z-0"></div>
      <div className="absolute top-1/3 left-1/3 w-[500px] h-[500px] bg-rose-500/30 rounded-full blur-[160px] pointer-events-none z-0 animate-emergency-glow"></div>
      <div className="absolute bottom-10 right-5 w-[450px] h-[450px] bg-pink-500/25 rounded-full blur-[140px] pointer-events-none shadow-[0_0_120px_rgba(236,72,153,0.25)] z-0"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 space-y-4">
          <div className="inline-flex items-center gap-2 bg-white border border-purple-200 px-4 py-2 rounded-full text-xs font-bold text-purple-700 shadow-md shadow-purple-950/10 cursor-pointer transition-all duration-300 hover:scale-105 hover:bg-purple-50 hover:border-purple-300 hover:shadow-lg hover:shadow-purple-500/20">
            <span className="w-2 h-2 rounded-full bg-rose-600 animate-ping"></span>
            Emergency & Support 24/7
          </div>

          <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight transition-all duration-300">
            Contact{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-700 via-indigo-600 to-pink-600 inline-block transition-transform duration-500 hover:scale-105 cursor-pointer">
              Safe Hospital Nawabshah
            </span>
          </h2>

          <p className="text-slate-600 text-base sm:text-lg font-medium">
            We are available 24/7 for emergency assistance, appointments, and general inquiries.
          </p>
        </div>

        {/* 🚑 Moving Ambulance (Header aur Cards ke bilkul darmiyan upar wali side par) */}
        <div className="w-full relative h-10 mb-8 pointer-events-none overflow-visible z-30">
          <div className="absolute top-0 w-full">
            <div className="animate-ambulance-drive text-5xl md:text-6xl select-none opacity-90 filter drop-shadow-[0_4px_12px_rgba(244,63,94,0.6)]">
              🚑
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start relative z-10">
          
          {/* Left Side: Contact Information Cards */}
          <div className="space-y-6">
            
            {/* Card 1: Emergency Hotline */}
            <div 
              onClick={() => window.location.href = 'tel:03053035304'}
              className="group bg-white/95 border border-purple-200/90 p-6 rounded-3xl shadow-[0_20px_50px_rgba(147,51,235,0.12)] backdrop-blur-xl flex items-center space-x-5 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_25px_60px_-15px_rgba(244,63,94,0.35)] hover:border-rose-300 hover:bg-rose-50/20 cursor-pointer"
            >
              <div className="w-14 h-14 rounded-2xl bg-rose-50 border border-rose-200 flex items-center justify-center text-2xl shadow-inner transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6 animate-pulse flex-shrink-0">
                🚨
              </div>
              <div>
                <p className="text-xs font-extrabold text-rose-600 uppercase tracking-widest transition-colors duration-300 group-hover:text-rose-700">Emergency Hotline</p>
                <h4 className="text-xl font-black text-slate-900 mt-0.5 transition-colors duration-300 group-hover:text-rose-600">0300-0000000</h4>
                <p className="text-slate-500 text-xs font-medium mt-0.5">Click to call • Available 24/7</p>
              </div>
            </div>

            {/* Card 2: Location */}
            <div className="group bg-white/95 border border-purple-200/90 p-6 rounded-3xl shadow-[0_20px_50px_rgba(147,51,235,0.12)] backdrop-blur-xl flex items-center space-x-5 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_25px_60px_-15px_rgba(147,51,235,0.35)] hover:border-purple-300 hover:bg-purple-50/20 cursor-pointer">
              <div className="w-14 h-14 rounded-2xl bg-purple-50 border border-purple-200 flex items-center justify-center text-2xl shadow-inner transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 flex-shrink-0">
                📍
              </div>
              <div>
                <p className="text-xs font-extrabold text-purple-700 uppercase tracking-widest transition-colors duration-300 group-hover:text-purple-800">Hospital Location</p>
                <h4 className="text-lg font-black text-slate-900 mt-0.5 transition-colors duration-300 group-hover:text-purple-700">Bismillah Hotel, Nawabshah, Sindh</h4>
                <p className="text-slate-500 text-xs font-medium mt-0.5">Easy access from all major areas of the city.</p>
              </div>
            </div>

            {/* Card 3: Working Hours */}
            <div className="group bg-white/95 border border-purple-200/90 p-6 rounded-3xl shadow-[0_20px_50px_rgba(147,51,235,0.12)] backdrop-blur-xl flex items-center space-x-5 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_25px_60px_-15px_rgba(20,184,166,0.35)] hover:border-teal-300 hover:bg-teal-50/20 cursor-pointer">
              <div className="w-14 h-14 rounded-2xl bg-teal-50 border border-teal-200 flex items-center justify-center text-2xl shadow-inner transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6 flex-shrink-0">
                🕒
              </div>
              <div>
                <p className="text-xs font-extrabold text-teal-700 uppercase tracking-widest transition-colors duration-300 group-hover:text-teal-800">Working Hours</p>
                <h4 className="text-lg font-black text-slate-900 mt-0.5 transition-colors duration-300 group-hover:text-teal-700">Open 24/7 (Emergency & OPD)</h4>
                <p className="text-slate-500 text-xs font-medium mt-0.5">Specialist OPD timings vary by doctor.</p>
              </div>
            </div>

          </div>

          {/* Right Side: Interactive Appointment & Inquiry Form */}
          <div className="bg-white/95 border border-purple-200/90 p-8 rounded-3xl shadow-[0_20px_50px_rgba(147,51,235,0.18)] backdrop-blur-xl relative transition-all duration-500 hover:border-purple-400 hover:shadow-[0_30px_70px_-15px_rgba(147,51,235,0.35)]">
            <h3 className="text-2xl font-black text-slate-900 mb-2">Book Appointment & Inquiry</h3>
            <p className="text-slate-600 text-sm font-medium mb-6">Fill out the form below and our team will get back to you shortly.</p>

            {responseMessage && (
              <div className={`mb-6 p-4 rounded-2xl text-xs font-bold text-center ${responseMessage.type === 'success' ? 'bg-emerald-100 border border-emerald-300 text-emerald-800' : 'bg-rose-100 border border-rose-300 text-rose-800'}`}>
                {responseMessage.text}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Patient Full Name */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Your Full Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Ali Ahmed"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-purple-50/50 border border-purple-200 rounded-2xl px-4 py-3 text-slate-900 text-sm focus:outline-none focus:border-purple-600 transition-colors"
                />
              </div>

              {/* Father Name */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Father Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Muhammad Ahmed"
                  value={formData.father_name}
                  onChange={(e) => setFormData({...formData, father_name: e.target.value})}
                  className="w-full bg-purple-50/50 border border-purple-200 rounded-2xl px-4 py-3 text-slate-900 text-sm focus:outline-none focus:border-purple-600 transition-colors"
                />
              </div>

              {/* Cast */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Cast</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Bhangwar / Shaikh"
                  value={formData.cast}
                  onChange={(e) => setFormData({...formData, cast: e.target.value})}
                  className="w-full bg-purple-50/50 border border-purple-200 rounded-2xl px-4 py-3 text-slate-900 text-sm focus:outline-none focus:border-purple-600 transition-colors"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number</label>
                  <input 
                    type="tel" 
                    required
                    placeholder="0300-1234567"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full bg-purple-50/50 border border-purple-200 rounded-2xl px-4 py-3 text-slate-900 text-sm focus:outline-none focus:border-purple-600 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Select Department</label>
                  <select 
                    value={formData.service}
                    onChange={(e) => setFormData({...formData, service: e.target.value})}
                    className="w-full bg-purple-50/50 border border-purple-200 rounded-2xl px-4 py-3 text-slate-900 text-sm focus:outline-none focus:border-purple-600 transition-colors"
                  >
                    <option value="General Consultation">General Consultation</option>
                    <option value="Emergency Care">Emergency Care</option>
                    <option value="Pediatric Care">Pediatric Care</option>
                    <option value="General Surgery">General Surgery</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Message / Inquiry</label>
                <textarea 
                  rows="3"
                  placeholder="Write your query or appointment details here..."
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full bg-purple-50/50 border border-purple-200 rounded-2xl px-4 py-3 text-slate-900 text-sm focus:outline-none focus:border-purple-600 transition-colors resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-purple-600 via-indigo-600 to-pink-500 text-white font-black py-4 rounded-2xl shadow-xl shadow-purple-600/30 hover:shadow-purple-600/50 transform hover:-translate-y-0.5 transition-all duration-300 cursor-pointer active:scale-95 border border-white/30 disabled:opacity-50"
              >
                {loading ? 'Submitting...' : 'Submit Appointment 🚀'}
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}