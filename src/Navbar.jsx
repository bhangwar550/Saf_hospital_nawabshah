import React, { useState, useEffect } from 'react';

export default function Navbar({ activeTab, setActiveTab }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isEmergencyOpen, setIsEmergencyOpen] = useState(false);
  const [isAppointmentOpen, setIsAppointmentOpen] = useState(false);
  const [isAdminLoginOpen, setIsAdminLoginOpen] = useState(false);
  
  const [loading, setLoading] = useState(false);
  const [doctorsList, setDoctorsList] = useState([]);
  const [roomsList, setRoomsList] = useState([]);
  const [responseMessage, setResponseMessage] = useState(null);

  const [adminCredentials, setAdminCredentials] = useState({ email: '', password: '' });
  const [adminLoginError, setAdminLoginError] = useState(null);

  const [appointmentData, setAppointmentData] = useState({
    name: '',
    father_name: '',
    cast: '',
    phone: '',
    doctor_id: '',
    doctor: '',
    fee: '1000',
    date: '',
    token_number: '',
    booking_type: 'doctor',
    room_id: '',
    room_name: '',
    room_rent: '3500',
    nights: '1',
    total_room_bill: '3500'
  });

  const generateToken = () => 'SH-' + Math.floor(1000 + Math.random() * 9000);

  useEffect(() => {
    setAppointmentData(prev => ({
      ...prev,
      token_number: generateToken()
    }));

    // Doctors fetch
    fetch('http://127.0.0.1:8000/api/doctors')
      .then((res) => res.json())
      .then((data) => {
        const doctorList = Array.isArray(data) ? data : (data.data || []);
        if (doctorList.length > 0) {
          setDoctorsList(doctorList);
          const firstDoc = doctorList[0];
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

    // Rooms fetch
    fetch('http://127.0.0.1:8000/api/rooms')
      .then((res) => res.json())
      .then((data) => {
        const roomList = Array.isArray(data) ? data : (data.data || []);
        if (roomList.length > 0) {
          setRoomsList(roomList);
          const firstRoom = roomList[0];
          const roomRent = firstRoom.price || firstRoom.rent_per_night || '3500';
          setAppointmentData(prev => ({
            ...prev,
            room_id: firstRoom.id,
            room_name: `${firstRoom.name} (${firstRoom.type})`,
            room_rent: roomRent,
            total_room_bill: roomRent
          }));
        }
      })
      .catch((err) => console.log('Error fetching rooms:', err));
  }, []);

  // Doctor card se jab "Book Appointment" click ho ga tab yeh event listen kare ga
  useEffect(() => {
    const handleOpenModal = (e) => {
      const selectedId = e.detail?.doctorId;
      
      setIsAppointmentOpen(true);
      setAppointmentData(prev => {
        const newToken = generateToken();
        if (selectedId && doctorsList.length > 0) {
          const foundDoc = doctorsList.find(d => d.id == selectedId);
          if (foundDoc) {
            const foundFee = foundDoc.fee || foundDoc.consultation_fee || foundDoc.charges || '1000';
            return {
              ...prev,
              booking_type: 'doctor',
              doctor_id: foundDoc.id,
              doctor: `${foundDoc.name} (${foundDoc.specialization})`,
              fee: foundFee,
              token_number: newToken
            };
          }
        }
        return { ...prev, token_number: newToken };
      });
    };

    window.addEventListener('openAppointmentModal', handleOpenModal);
    return () => {
      window.removeEventListener('openAppointmentModal', handleOpenModal);
    };
  }, [doctorsList]);

  const handleAdminClick = () => {
    const isLoggedIn = localStorage.getItem('admin_logged_in');
    if (isLoggedIn === 'true') {
      setActiveTab('admin');
    } else {
      setIsAdminLoginOpen(true);
    }
  };

  const handleAdminLoginSubmit = (e) => {
    e.preventDefault();
    if (adminCredentials.email === 'admin@safehospital.com' && adminCredentials.password === 'admin123') {
      localStorage.setItem('admin_logged_in', 'true');
      setIsAdminLoginOpen(false);
      setAdminLoginError(null);
      setAdminCredentials({ email: '', password: '' });
      setActiveTab('admin');
    } else {
      setAdminLoginError('❌ Invalid Email or Password!');
    }
  };

  const handleAppointmentSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResponseMessage(null);
    
    const payload = {
      doctor_id: appointmentData.doctor_id || (doctorsList.length > 0 ? doctorsList[0].id : 1),
      doctor_name: appointmentData.doctor,
      patient_name: appointmentData.name,
      father_name: appointmentData.father_name,
      cast: appointmentData.cast,
      phone: appointmentData.phone,
      appointment_date: appointmentData.date,
      appointment_time: '10:00 AM',
      fees: appointmentData.fee,
      message: `${appointmentData.token_number}`,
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

      if (response.ok && (result.success || response.status === 201)) {
        setResponseMessage({ 
          type: 'success', 
          text: `✅ Appointment Booked! Doctor: ${appointmentData.doctor} | Fee: Rs. ${appointmentData.fee} | Token: ${appointmentData.token_number}` 
        });
        
        setTimeout(() => {
          setIsAppointmentOpen(false);
          setResponseMessage(null);
        }, 3500);

      } else {
        setResponseMessage({ 
          type: 'error', 
          text: result.message || '❌ Failed to process appointment. Please try again.' 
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
      <header className="sticky top-0 z-50 bg-[#F3E8FF]/95 border-b border-purple-300/60 shadow-xl shadow-purple-900/10 backdrop-blur-xl transition-all duration-300 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex justify-between items-center h-20">
            
            {/* Logo */}
            <div onClick={() => setActiveTab('all')} className="flex items-center space-x-3 cursor-pointer group mr-auto">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-purple-600 to-pink-500 flex items-center justify-center text-white shadow-md border border-white/60">
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                  <path d="M19 10.5h-5.5V5h-3v5.5H5v3h5.5V19h3v-5.5H19v-3z"/>
                </svg>
              </div>
              <div>
                <h1 className="text-lg font-black text-slate-900 tracking-tight">
                  SaF Hospital <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-700 to-pink-600">Nawabshah</span>
                </h1>
                <p className="text-[10px] font-extrabold text-purple-800 uppercase tracking-widest bg-purple-200/80 px-2 py-0.5 rounded-full inline-block mt-0.5 border border-purple-300">
                  24/7 Health & Room Admissions
                </p>
              </div>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center space-x-8 font-bold text-sm text-slate-700 mx-4">
              {[
                { id: 'all', label: 'Home' },
                { id: 'doctors', label: 'Our Doctors' },
                { id: 'rooms', label: '🏨 Rooms & Rates' },
                { id: 'track', label: '🔍 Check Appointment' },
                { id: 'admin', label: '⚡ Admin', isAction: true }
              ].map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => tab.isAction ? handleAdminClick() : setActiveTab(tab.id)}
                    className={`relative pb-2 transition-all duration-300 cursor-pointer group flex flex-col items-center ${
                      isActive ? 'text-purple-700 font-black' : 'text-slate-600 hover:text-purple-600'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span className={`absolute bottom-0 h-1 rounded-full bg-gradient-to-r from-purple-600 to-pink-500 transition-all duration-300 ${
                      isActive ? 'w-full opacity-100 shadow-sm shadow-purple-500/50' : 'w-0 opacity-0 group-hover:w-3/4 group-hover:opacity-60'
                    }`} />
                  </button>
                );
              })}
            </nav>

            {/* Action Buttons */}
            <div className="hidden md:flex items-center space-x-3 ml-auto">
              <button 
                onClick={() => setIsEmergencyOpen(true)}
                className="text-xs font-black text-rose-700 bg-rose-100 px-3.5 py-2.5 rounded-xl border border-rose-300 flex items-center gap-2 cursor-pointer"
              >
                <span className="animate-bounce text-sm">🚨</span> Emergency
              </button>

              <button
                onClick={() => setActiveTab('doctors')}
                className="bg-gradient-to-r from-purple-600 to-pink-500 text-white font-black text-xs px-5 py-3 rounded-xl shadow-lg cursor-pointer border border-white/40"
              >
                Book Appointment 📅
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button onClick={() => setIsOpen(!isOpen)} className="w-10 h-10 rounded-xl bg-purple-200 text-purple-900 border border-purple-300 flex items-center justify-center font-bold text-xl">
                {isOpen ? '✕' : '☰'}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {isOpen && (
          <div className="md:hidden bg-[#F3E8FF] border-b border-purple-300 px-6 py-4 flex flex-col space-y-3">
            <button onClick={() => { setActiveTab('all'); setIsOpen(false); }} className="text-left font-bold text-slate-700 py-1">Home</button>
            <button onClick={() => { setActiveTab('doctors'); setIsOpen(false); }} className="text-left font-bold text-slate-700 py-1">Our Doctors</button>
            <button onClick={() => { setActiveTab('rooms'); setIsOpen(false); }} className="text-left font-bold text-purple-700 py-1">🏨 Rooms & Rates</button>
            <button onClick={() => { setActiveTab('track'); setIsOpen(false); }} className="text-left font-bold text-slate-700 py-1">🔍 Check Appointment</button>
            <button onClick={() => { handleAdminClick(); setIsOpen(false); }} className="text-left font-bold text-slate-700 py-1">⚡ Admin Dashboard</button>
            
            <div className="pt-2 flex flex-col gap-2">
              <button onClick={() => { setIsOpen(false); setIsEmergencyOpen(true); }} className="text-xs font-black text-rose-700 bg-rose-100 py-2.5 rounded-xl border border-rose-300 text-center">🚨 Emergency</button>
              <button onClick={() => { 
                setIsOpen(false); 
                setActiveTab('doctors'); 
              }} className="bg-gradient-to-r from-purple-600 to-pink-500 text-white font-black py-3 rounded-xl text-center text-xs">Book Appointment 📅</button>
            </div>
          </div>
        )}
      </header>

      {/* Emergency Modal */}
      {isEmergencyOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-md p-4">
          <div className="bg-[#F3E8FF] border border-purple-300 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl text-center space-y-4 relative">
            <button onClick={() => setIsEmergencyOpen(false)} className="absolute top-4 right-4 w-8 h-8 rounded-full bg-purple-200 text-purple-900 flex items-center justify-center font-bold cursor-pointer">✕</button>
            <div className="w-16 h-16 bg-rose-100 border border-rose-300 rounded-2xl mx-auto flex items-center justify-center text-3xl">🚨</div>
            <h3 className="text-xl font-black text-slate-900">Emergency 24/7 Helpline</h3>
            <p className="text-slate-600 text-xs sm:text-sm">For emergency ambulance service or immediate ICU room admission, contact directly:</p>
            <div className="bg-white p-4 rounded-2xl border border-purple-200">
              <p className="text-xs text-slate-500 font-bold">Emergency Hotline</p>
              <a href="tel:02440000000" className="text-xl font-black text-rose-600 hover:underline">0244-0000000</a>
            </div>
            <div className="flex gap-3 pt-2">
              <a href="tel:02440000000" className="flex-1 bg-rose-600 hover:bg-rose-700 text-white font-black py-3 rounded-xl text-xs text-center">Call Emergency 📞</a>
              <button onClick={() => setIsEmergencyOpen(false)} className="flex-1 bg-purple-200 text-purple-900 font-bold py-3 rounded-xl text-xs cursor-pointer">Close</button>
            </div>
          </div>
        </div>
      )}

      {/* Admin Login Modal */}
      {isAdminLoginOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-md p-4">
          <div className="bg-[#F3E8FF] border border-purple-300 rounded-3xl p-6 sm:p-8 max-w-sm w-full shadow-2xl space-y-4 relative">
            <button onClick={() => setIsAdminLoginOpen(false)} className="absolute top-4 right-4 w-8 h-8 rounded-full bg-purple-200 text-purple-900 flex items-center justify-center font-bold cursor-pointer">✕</button>
            <div className="text-center space-y-1">
              <div className="w-12 h-12 bg-purple-200 rounded-2xl mx-auto flex items-center justify-center text-2xl mb-2">🔐</div>
              <h3 className="text-xl font-black text-slate-900">Manager Login</h3>
              <p className="text-slate-600 text-xs">Enter credentials to access Admin Dashboard.</p>
            </div>
            {adminLoginError && <div className="p-3 rounded-xl text-xs font-bold text-center bg-rose-100 text-rose-700 border border-rose-300">{adminLoginError}</div>}
            <form onSubmit={handleAdminLoginSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Email</label>
                <input type="email" required placeholder="admin@safehospital.com" value={adminCredentials.email} onChange={(e) => setAdminCredentials({...adminCredentials, email: e.target.value})} className="w-full bg-white border border-purple-200 rounded-xl px-4 py-2 text-slate-900 text-xs focus:outline-none focus:border-purple-600" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Password</label>
                <input type="password" required placeholder="••••••••" value={adminCredentials.password} onChange={(e) => setAdminCredentials({...adminCredentials, password: e.target.value})} className="w-full bg-white border border-purple-200 rounded-xl px-4 py-2 text-slate-900 text-xs focus:outline-none focus:border-purple-600" />
              </div>
              <div className="pt-2 flex gap-3">
                <button type="submit" className="flex-1 bg-purple-700 text-white font-black py-3 rounded-xl text-xs cursor-pointer">Login ⚡</button>
                <button type="button" onClick={() => setIsAdminLoginOpen(false)} className="bg-purple-200 text-purple-900 font-bold px-4 py-3 rounded-xl text-xs cursor-pointer">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Appointment Modal with Auto-Token and Selected Doctor */}
      {isAppointmentOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-md p-4">
          <div className="bg-[#F3E8FF] border border-purple-300 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl space-y-4 relative max-h-[90vh] overflow-y-auto">
            <button onClick={() => setIsAppointmentOpen(false)} className="absolute top-4 right-4 w-8 h-8 rounded-full bg-purple-200 text-purple-900 flex items-center justify-center font-bold cursor-pointer">✕</button>

            <div className="text-center space-y-1">
              <h3 className="text-xl font-black text-slate-900">Book Doctor Appointment</h3>
              <p className="text-xs font-bold text-purple-700 bg-purple-200/60 py-1 px-3 rounded-full inline-block">
                Token: {appointmentData.token_number}
              </p>
            </div>

            {responseMessage && (
              <div className={`p-3 rounded-xl text-xs font-bold text-center ${responseMessage.type === 'success' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}`}>
                {responseMessage.text}
              </div>
            )}

            <form onSubmit={handleAppointmentSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Selected Doctor & Fee</label>
                <select 
                  value={appointmentData.doctor_id} 
                  onChange={(e) => {
                    const docId = e.target.value;
                    const found = doctorsList.find(d => d.id == docId);
                    if (found) {
                      const feeVal = found.fee || found.consultation_fee || found.charges || '1000';
                      setAppointmentData(prev => ({
                        ...prev,
                        doctor_id: found.id,
                        doctor: `${found.name} (${found.specialization})`,
                        fee: feeVal
                      }));
                    }
                  }}
                  className="w-full bg-white border border-purple-200 rounded-xl px-4 py-2 text-slate-900 text-xs font-semibold"
                >
                  {doctorsList.map(doc => (
                    <option key={doc.id} value={doc.id}>
                      {doc.name} - {doc.specialization} (Rs. {doc.fee || doc.consultation_fee || 1000})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Appointment Date</label>
                <input 
                  type="date" 
                  required 
                  value={appointmentData.date} 
                  onChange={(e) => setAppointmentData({...appointmentData, date: e.target.value})} 
                  className="w-full bg-white border border-purple-200 rounded-xl px-4 py-2 text-slate-900 text-xs" 
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Patient Full Name</label>
                <input type="text" required placeholder="Enter patient name" value={appointmentData.name} onChange={(e) => setAppointmentData({...appointmentData, name: e.target.value})} className="w-full bg-white border border-purple-200 rounded-xl px-4 py-2 text-slate-900 text-xs" />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Father's Name</label>
                  <input type="text" required placeholder="Father name" value={appointmentData.father_name} onChange={(e) => setAppointmentData({...appointmentData, father_name: e.target.value})} className="w-full bg-white border border-purple-200 rounded-xl px-4 py-2 text-slate-900 text-xs" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Cast</label>
                  <input type="text" required placeholder="Cast" value={appointmentData.cast} onChange={(e) => setAppointmentData({...appointmentData, cast: e.target.value})} className="w-full bg-white border border-purple-200 rounded-xl px-4 py-2 text-slate-900 text-xs" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number</label>
                <input type="tel" required placeholder="03XXXXXXXXX" value={appointmentData.phone} onChange={(e) => setAppointmentData({...appointmentData, phone: e.target.value})} className="w-full bg-white border border-purple-200 rounded-xl px-4 py-2 text-slate-900 text-xs" />
              </div>

              <button type="submit" disabled={loading} className="w-full bg-purple-700 text-white font-black py-3 rounded-xl text-xs cursor-pointer">
                {loading ? 'Processing...' : `Confirm Booking & Pay Rs. ${appointmentData.fee} 🚀`}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}