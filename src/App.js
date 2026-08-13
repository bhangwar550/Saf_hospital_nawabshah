import React, { useState } from 'react';
import Navbar from './Navbar';
import Hero_Section from './Hero_Section';
import Services from './Services';
import Doctors from './Doctors';
import About from './About';
import Contact from './Contact';
import Footer from './Footer';
import AppointmentsDashboard from './AppointmentsDashboard';

export default function App() {
  const [activeTab, setActiveTab] = useState('all'); // 'all', 'services', 'doctors', 'about', 'contact', 'admin'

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

        {activeTab === 'about' && (
          <About />
        )}

        {activeTab === 'contact' && (
          <Contact />
        )}

        {/* Admin Dashboard / CRUD Panel (Sirf tab khulega jab footer par double click karke password diya jaye) */}
        {activeTab === 'admin' && (
          <AppointmentsDashboard />
        )}
      </main>

      {/* Footer with Secret Admin Trigger */}
      <Footer setActiveTab={setActiveTab} />

    </div>
  );
}