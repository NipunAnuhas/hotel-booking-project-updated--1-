import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Calendar, ChevronRight, User, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import bookingService from './services/bookingService';

const ProfilePage = () => {
  const navigate = useNavigate();
  const { user, logout, isAuthenticated } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        setLoading(true);
        const data = await bookingService.getBookings();
        setBookings(data.bookings || data || []);
      } catch (error) {
        console.error('Failed to fetch bookings:', error);
        // Show dummy data if API fails
        setBookings([
          {
            _id: '1',
            roomType: 'Deluxe Room',
            status: 'Confirmed',
            pricing: { totalPrice: 295 },
            checkInDate: '2026-01-05',
            checkOutDate: '2026-01-10',
          },
          {
            _id: '2',
            roomType: 'Double Room',
            status: 'Completed',
            pricing: { totalPrice: 180 },
            checkInDate: '2025-12-12',
            checkOutDate: '2025-12-15',
          },
        ]);
      } finally {
        setLoading(false);
      }
    };

    if (isAuthenticated) {
      fetchBookings();
    }
  }, [isAuthenticated]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Get user info with fallbacks
  const userName = user?.name || user?.firstName + ' ' + user?.lastName || 'Guest User';
  const userEmail = user?.email || 'user@example.com';
  const userPhone = user?.phone || '+94 77 123 4567';

  return (
    <div className="bg-[#FDECE8] min-h-screen font-sans text-[#4A3427] pb-20">
      <nav className="flex justify-between items-center px-6 md:px-16 py-8">
        <h1 className="text-3xl font-serif font-bold tracking-tighter uppercase cursor-pointer" onClick={() => navigate('/')}>
          FineBeach
        </h1>
        <div className="flex gap-8 text-sm font-bold items-center">
          <button onClick={() => navigate('/')} className="hover:opacity-70 transition">Book Now</button>
          <button 
            onClick={handleLogout}
            className="bg-[#4A3427] text-white px-8 py-2.5 rounded-xl flex items-center gap-2 hover:bg-black transition"
          >
            <LogOut size={16} /> Logout
          </button>
        </div>
      </nav>

      <main className="px-6 md:px-16 max-w-7xl mx-auto mt-10">
        
        <section className="bg-white rounded-[3rem] p-10 md:p-14 shadow-sm border border-white flex flex-col items-center mb-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#FDECE8] rounded-bl-full opacity-50"></div>
          
          <div className="relative mb-8">
            <div className="w-40 h-40 rounded-full overflow-hidden border-8 border-[#FDECE8] shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400" 
                alt="User" 
                className="w-full h-full object-cover" 
              />
            </div>
            <div className="absolute bottom-2 right-2 bg-[#4A3427] text-white p-2 rounded-full border-4 border-white">
              <User size={18} />
            </div>
          </div>
          
          <h2 className="text-4xl font-serif font-bold mb-8">{userName}</h2>
          
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 py-6 px-10 bg-[#FDECE8]/40 rounded-3xl w-full max-w-4xl border border-white">
            <InfoItem icon={<Mail size={18}/>} label="Email Address" value={userEmail} />
            <InfoItem icon={<Phone size={18}/>} label="Mobile Number" value={userPhone} />
          </div>
          
          <button className="mt-10 bg-[#4A3427] text-white px-10 py-3 rounded-2xl font-bold text-sm hover:bg-black transition shadow-lg">
            Edit Profile
          </button>
        </section>

        <section>
          <h3 className="text-3xl font-serif font-bold mb-10 tracking-tight">Your Bookings</h3>
          {loading ? (
            <div className="text-center py-10">
              <p className="text-gray-400">Loading bookings...</p>
            </div>
          ) : bookings.length === 0 ? (
            <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-white text-center">
              <p className="text-gray-400 mb-4">No bookings yet</p>
              <button 
                onClick={() => navigate('/')}
                className="bg-[#4A3427] text-white px-8 py-3 rounded-xl font-bold hover:bg-black transition"
              >
                Book Your First Stay
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {bookings.map((booking) => (
                <BookingItem 
                  key={booking._id || booking.id}
                  img="https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=400"
                  title={booking.roomType || 'Room'}
                  status={booking.status || 'Confirmed'}
                  price={`$${booking.pricing?.totalPrice || booking.totalPrice || 0}`}
                  date={`${new Date(booking.checkInDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${new Date(booking.checkOutDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`}
                />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

const InfoItem = ({ icon, label, value }) => (
  <div className="text-center">
    <div className="flex items-center justify-center gap-2 text-[#E0C097] mb-1">
      {icon}
      <p className="text-[10px] uppercase font-black text-gray-400 tracking-widest">{label}</p>
    </div>
    <p className="font-bold text-sm">{value}</p>
  </div>
);

const BookingItem = ({ img, title, status, price, date }) => (
  <div className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-white flex flex-col md:flex-row items-center gap-8 hover:shadow-xl transition-all group">
    <div className="w-full md:w-56 h-36 rounded-[2rem] overflow-hidden shrink-0 shadow-md">
      <img src={img} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={title} />
    </div>
    <div className="flex-1 text-center md:text-left">
      <div className="flex items-center justify-center md:justify-start gap-3 mb-3">
        <span className={`px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
          status === 'Confirmed' ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'
        }`}>
          {status}
        </span>
      </div>
      <h4 className="font-bold text-2xl mb-2 group-hover:text-[#E0C097] transition">{title}</h4>
      <p className="text-gray-400 text-sm font-bold flex items-center justify-center md:justify-start gap-2">
        <Calendar size={14}/> {date}
      </p>
    </div>
    <div className="text-right px-10 border-t md:border-t-0 md:border-l border-gray-100 pt-6 md:pt-0 w-full md:w-auto">
      <p className="text-3xl font-serif font-bold text-[#4A3427]">{price}</p>
      <button className="text-[10px] font-black uppercase text-[#E0C097] border-b-2 border-[#E0C097] tracking-widest mt-2 hover:text-[#4A3427] hover:border-[#4A3427] transition">
        View Details
      </button>
    </div>
  </div>
);

export default ProfilePage;