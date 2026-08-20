import React, { useState } from 'react';

export default function UserDashboard() {
  const [queryInput, setQueryInput] = useState('');
  const [appointmentData, setAppointmentData] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleTrackStatus = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage('');
    setAppointmentData(null);

    try {
      // Backend par query (token, phone ya name) ke zariye search karne ki request bhej rahe hain
      const response = await fetch(`http://127.0.0.1:8000/api/appointments/track?query=${encodeURIComponent(queryInput.trim())}`);
      const result = await response.json();

      if (response.ok && result.success) {
        setAppointmentData(result.data);
      } else {
        setErrorMessage('Koi aisi appointment nahi mili. Bara-e-karam apna theek Token Number, Phone Number ya Name likhein.');
      }
    } catch (error) {
      console.error('Tracking error:', error);
      setErrorMessage('Server error ya connection band hai.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-12">
      <div className="bg-[#F3E8FF] border border-purple-300 rounded-3xl p-6 sm:p-8 shadow-2xl text-center space-y-6">
        
        <div className="w-16 h-16 bg-purple-200 border border-purple-300 rounded-2xl mx-auto flex items-center justify-center text-3xl shadow-inner">
          🔍
        </div>

        <div>
          <h2 className="text-2xl font-black text-slate-900">Track Your Appointment Status</h2>
          <p className="text-slate-600 text-xs mt-1">
            Apna Token Number (e.g. SH-4821) ya Phone Number yahan enter karein aur check karein ke appointment Approve hui ya nahi.
          </p>
        </div>

        <form onSubmit={handleTrackStatus} className="space-y-4">
          <div>
            <input 
              type="text" 
              required
              placeholder="Enter Token, Phone or Name"
              value={queryInput}
              onChange={(e) => setQueryInput(e.target.value)}
              className="w-full bg-white border border-purple-200 rounded-2xl px-5 py-3 text-slate-900 text-sm focus:outline-none focus:border-purple-600 shadow-xs font-black text-center tracking-wider"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white font-black py-3.5 rounded-2xl text-xs shadow-lg shadow-purple-600/25 cursor-pointer hover:opacity-95 transition-opacity disabled:opacity-50"
          >
            {loading ? 'Checking Status...' : 'Check Live Status 🚀'}
          </button>
        </form>

        {errorMessage && (
          <div className="bg-rose-100 border border-rose-300 text-rose-800 p-4 rounded-2xl text-xs font-bold">
            {errorMessage}
          </div>
        )}

        {appointmentData && (
          <div className="bg-white border border-purple-200 p-6 rounded-2xl text-left space-y-3 shadow-md">
            <div className="flex justify-between items-center border-b border-purple-100 pb-3">
              <span className="text-xs font-bold text-slate-500">Token Number:</span>
              <span className="bg-purple-700 text-white font-black px-3 py-1 rounded-xl text-xs">
                {appointmentData.message}
              </span>
            </div>

            <div className="flex justify-between text-xs">
              <span className="font-bold text-slate-500">Patient Name:</span>
              <span className="font-black text-slate-900">{appointmentData.patient_name}</span>
            </div>

            <div className="flex justify-between text-xs">
              <span className="font-bold text-slate-500">Phone Number:</span>
              <span className="font-black text-slate-900">{appointmentData.phone}</span>
            </div>

            <div className="flex justify-between text-xs">
              <span className="font-bold text-slate-500">Doctor:</span>
              <span className="font-black text-purple-900">{appointmentData.doctor_name || 'N/A'}</span>
            </div>

            <div className="flex justify-between text-xs">
              <span className="font-bold text-slate-500">Date:</span>
              <span className="font-bold text-slate-700">{appointmentData.appointment_date}</span>
            </div>

            <div className="flex justify-between items-center pt-3 border-t border-purple-100">
              <span className="text-xs font-bold text-slate-500">Current Status:</span>
              <span className={`px-3 py-1 rounded-full font-black text-xs uppercase tracking-wide ${
                appointmentData.status === 'approved' ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' :
                appointmentData.status === 'cancelled' ? 'bg-rose-100 text-rose-800 border border-rose-300' :
                'bg-amber-100 text-amber-800 border border-amber-300'
              }`}>
                {appointmentData.status === 'approved' ? '✅ Approved by Hospital' :
                 appointmentData.status === 'cancelled' ? '❌ Cancelled' : '⏳ Pending Review'}
              </span>
            </div>

            {appointmentData.status === 'approved' && (
              <div className="bg-emerald-50 border border-emerald-200 p-3 rounded-xl text-center text-xs font-bold text-emerald-800 mt-2">
                🎉 Mubarak ho! Aapki appointment approve ho chuki hai. Bara-e-karam waqt par hospital tashreef layein.
              </div>
            )}

            {appointmentData.status === 'cancelled' && (
              <div className="bg-rose-50 border border-rose-200 p-3 rounded-xl text-center text-xs font-bold text-rose-800 mt-2">
                ❌ Maazrat! Aapki appointment hospital ki taraf se cancel kar di gayi hai.
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}