import React, { useState, useEffect } from 'react';

export default function AppointmentsDashboard() {
  // Admin Login States
  const [isAdminUnlocked, setIsAdminUnlocked] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Dashboard States
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);

  // Handle Admin Login
  const handleAdminLogin = (e) => {
    e.preventDefault();
    // Yahan aap apna confidential admin email aur password set kar sakte hain
    if (email === 'kamranbhangwar@gmail.com' && password === 'admin123') {
      setIsAdminUnlocked(true);
      setShowLoginModal(false);
      setLoginError('');
      fetchAppointments();
    } else {
      setLoginError('Ghalat Email ya Password! Dubara koshish karein.');
    }
  };

  // Handle Logout
  const handleLogout = () => {
    setIsAdminUnlocked(false);
    setEmail('');
    setPassword('');
    setAppointments([]);
  };

  // 1. Saari appointments fetch karna (Read)
  const fetchAppointments = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://127.0.0.1:8000/api/appointments');
      const result = await response.json();
      
      if (result.success) {
        setAppointments(result.data);
      } else {
        setErrorMessage('Failed to load appointments.');
      }
    } catch (error) {
      console.error('Error fetching appointments:', error);
      setErrorMessage('Backend server offline or connection error.');
    } finally {
      setLoading(false);
    }
  };

  // 2. Appointment Delete karna (Delete)
  const handleDelete = async (id) => {
    if (!window.confirm('Kya aap waqayi is appointment ko delete karna chahte hain?')) return;

    try {
      const response = await fetch(`http://127.0.0.1:8000/api/appointments/${id}`, {
        method: 'DELETE',
        headers: { 'Accept': 'application/json' }
      });
      const result = await response.json();
      
      if (response.ok && result.success) {
        setAppointments(appointments.filter(app => app.id !== id));
        alert('Appointment deleted successfully!');
      } else {
        alert(result.message || 'Failed to delete appointment.');
      }
    } catch (error) {
      console.error('Error deleting appointment:', error);
      alert('Server error while deleting.');
    }
  };

  // 3. Appointment Status Update karna (Update)
  const handleStatusChange = async (id, newStatus) => {
    try {
      const response = await fetch(`http://127.0.0.1:8000/api/appointments/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({ status: newStatus })
      });
      const result = await response.json();
      
      if (response.ok && result.success) {
        setAppointments(appointments.map(app => app.id === id ? { ...app, status: newStatus } : app));
      } else {
        alert(result.message || 'Failed to update status.');
      }
    } catch (error) {
      console.error('Error updating status:', error);
      alert('Server error while updating status.');
    }
  };

  // Agar Admin ne login nahi kiya, toh pehle yeh button / lock screen dikhegi
  if (!isAdminUnlocked) {
    return (
      <div className="max-w-md mx-auto mt-24 px-6 py-8 bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl text-center">
        <div className="mb-6">
          <div className="text-4xl mb-2">🔒</div>
          <h2 className="text-xl font-black text-white">Safe Hospital - Restricted Area</h2>
          <p className="text-slate-400 text-xs mt-1">Yeh section sirf Hospital Admin ke liye hai. Aam users ko yahan aane ki zaroorat nahi.</p>
        </div>

        {!showLoginModal ? (
          <button 
            onClick={() => setShowLoginModal(true)}
            className="w-full bg-sky-600 hover:bg-sky-500 text-white font-bold py-3 rounded-xl text-xs transition-colors cursor-pointer"
          >
            Admin Login Karein 🔑
          </button>
        ) : (
          <form onSubmit={handleAdminLogin} className="space-y-4 text-left">
            {loginError && (
              <div className="bg-rose-950 border border-rose-500/30 text-rose-300 p-3 rounded-xl text-xs text-center font-bold">
                {loginError}
              </div>
            )}
            <div>
              <label className="block text-slate-400 text-xs font-bold mb-1">Admin Email</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@safehospital.com" 
                required
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white text-xs focus:outline-none focus:border-sky-500 font-bold"
              />
            </div>
            <div>
              <label className="block text-slate-400 text-xs font-bold mb-1">Password</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••" 
                required
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white text-xs focus:outline-none focus:border-sky-500 font-bold"
              />
            </div>
            <div className="flex gap-2 pt-2">
              <button 
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2.5 rounded-xl text-xs transition-colors cursor-pointer"
              >
                Login Check ✔️
              </button>
              <button 
                type="button"
                onClick={() => setShowLoginModal(false)}
                className="px-4 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold py-2.5 rounded-xl text-xs transition-colors cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    );
  }

  // Jab Admin successfully login ho jaye, tab poora CRUD Dashboard show hoga
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-black text-white">Safe Hospital - Admin CRUD Panel</h2>
          <p className="text-slate-400 text-xs mt-1">Manage all patient appointments, update status, or delete records.</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={fetchAppointments}
            className="bg-sky-600 hover:bg-sky-500 text-white font-bold px-4 py-2 rounded-xl text-xs transition-colors cursor-pointer"
          >
            Refresh List 🔄
          </button>
          <button 
            onClick={handleLogout}
            className="bg-rose-950 hover:bg-rose-900 text-rose-400 border border-rose-500/30 font-bold px-4 py-2 rounded-xl text-xs transition-colors cursor-pointer"
          >
            Logout 🚪
          </button>
        </div>
      </div>

      {errorMessage && (
        <div className="bg-rose-950 border border-rose-500/30 text-rose-300 p-4 rounded-2xl text-xs mb-4 text-center font-bold">
          {errorMessage}
        </div>
      )}

      {loading ? (
        <div className="text-center py-12 text-slate-400 font-bold">Loading appointments data...</div>
      ) : (
        <div className="overflow-x-auto bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950 text-slate-400 uppercase border-b border-slate-800">
              <tr>
                <th className="p-4">ID</th>
                <th className="p-4">Patient Name</th>
                <th className="p-4">Phone</th>
                <th className="p-4">Doctor Name</th>
                <th className="p-4">Date & Time</th>
                <th className="p-4">Fees</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {appointments.length > 0 ? (
                appointments.map((app) => (
                  <tr key={app.id} className="border-b border-slate-800/60 hover:bg-slate-800/40 transition-colors">
                    <td className="p-4 font-bold text-sky-400">#{app.id}</td>
                    <td className="p-4 font-bold text-white">{app.patient_name}</td>
                    <td className="p-4">{app.phone}</td>
                    <td className="p-4 text-teal-300 font-semibold">{app.doctor_name || 'N/A'}</td>
                    <td className="p-4">
                      {app.appointment_date} 
                      <br/>
                      <span className="text-[10px] text-slate-400">{app.appointment_time}</span>
                    </td>
                    <td className="p-4 text-emerald-400 font-black">Rs. {app.fees || '0'}</td>
                    <td className="p-4">
                      <select 
                        value={app.status || 'pending'}
                        onChange={(e) => handleStatusChange(app.id, e.target.value)}
                        className="bg-slate-950 border border-slate-700 rounded-xl px-3 py-1.5 text-white text-xs focus:outline-none focus:border-sky-500 font-bold"
                      >
                        <option value="pending">Pending</option>
                        <option value="approved">Approved</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>
                    <td className="p-4 text-center">
                      <button 
                        onClick={() => handleDelete(app.id)}
                        className="bg-rose-950/80 text-rose-400 border border-rose-500/30 px-3 py-1.5 rounded-xl font-bold hover:bg-rose-900 transition-colors cursor-pointer shadow-sm"
                      >
                        Delete 🗑️
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="p-8 text-center text-slate-500 font-bold">
                    No appointments found in the database.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}