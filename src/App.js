import React, { useState } from 'react';
import Navbar from './Navbar';
import Hero_Section from './Hero_Section';
import Services from './Services';
import Doctors from './Doctors';
import Room_Details from './Room_Details'; // <-- 1. Room_Details import kar liya
import About from './About';
import Contact from './Contact';
import Footer from './Footer';
import AppointmentsDashboard from './AppointmentsDashboard';
import UserDashboard from './UserDashboard';

export default function App() {
  const [activeTab, setActiveTab] = useState('all'); // 'all', 'services', 'doctors', 'rooms', 'about', 'contact', 'admin', 'track'

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans selection:bg-sky-500 selection:text-slate-950">
      
      {/* Navbar Component */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Conditional Rendering based on active tab */}
      <main>
        {activeTab === 'all' && (
          <>
            <Hero_Section />
            <Services />
            <Doctors />
            <Room_Details />
            <About />
            <Contact />
          </>
        )}

        {activeTab === 'services' && (
          <Services />
        )}

        {activeTab === 'doctors' && (
          <Doctors />
        )}

        {/* Rooms Tab Render */}
        {activeTab === 'rooms' && (
          <Room_Details />
        )}

        {activeTab === 'about' && (
          <About />
        )}

        {activeTab === 'contact' && (
          <Contact />
        )}

        {/* Track Appointment Page Render */}
        {activeTab === 'track' && (
          <UserDashboard />
        )}

        {/* Admin Dashboard / CRUD Panel */}
        {activeTab === 'admin' && (
          <AppointmentsDashboard />
        )}
      </main>

      {/* Footer with Secret Admin Trigger */}
      <Footer setActiveTab={setActiveTab} />

    </div>
  );
}