import React, { useState, useEffect } from 'react';

export default function Navbar({ activeTab, setActiveTab }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isEmergencyOpen, setIsEmergencyOpen] = useState(false);
  const [isAppointmentOpen, setIsAppointmentOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [doctorsList, setDoctorsList] = useState([]);
  const [responseMessage, setResponseMessage] = useState(null);

  // Appointment Form State
  const [appointmentData, setAppointmentData] = useState({
    name: '',
    phone: '',
    doctor_id: '',
    doctor: '',
    fee: '1000',
    date: ''
  });

  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/doctors')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.data.length > 0) {
          setDoctorsList(data.data);
          const firstDoc = data.data[0];
          const docFee = firstDoc.fee || firstDoc.consultation_fee || firstDoc.charges || '1000';
          
          setAppointmentData((prev) => ({
            ...prev,
            doctor_id: prev.doctor_id || firstDoc.id,
            doctor: prev.doctor || `${firstDoc.name} (${firstDoc.specialization})`,
            fee: docFee
          }));
        }
      })
      .catch((err) => console.log('Error fetching doctors:', err));

    const handleOpenModal = (e) => {
      const selectedId = e.detail.doctorId;
      setIsAppointmentOpen(true);
      if (selectedId && doctorsList.length > 0) {
        const foundDoc = doctorsList.find(d => d.id == selectedId);
        if (foundDoc) {
          const foundFee = foundDoc.fee || foundDoc.consultation_fee || foundDoc.charges || '1000';
          setAppointmentData(prev => ({
            ...prev,
            doctor_id: foundDoc.id,
            doctor: `${foundDoc.name} (${foundDoc.specialization})`,
            fee: foundFee
          }));
        }
      }
    };

    window.addEventListener('openAppointmentModal', handleOpenModal);
    return () => {
      window.removeEventListener('openAppointmentModal', handleOpenModal);
    };
  }, [doctorsList]);

  const handleAppointmentSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResponseMessage(null);

    const tokenNumber = 'SH-' + Math.floor(1000 + Math.random() * 9000);
    
    const payload = {
      doctor_id: appointmentData.doctor_id || (doctorsList.length > 0 ? doctorsList[0].id : 1),
      doctor_name: appointmentData.doctor,
      patient_name: appointmentData.name,
      phone: appointmentData.phone,
      appointment_date: appointmentData.date,
      appointment_time: '10:00 AM',
      fees: appointmentData.fee,
      message: `Token: ${tokenNumber}`,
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
          text: `✅ Appointment Booked! Fee: Rs. ${appointmentData.fee} | Token: ${tokenNumber}` 
        });
        
        const defaultDoc = doctorsList.length > 0 ? doctorsList[0] : null;
        setAppointmentData({
          name: '',
          phone: '',
          doctor_id: defaultDoc ? defaultDoc.id : '',
          doctor: defaultDoc ? `${defaultDoc.name} (${defaultDoc.specialization})` : '',
          fee: defaultDoc ? (defaultDoc.fee || defaultDoc.consultation_fee || defaultDoc.charges || '1000') : '1000',
          date: ''
        });

        setTimeout(() => {
          setIsAppointmentOpen(false);
          setResponseMessage(null);
        }, 3500);

      } else {
        setResponseMessage({ 
          type: 'error', 
          text: result.message || '❌ Failed to book appointment. Please try again.' 
        });
      }

    } catch (error) {
      console.error('Backend error:', error);
      setResponseMessage({ 
        type: 'error', 
        text: '❌ Server error or backend offline.' 
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* CSS Keyframes for Floating Cubes Animation */}
      <style>{`
        @keyframes floatPinkCube {
          0% {
            transform: translateY(0px) rotate(0deg);
            opacity: 0.2;
          }
          50% {
            transform: translateY(-20px) rotate(180deg);
            opacity: 0.5;
          }
          100% {
            transform: translateY(0px) rotate(360deg);
            opacity: 0.2;
          }
        }
        .cube-pk1 { animation: floatPinkCube 6s ease-in-out infinite; }
        .cube-pk2 { animation: floatPinkCube 8s ease-in-out infinite 1s; }
        .cube-pk3 { animation: floatPinkCube 7s ease-in-out infinite 2s; }
        .cube-pk4 { animation: floatPinkCube 9s ease-in-out infinite 0.5s; }
        .cube-pk5 { animation: floatPinkCube 7.5s ease-in-out infinite 1.5s; }
        .cube-pk6 { animation: floatPinkCube 10s ease-in-out infinite 2.5s; }
      `}</style>

      {/* Soft Pink / Lavender Background Theme */}
      <header className="sticky top-0 z-50 bg-[#F3E8FF]/95 border-b border-purple-300/60 shadow-xl shadow-purple-900/10 backdrop-blur-xl transition-all duration-300 relative overflow-hidden">
        
        {/* Animated Background Floating Cubes Layer */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
          <div className="absolute top-2 left-[7%] w-5 h-5 rounded border border-purple-400/50 bg-purple-300/30 cube-pk1"></div>
          <div className="absolute top-3 right-[15%] w-7 h-7 rounded-md border border-pink-400/50 bg-pink-300/20 cube-pk2"></div>
          <div className="absolute top-1/2 left-[25%] w-6 h-6 rounded border border-purple-500/40 bg-purple-300/30 cube-pk3"></div>
          <div className="absolute top-4 right-[40%] w-8 h-8 rounded-lg border border-pink-400/40 bg-purple-400/20 cube-pk4"></div>
          <div className="absolute bottom-1 left-[60%] w-5 h-5 rounded border border-purple-400/50 bg-pink-300/30 cube-pk5"></div>
          <div className="absolute top-3 right-[75%] w-6 h-6 rounded-md border border-pink-400/40 bg-purple-500/20 cube-pk6"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex justify-between items-center h-20">
            
            {/* Logo & Brand */}
            <div onClick={() => setActiveTab && setActiveTab('all')} className="flex items-center space-x-3 cursor-pointer group">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-purple-600 to-pink-500 flex items-center justify-center text-white text-xl font-black shadow-md shadow-purple-500/20 transform transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3 border border-white/60">
                SH
              </div>
              <div>
                <h1 className="text-lg font-black text-slate-900 tracking-tight group-hover:text-purple-700 transition-colors duration-300">
                  Safe Hospital <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-700 to-pink-600">Nawabshah</span>
                </h1>
                <p className="text-[10px] font-extrabold text-purple-800 uppercase tracking-widest bg-purple-200/80 px-2 py-0.5 rounded-full inline-block mt-0.5 border border-purple-300">
                  24/7 Health & Pediatric Care
                </p>
              </div>
            </div>

            {/* Desktop Navigation Links with Active Bottom Line */}
            <nav className="hidden md:flex items-center space-x-8 font-bold text-sm text-slate-700">
              <button 
                onClick={() => setActiveTab && setActiveTab('all')} 
                className={`relative py-2 hover:text-purple-700 transition-colors cursor-pointer ${activeTab === 'all' ? 'text-purple-700' : ''}`}
              >
                Home
                {activeTab === 'all' && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-purple-600 to-pink-500 rounded-full"></span>
                )}
              </button>
              
              <button 
                onClick={() => setActiveTab && setActiveTab('services')} 
                className={`relative py-2 hover:text-purple-700 transition-colors cursor-pointer ${activeTab === 'services' ? 'text-purple-700' : ''}`}
              >
                Services
                {activeTab === 'services' && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-purple-600 to-pink-500 rounded-full"></span>
                )}
              </button>

              <button 
                onClick={() => setActiveTab && setActiveTab('doctors')} 
                className={`relative py-2 hover:text-purple-700 transition-colors cursor-pointer ${activeTab === 'doctors' ? 'text-purple-700' : ''}`}
              >
                Our Doctors
                {activeTab === 'doctors' && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-purple-600 to-pink-500 rounded-full"></span>
                )}
              </button>

              <button 
                onClick={() => setActiveTab && setActiveTab('about')} 
                className={`relative py-2 hover:text-purple-700 transition-colors cursor-pointer ${activeTab === 'about' ? 'text-purple-700' : ''}`}
              >
                About Us
                {activeTab === 'about' && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-purple-600 to-pink-500 rounded-full"></span>
                )}
              </button>

              <button 
                onClick={() => setActiveTab && setActiveTab('contact')} 
                className={`relative py-2 hover:text-purple-700 transition-colors cursor-pointer ${activeTab === 'contact' ? 'text-purple-700' : ''}`}
              >
                Contact
                {activeTab === 'contact' && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-purple-600 to-pink-500 rounded-full"></span>
                )}
              </button>
            </nav>

            {/* Action Buttons */}
            <div className="hidden md:flex items-center space-x-4">
              <button 
                onClick={() => setIsEmergencyOpen(true)}
                className="text-xs font-black text-rose-700 bg-rose-100 px-3.5 py-2.5 rounded-xl border border-rose-300 flex items-center gap-2 shadow-sm hover:bg-rose-200 transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
              >
                <span className="animate-bounce text-sm">🚨</span> Emergency
              </button>

              <button
                onClick={() => setIsAppointmentOpen(true)}
                className="relative group overflow-hidden bg-gradient-to-r from-purple-600 via-purple-500 to-pink-500 text-white font-black text-xs px-6 py-3 rounded-xl shadow-lg shadow-purple-600/20 cursor-pointer transition-all duration-300 hover:shadow-purple-600/40 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 border border-white/40"
              >
                <span className="relative z-10 flex items-center gap-1.5">
                  Book Appointment <span className="transition-transform duration-300 group-hover:rotate-12">📅</span>
                </span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-10 h-10 rounded-xl bg-purple-200 text-purple-900 border border-purple-300 flex items-center justify-center focus:outline-none transition-transform duration-300 active:scale-90"
                aria-label="Toggle Menu"
              >
                <span className="text-xl font-bold transition-transform duration-300">
                  {isOpen ? '✕' : '☰'}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out bg-[#F3E8FF]/95 backdrop-blur-2xl border-b border-purple-300 shadow-2xl ${isOpen ? 'max-h-[450px] opacity-100 py-4 px-6' : 'max-h-0 opacity-0 py-0 px-6'}`}>
          <div className="flex flex-col space-y-3">
            <button onClick={() => { setActiveTab && setActiveTab('all'); setIsOpen(false); }} className={`text-left font-bold py-1.5 transition-colors border-b border-purple-200 ${activeTab === 'all' ? 'text-purple-700 font-black pl-2 bg-purple-200/50 rounded-lg' : 'text-slate-700'}`}>Home</button>
            <button onClick={() => { setActiveTab && setActiveTab('services'); setIsOpen(false); }} className={`text-left font-bold py-1.5 transition-colors border-b border-purple-200 ${activeTab === 'services' ? 'text-purple-700 font-black pl-2 bg-purple-200/50 rounded-lg' : 'text-slate-700'}`}>Services</button>
            <button onClick={() => { setActiveTab && setActiveTab('doctors'); setIsOpen(false); }} className={`text-left font-bold py-1.5 transition-colors border-b border-purple-200 ${activeTab === 'doctors' ? 'text-purple-700 font-black pl-2 bg-purple-200/50 rounded-lg' : 'text-slate-700'}`}>Our Doctors</button>
            <button onClick={() => { setActiveTab && setActiveTab('about'); setIsOpen(false); }} className={`text-left font-bold py-1.5 transition-colors border-b border-purple-200 ${activeTab === 'about' ? 'text-purple-700 font-black pl-2 bg-purple-200/50 rounded-lg' : 'text-slate-700'}`}>About Us</button>
            <button onClick={() => { setActiveTab && setActiveTab('contact'); setIsOpen(false); }} className={`text-left font-bold py-1.5 transition-colors ${activeTab === 'contact' ? 'text-purple-700 font-black pl-2 bg-purple-200/50 rounded-lg' : 'text-slate-700'}`}>Contact</button>
            
            <div className="pt-3 flex flex-col gap-2.5">
              <button 
                onClick={() => { setIsOpen(false); setIsEmergencyOpen(true); }}
                className="text-xs font-black text-rose-700 bg-rose-100 px-3.5 py-2.5 rounded-xl border border-rose-300 flex items-center justify-center gap-2 hover:bg-rose-200 transition-colors cursor-pointer"
              >
                <span className="animate-bounce text-sm">🚨</span> Emergency
              </button>
              
              <button
                onClick={() => { setIsOpen(false); setIsAppointmentOpen(true); }}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white font-black py-3 rounded-xl shadow-md shadow-purple-600/20 transition-transform active:scale-95 border border-white/30 cursor-pointer"
              >
                Book Appointment 📅
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Emergency Popup Modal */}
      {isEmergencyOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-md p-4">
          <div className="bg-[#F3E8FF] border border-rose-300 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl text-center space-y-4 relative">
            <button 
              onClick={() => setIsEmergencyOpen(false)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-purple-200 text-purple-900 hover:bg-purple-300 flex items-center justify-center font-bold cursor-pointer"
            >
              ✕
            </button>
            <div className="w-16 h-16 bg-rose-100 border border-rose-300 rounded-2xl mx-auto flex items-center justify-center text-3xl animate-bounce shadow-inner">
              🚨
            </div>
            <h3 className="text-xl font-black text-slate-900">Safe Hospital Emergency Care</h3>
            <p className="text-slate-700 text-xs sm:text-sm">
              For immediate medical assistance or ambulance service in Nawabshah, call our 24/7 hotline right now:
            </p>
            <div className="bg-white p-4 rounded-2xl border border-purple-200 shadow-sm">
              <p className="text-xs text-slate-500 font-bold">Emergency Helpline Number</p>
              <a href="tel:03000000000" className="text-xl font-black text-rose-600 hover:underline">
                0300-0000000
              </a>
            </div>
            <div className="flex gap-3 pt-2">
              <a 
                href="tel:03000000000"
                className="flex-1 bg-rose-600 hover:bg-rose-500 text-white font-black py-3 rounded-xl text-xs transition-colors text-center shadow-lg shadow-rose-600/30"
              >
                Call Now 📞
              </a>
              <button 
                onClick={() => setIsEmergencyOpen(false)}
                className="flex-1 bg-purple-200 hover:bg-purple-300 text-purple-900 font-bold py-3 rounded-xl text-xs transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Appointment Booking Modal */}
      {isAppointmentOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-md p-4">
          <div className="bg-[#F3E8FF] border border-purple-300 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl space-y-4 relative max-h-[90vh] overflow-y-auto">
            
            <button 
              onClick={() => setIsAppointmentOpen(false)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-purple-200 text-purple-900 hover:bg-purple-300 flex items-center justify-center font-bold cursor-pointer"
            >
              ✕
            </button>

            <div className="text-center space-y-1">
              <div className="w-12 h-12 bg-purple-200 border border-purple-300 rounded-2xl mx-auto flex items-center justify-center text-2xl mb-2 shadow-inner">
                📅
              </div>
              <h3 className="text-xl font-black text-slate-900">Book Your Appointment</h3>
              <p className="text-slate-600 text-xs">Select a specialist and check consultation fee.</p>
            </div>

            {responseMessage && (
              <div className={`p-3 rounded-xl text-xs font-bold text-center ${responseMessage.type === 'success' ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' : 'bg-rose-100 text-rose-800 border border-rose-300'}`}>
                {responseMessage.text}
              </div>
            )}

            <form onSubmit={handleAppointmentSubmit} className="space-y-3 pt-1">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Full Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Ali Ahmed"
                  value={appointmentData.name}
                  onChange={(e) => setAppointmentData({...appointmentData, name: e.target.value})}
                  className="w-full bg-white border border-purple-200 rounded-xl px-4 py-2 text-slate-900 text-xs focus:outline-none focus:border-purple-600 shadow-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number</label>
                <input 
                  type="tel" 
                  required
                  placeholder="03001234567"
                  value={appointmentData.phone}
                  onChange={(e) => setAppointmentData({...appointmentData, phone: e.target.value})}
                  className="w-full bg-white border border-purple-200 rounded-xl px-4 py-2 text-slate-900 text-xs focus:outline-none focus:border-purple-600 shadow-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Select Doctor & Fee</label>
                <select 
                  value={appointmentData.doctor_id}
                  onChange={(e) => {
                    const selectedDoc = doctorsList.find(d => d.id == e.target.value);
                    if (selectedDoc) {
                      const selectedFee = selectedDoc.fee || selectedDoc.consultation_fee || selectedDoc.charges || '1000';
                      setAppointmentData({
                        ...appointmentData,
                        doctor_id: selectedDoc.id,
                        doctor: `${selectedDoc.name} (${selectedDoc.specialization})`,
                        fee: selectedFee
                      });
                    }
                  }}
                  className="w-full bg-white border border-purple-200 rounded-xl px-4 py-2 text-slate-900 text-xs focus:outline-none focus:border-purple-600 shadow-xs"
                >
                  {doctorsList.map((doc) => (
                    <option key={doc.id} value={doc.id}>
                      {doc.name} - {doc.specialization} [Fee: Rs. {doc.fee || doc.consultation_fee || doc.charges || '1000'}]
                    </option>
                  ))}
                </select>
              </div>

              <div className="bg-white border border-purple-200 p-3 rounded-xl flex justify-between items-center text-xs shadow-xs">
                <span className="text-slate-700 font-bold">Consultation Fee:</span>
                <span className="text-purple-700 font-black text-sm">Rs. {appointmentData.fee || '1000'}</span>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Preferred Date</label>
                <input 
                  type="date" 
                  required
                  value={appointmentData.date}
                  onChange={(e) => setAppointmentData({...appointmentData, date: e.target.value})}
                  className="w-full bg-white border border-purple-200 rounded-xl px-4 py-2 text-slate-900 text-xs focus:outline-none focus:border-purple-600 shadow-xs"
                />
              </div>

              <div className="pt-2 flex gap-3">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-gradient-to-r from-purple-600 to-pink-500 text-white font-black py-3 rounded-xl text-xs shadow-lg shadow-purple-600/20 cursor-pointer hover:opacity-90 transition-opacity disabled:opacity-50"
                >
                  {loading ? 'Saving...' : 'Confirm Appointment 💾'}
                </button>
                <button
                  type="button"
                  onClick={() => setIsAppointmentOpen(false)}
                  className="bg-purple-200 hover:bg-purple-300 text-purple-900 font-bold px-4 py-3 rounded-xl text-xs transition-colors cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>

          </div>
        </div>
      )}
    </>
  );
}