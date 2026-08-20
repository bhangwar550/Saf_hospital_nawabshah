import React, { useState, useEffect } from 'react';

export default function Room_Details() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fallback Sample Rooms (Agar API/Database ka issue ho toh yeh show honge)
  const fallbackRooms = [
    {
      id: 1,
      room_number: 'VIP-101',
      room_type: 'VIP Private Suite',
      price_per_night: 5000,
      status: 'Available',
      description: 'Luxurious private room with AC, attached bath, sofa set, and 24/7 attendant bed.',
      amenities: ['AC', 'Attached Bath', 'TV', 'WiFi', 'Sofa Set']
    },
    {
      id: 2,
      room_number: 'PVT-202',
      room_type: 'Private Room',
      price_per_night: 3000,
      status: 'Available',
      description: 'Comfortable private room designed for individual patient recovery and privacy.',
      amenities: ['AC', 'Attached Bath', 'TV', 'Intercom']
    },
    {
      id: 3,
      room_number: 'SEM-303',
      room_type: 'Semi-Private Room',
      price_per_night: 1800,
      status: 'Available',
      description: 'Cost-effective shared room option with partition curtains and essential medical care support.',
      amenities: ['AC / Cooler', 'Shared Bath', 'Patient Bed']
    },
    {
      id: 4,
      room_number: 'GEN-404',
      room_type: 'General Ward',
      price_per_night: 800,
      status: 'Available',
      description: 'Spacious general ward equipped with continuous nursing monitoring.',
      amenities: ['Central Nursing', 'Attached Washroom', 'Oxygen Supply']
    }
  ];

  // Laravel API se rooms ka data fetch karna
  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/rooms')
      .then((res) => res.json())
      .then((data) => {
        const roomList = Array.isArray(data) ? data : (data.data || []);
        
        if (roomList.length > 0) {
          setRooms(roomList);
        } else {
          setRooms(fallbackRooms);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.warn('API connection failed for rooms, loading fallback data:', err);
        setRooms(fallbackRooms);
        setLoading(false);
      });
  }, []);

  return (
    <section id="rooms" className="relative bg-gradient-to-b from-white via-[#F3E8FF]/40 to-white py-32 border-b border-purple-200/80 overflow-hidden">
      
      {/* Inline Keyframes for Pulse & Floating Animations */}
      <style>{`
        @keyframes pulseGlow {
          0%, 100% { opacity: 0.6; transform: scale(1) rotate(-22deg); }
          50% { opacity: 1; transform: scale(1.02) rotate(-22deg); }
        }
        .animate-pulse-glow {
          animation: pulseGlow 2.5s ease-in-out infinite;
        }
      `}</style>

      {/* 🌟 Slanted Accent Borders (Both White and Orange) */}
      <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
        
        {/* White Slanted Accent Border */}
        <div
          className="hidden sm:block absolute right-[-60px] top-[-140px] w-[350px] md:w-[550px] h-[600px] md:h-[880px] bg-gradient-to-br from-white/10 via-white/5 to-transparent rotate-[-22deg] pointer-events-none rounded-3xl border-l-[3px] border-white/60 shadow-[0_0_30px_rgba(255,255,255,0.3)] animate-pulse-glow"
        ></div>

        {/* Orange Slanted Accent Border */}
        <div
          className="hidden sm:block absolute right-[-110px] top-[-100px] w-[300px] md:w-[500px] h-[550px] md:h-[850px] bg-gradient-to-br from-orange-500/15 via-orange-600/5 to-transparent rotate-[-22deg] pointer-events-none rounded-3xl border-l-[3px] border-orange-500/60 shadow-[0_0_30px_rgba(249,115,22,0.3)] animate-pulse-glow"
          style={{ animationDelay: '0.4s' }}
        ></div>

      </div>

      {/* Background Glow Accents */}
      <div className="absolute top-1/3 right-10 w-[450px] h-[450px] bg-purple-500/15 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-10 left-10 w-[450px] h-[450px] bg-pink-500/15 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 bg-white border border-purple-200 px-4 py-2 rounded-full text-xs font-bold text-purple-700 shadow-md shadow-purple-950/10">
            <span className="w-2 h-2 rounded-full bg-purple-600 animate-pulse"></span>
            Hospital Accommodation
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight">
            Rooms & One-Night Rent <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-700 via-indigo-600 to-pink-600">
              Safe Hospital Nawabshah
            </span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg font-medium">
            Explore our range of clean, comfortable, and well-equipped rooms designed for rapid recovery and patient comfort.
          </p>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="text-center text-purple-600 font-bold py-12">Loading rooms information...</div>
        ) : (
          /* Rooms Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {rooms.map((room) => (
              <div 
                key={room.id || room.room_number}
                className="group relative bg-white/95 border border-purple-200/90 rounded-3xl p-6 shadow-[0_20px_50px_rgba(147,51,235,0.12)] backdrop-blur-xl hover:border-purple-400 hover:shadow-[0_30px_70px_-15px_rgba(147,51,235,0.3)] transition-all duration-500 hover:-translate-y-2 flex flex-col justify-between"
              >
                
                {/* Diagonal Accent */}
                <div className="absolute top-0 right-0 w-28 h-28 bg-gradient-to-bl from-purple-200/60 to-transparent rounded-tr-3xl pointer-events-none"></div>

                <div>
                  {/* Top Tag & Price */}
                  <div className="flex justify-between items-start mb-5">
                    <span className="text-[10px] font-extrabold uppercase tracking-widest bg-purple-100 text-purple-700 px-3 py-1 rounded-full border border-purple-200/50">
                      {room.room_number || 'Room'}
                    </span>
                    <span className="text-xs font-bold bg-emerald-100 text-emerald-700 px-2.5 py-1 rounded-full border border-emerald-200 shadow-xs">
                      Rs. {room.price_per_night || room.price} / night
                    </span>
                  </div>

                  {/* Room Details */}
                  <div className="flex flex-col text-left my-3 space-y-2">
                    <h3 className="text-lg font-black text-slate-900 group-hover:text-purple-700 transition-colors">
                      {room.room_type || room.name}
                    </h3>
                    <p className="text-xs text-slate-600 font-medium leading-relaxed">
                      {room.description || 'Equipped with modern medical amenities and comfortable bedding.'}
                    </p>
                  </div>
                </div>

                {/* Booking & Status Action */}
                <div className="pt-4 border-t border-purple-100/90 mt-4 space-y-3">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                    <span>Status:</span>
                    <span className="text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-100">
                      {room.status || 'Available'}
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      const event = new CustomEvent('openRoomBookingModal', { detail: { roomId: room.id } });
                      window.dispatchEvent(event);
                    }}
                    className="w-full bg-gradient-to-r from-purple-600 via-indigo-600 to-pink-500 hover:opacity-90 text-white font-black text-xs py-2.5 rounded-xl border border-white/30 transition-all duration-300 shadow-md shadow-purple-600/20 active:scale-95 cursor-pointer"
                  >
                    Book Room 🛏️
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