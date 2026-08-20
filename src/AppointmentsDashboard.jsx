import React, { useState, useEffect } from "react";

export default function AppointmentsDashboard() {
  // ==============================
  // Admin Login States
  // ==============================
  const [isAdminUnlocked, setIsAdminUnlocked] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(true);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  // ==============================
  // Dashboard States
  // ==============================
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);

  // Laravel API
  const API_URL = "http://127.0.0.1:8000/api/appointments";

  // ==============================
  // Admin Login
  // ==============================
  const handleAdminLogin = (e) => {
    e.preventDefault();

    if (
      email === "admin@gmail.com" &&
      password === "admin123"
    ) {
      setIsAdminUnlocked(true);
      setShowLoginModal(false);
      setLoginError("");

      setEmail("");
      setPassword("");

      fetchAppointments();
    } else {
      setLoginError(
        "Ghalat Email ya Password! Dubara koshish karein."
      );
    }
  };

  // ==============================
  // Logout
  // ==============================
  const handleLogout = () => {
    setIsAdminUnlocked(false);
    setShowLoginModal(true);

    setEmail("");
    setPassword("");
    setLoginError("");

    setAppointments([]);
    setErrorMessage(null);
  };

  // ==============================
  // Fetch Appointments
  // ==============================
  useEffect(() => {
    if (isAdminUnlocked) {
      fetchAppointments();
    }
  }, [isAdminUnlocked]);

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      setErrorMessage(null);

      const response = await fetch(API_URL, {
        method: "GET",
        headers: {
          Accept: "application/json",
        },
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setAppointments(result.data || []);
      } else {
        setErrorMessage(
          result.message || "Failed to load appointments."
        );
      }
    } catch (error) {
      console.error(
        "Error fetching appointments:",
        error
      );

      setErrorMessage(
        "Backend server offline or connection error."
      );
    } finally {
      setLoading(false);
    }
  };

  // ==============================
  // Delete Appointment
  // ==============================
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Kya aap waqayi is appointment ko delete karna chahte hain?"
    );

    if (!confirmed) {
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}/${id}`,
        {
          method: "DELETE",
          headers: {
            Accept: "application/json",
          },
        }
      );

      const result = await response.json();

      if (response.ok && result.success) {
        setAppointments((prevAppointments) =>
          prevAppointments.filter(
            (appointment) => appointment.id !== id
          )
        );

        alert("Appointment deleted successfully!");
      } else {
        alert(
          result.message ||
            "Failed to delete appointment."
        );
      }
    } catch (error) {
      console.error(
        "Error deleting appointment:",
        error
      );

      alert("Server error while deleting.");
    }
  };

  // ==============================
  // Update Appointment Status
  // ==============================
  const handleStatusChange = async (
    id,
    newStatus
  ) => {
    try {
      const response = await fetch(
        `${API_URL}/${id}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            status: newStatus,
          }),
        }
      );

      const result = await response.json();

      if (response.ok && result.success) {
        setAppointments((prevAppointments) =>
          prevAppointments.map((appointment) =>
            appointment.id === id
              ? {
                  ...appointment,
                  status: newStatus,
                }
              : appointment
          )
        );
      } else {
        alert(
          result.message ||
            "Failed to update status."
        );
      }
    } catch (error) {
      console.error(
        "Error updating status:",
        error
      );

      alert(
        "Server error while updating status."
      );
    }
  };

  // =====================================================
  // LOGIN SCREEN
  // =====================================================
  if (!isAdminUnlocked) {
    return (
      <div className="max-w-md mx-auto mt-24 px-6 py-8 bg-[#F3E8FF] border border-purple-300 rounded-3xl shadow-2xl">
        {/* Lock Icon */}
        <div className="text-center mb-6">
          <div className="text-5xl mb-3">
            🔒
          </div>

          <h2 className="text-xl font-black text-slate-900">
            Safe Hospital Admin
          </h2>

          <p className="text-slate-600 text-xs mt-2">
            Yeh section sirf Hospital Admin ke
            liye hai.
          </p>
        </div>

        {/* Login Form */}
        <form
          onSubmit={handleAdminLogin}
          className="space-y-4"
        >
          {/* Error Message */}
          {loginError && (
            <div className="bg-rose-100 border border-rose-300 text-rose-800 p-3 rounded-xl text-xs text-center font-bold">
              {loginError}
            </div>
          )}

          {/* Email */}
          <div>
            <label className="block text-slate-700 text-xs font-bold mb-1">
              Admin Email
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setLoginError("");
              }}
              placeholder="Enter Admin Email"
              required
              className="w-full bg-white border border-purple-200 rounded-xl px-4 py-3 text-slate-900 text-sm focus:outline-none focus:border-purple-600 font-semibold shadow-sm"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-slate-700 text-xs font-bold mb-1">
              Password
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setLoginError("");
              }}
              placeholder="Enter Password"
              required
              className="w-full bg-white border border-purple-200 rounded-xl px-4 py-3 text-slate-900 text-sm focus:outline-none focus:border-purple-600 font-semibold shadow-sm"
            />
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 text-white font-bold py-3 rounded-xl text-sm transition-all cursor-pointer shadow-lg"
          >
            Login as Admin 🔑
          </button>

      
          
        </form>
      </div>
    );
  }

  // =====================================================
  // ADMIN DASHBOARD
  // =====================================================
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">

      {/* ==============================
          Dashboard Header
      ============================== */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">

        <div>
          <h2 className="text-2xl font-black text-slate-900">
            Safe Hospital - Admin Dashboard
          </h2>

          <p className="text-slate-600 text-xs mt-1">
            Manage patient appointments and
            status updates smoothly.
          </p>
        </div>

        <div className="flex items-center gap-3">

          {/* Refresh */}
          <button
            onClick={fetchAppointments}
            className="bg-purple-600 hover:bg-purple-500 text-white font-bold px-4 py-2 rounded-xl text-xs transition-colors cursor-pointer shadow-md"
          >
            Refresh List 🔄
          </button>

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="bg-rose-100 hover:bg-rose-200 text-rose-800 border border-rose-300 font-bold px-4 py-2 rounded-xl text-xs transition-colors cursor-pointer"
          >
            Logout 🚪
          </button>
        </div>
      </div>

      {/* ==============================
          Error Message
      ============================== */}
      {errorMessage && (
        <div className="bg-rose-100 border border-rose-300 text-rose-800 p-4 rounded-2xl text-xs mb-4 text-center font-bold">
          {errorMessage}
        </div>
      )}

      {/* ==============================
          Loading
      ============================== */}
      {loading ? (
        <div className="text-center py-12 text-slate-600 font-bold">
          Loading appointments data...
        </div>
      ) : (
        <div className="overflow-x-auto bg-[#F3E8FF] border border-purple-300 rounded-3xl shadow-xl">

          <table className="w-full text-left text-xs text-slate-700">

            {/* Table Header */}
            <thead className="bg-purple-200 text-purple-900 uppercase border-b border-purple-300">
              <tr>
                <th className="p-4">
                  Token
                </th>

                <th className="p-4">
                  Patient Name
                </th>

                <th className="p-4">
                  Phone
                </th>

                <th className="p-4">
                  Doctor Name
                </th>

                <th className="p-4">
                  Date & Time
                </th>

                <th className="p-4">
                  Fees
                </th>

                <th className="p-4">
                  Status
                </th>

                <th className="p-4 text-center">
                  Actions
                </th>
              </tr>
            </thead>

            {/* Table Body */}
            <tbody className="divide-y divide-purple-200">

              {appointments.length > 0 ? (

                appointments.map((app) => (
                  <tr
                    key={app.id}
                    className="hover:bg-purple-100/50 transition-colors"
                  >

                    {/* Token */}
                    <td className="p-4 font-black text-purple-800">
                      {app.message || "N/A"}
                    </td>

                    {/* Patient Name */}
                    <td className="p-4 font-bold text-slate-900">
                      {app.patient_name || "N/A"}
                    </td>

                    {/* Phone */}
                    <td className="p-4">
                      {app.phone || "N/A"}
                    </td>

                    {/* Doctor */}
                    <td className="p-4 text-purple-900 font-semibold">
                      {app.doctor_name || "N/A"}
                    </td>

                    {/* Date & Time */}
                    <td className="p-4">
                      {app.appointment_date ||
                        "N/A"}

                      <br />

                      <span className="text-[10px] text-slate-500">
                        {app.appointment_time ||
                          "N/A"}
                      </span>
                    </td>

                    {/* Fees */}
                    <td className="p-4 text-emerald-700 font-black">
                      Rs. {app.fees || "0"}
                    </td>

                    {/* Status */}
                    <td className="p-4">
                      <select
                        value={
                          app.status || "pending"
                        }
                        onChange={(e) =>
                          handleStatusChange(
                            app.id,
                            e.target.value
                          )
                        }
                        className={`border rounded-xl px-3 py-1.5 text-xs focus:outline-none font-bold ${
                          app.status ===
                          "approved"
                            ? "bg-emerald-100 text-emerald-800 border-emerald-300"
                            : app.status ===
                              "cancelled"
                            ? "bg-rose-100 text-rose-800 border-rose-300"
                            : app.status ===
                              "completed"
                            ? "bg-blue-100 text-blue-800 border-blue-300"
                            : "bg-amber-100 text-amber-800 border-amber-300"
                        }`}
                      >
                        <option value="pending">
                          Pending ⏳
                        </option>

                        <option value="approved">
                          Approved ✅
                        </option>

                        <option value="completed">
                          Completed 🏆
                        </option>

                        <option value="cancelled">
                          Cancelled ❌
                        </option>
                      </select>
                    </td>

                    {/* Delete */}
                    <td className="p-4 text-center">
                      <button
                        onClick={() =>
                          handleDelete(app.id)
                        }
                        className="bg-rose-600 hover:bg-rose-500 text-white px-3 py-1.5 rounded-xl font-bold transition-colors cursor-pointer shadow-sm"
                      >
                        Delete 🗑️
                      </button>
                    </td>

                  </tr>
                ))

              ) : (

                <tr>
                  <td
                    colSpan="8"
                    className="p-8 text-center text-slate-500 font-bold"
                  >
                    No appointments found in
                    the database.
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