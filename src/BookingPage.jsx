import { useNavigate } from 'react-router-dom'; 
import React, { useMemo, useState, useEffect } from 'react';
import { MapPin, Wifi, Coffee, Wind, Tv, Clock, Star, Users } from 'lucide-react';
import roomService from './services/roomService';
import { useAuth } from './context/AuthContext';

const ROOM_PRICES = {
  "Deluxe Room": 250,
  "Super Deluxe": 320,
  "Standard Room": 180,
};

const EXTRA_ADULT_PRICE = 40;
const EXTRA_CHILD_PRICE = 20;
const SERVICE_FEE = 45;

const BookingPage = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const [roomType, setRoomType] = useState("Deluxe Room");
  const [checkIn, setCheckIn] = useState("2026-01-05");
  const [checkOut, setCheckOut] = useState("2026-01-10");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(1);
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch rooms from backend
  useEffect(() => {
    const fetchRooms = async () => {
      try {
        setLoading(true);
        const data = await roomService.getRooms();
        setRooms(data.rooms || data || []);
      } catch (error) {
        console.error('Failed to fetch rooms:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchRooms();
  }, []);

  const nights = useMemo(() => {
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diff = end - start;
    return diff > 0 ? diff / (1000 * 60 * 60 * 24) : 0;
  }, [checkIn, checkOut]);

  const roomPrice = useMemo(() => {
    const basePrice = ROOM_PRICES[roomType] || 0;

    const extraAdults = Math.max(adults - 2, 0);
    const extraAdultCost = extraAdults * EXTRA_ADULT_PRICE;

    const childCost = children * EXTRA_CHILD_PRICE;

    const perNight =
      basePrice + extraAdultCost + childCost;

    return perNight * nights;
  }, [roomType, adults, children, nights]);

  const totalPrice = roomPrice + SERVICE_FEE;

  const handleBookNow = () => {
    const bookingData = {
      roomType,
      checkIn,
      checkOut,
      adults,
      children,
      nights,
      roomPrice,
      serviceFee: SERVICE_FEE,
      totalPrice,
    };
    sessionStorage.setItem('bookingData', JSON.stringify(bookingData));
    navigate('/confirm');
  };

  return (
    <div className="bg-[#FDECE8] min-h-screen font-sans text-[#4A3427]">
      
      {/* i changed this).
      */}
      <section className="px-6 md:px-16 pt-24 relative flex flex-col mb-32 md:mb-40">
        <div className="rounded-[40px] overflow-hidden h-[350px] md:h-[500px] relative shadow-2xl border-4 border-white shrink-0">
          <img 
            src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=2080&auto=format&fit=crop" 
            alt="Resort" 
            className="w-full h-full object-cover"
          />
          <button className="absolute top-8 right-8 bg-white/90 backdrop-blur-md px-6 py-3 rounded-xl font-bold text-sm shadow-lg">
            Check Rooms Availability
          </button>
        </div>

        <div className="relative z-50 -mt-12 md:-mt-16 self-center w-full max-w-7xl px-4">
          <div className="bg-white p-6 md:p-8 rounded-[2rem] shadow-2xl flex flex-col lg:flex-row items-center gap-6 lg:gap-0 border border-white">
            <div className="w-full lg:flex-1 px-4 lg:border-r border-gray-100">
              <p className="text-[10px] uppercase font-bold text-gray-500 mb-1">Room Type</p>
              <select
                value={roomType}
                onChange={(e) => setRoomType(e.target.value)}
                className="text-sm font-bold outline-none w-full bg-transparent cursor-pointer"
              >
                <option>Deluxe Room</option>
                <option>Super Deluxe</option>
                <option>Standard Room</option>
              </select>
            </div>
            <div className="w-full lg:flex-1 px-4 lg:border-r border-gray-100">
              <p className="text-[10px] uppercase font-bold text-gray-500 mb-1">Check In</p>
              <input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="text-sm font-bold outline-none w-full bg-transparent"
              />
            </div>
            <div className="w-full lg:flex-1 px-4 lg:border-r border-gray-100">
              <p className="text-[10px] uppercase font-bold text-gray-500 mb-1">Check Out</p>
              <input
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="text-sm font-bold outline-none w-full bg-transparent"
              />
            </div>
            <div className="w-full lg:flex-1 px-4 lg:border-r border-gray-100">
              <p className="text-[10px] uppercase font-bold text-gray-500 mb-1">Rooms</p>
              <div className="flex items-center gap-2">
                <Users size={16} className="text-[#E0C097]" />
                <div className="flex flex-col gap-1 text-sm font-bold">
                  <div className="flex items-center gap-2">
                    <span>Adults</span>
                    <button onClick={() => setAdults(Math.max(1, adults - 1))}>-</button>
                    <span>{adults}</span>
                    <button onClick={() => setAdults(adults + 1)}>+</button>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>Children</span>
                    <button onClick={() => setChildren(Math.max(0, children - 1))}>-</button>
                    <span>{children}</span>
                    <button onClick={() => setChildren(children + 1)}>+</button>
                  </div>
                </div>
              </div>
            </div>
            <button 
              onClick={handleBookNow}
              className="w-full lg:w-auto bg-[#4A3427] text-white px-12 py-5 rounded-2xl lg:ml-6 font-bold uppercase tracking-widest text-xs shadow-xl hover:bg-black  hover:cursor-pointer transition-all"
            >
              Book Now
            </button>
          </div>
        </div>
      </section>

      <main className="px-6 md:px-16 grid grid-cols-1 lg:grid-cols-12 gap-16 pb-20">
        <div className="lg:col-span-8">
          
          <div className="grid grid-cols-12 gap-4 mb-12 h-[300px] md:h-[450px]">
            <div className="col-span-8 rounded-[2rem] overflow-hidden shadow-md">
              <img src="https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800" className="w-full h-full object-cover" alt="Interior" />
            </div>
            <div className="col-span-4 flex flex-col gap-4">
              <div className="h-1/2 rounded-[2rem] overflow-hidden shadow-md">
                <img src="https://images.unsplash.com/photo-1590490360182-c33d57733427?w=400" className="w-full h-full object-cover" alt="View" />
              </div>
              <div className="h-1/2 rounded-[2rem] overflow-hidden shadow-md">
                <img src="https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=400" className="w-full h-full object-cover" alt="Bathroom" />
              </div>
            </div>
          </div>

          <h2 className="text-5xl md:text-7xl font-serif font-bold mb-4 tracking-tight">Deluxe Room</h2>
          <div className="flex items-center gap-1 text-[#E0C097] mb-12">
            {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
            <span className="text-gray-400 text-sm font-bold ml-4 tracking-wide">4.8 (120 Reviews)</span>
          </div>

          <div className="mb-16">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-[#4A3427]/40 mb-6 font-bold">Overview</h3>
            <p className="text-gray-500 leading-relaxed text-xl max-w-4xl font-medium">
              Experience the perfect blend of luxury and comfort in our Deluxe Room. 
              Designed with modern aesthetics and premium finishes, this room offers 
              a serene sanctuary with stunning views of the Indian Ocean.
            </p>
          </div>

          <div className="mb-16">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-[#4A3427]/40 mb-8 font-bold">Amenities</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              <Amenity icon={<Wifi size={22}/>} label="Free Wifi" />
              <Amenity icon={<Wind size={22}/>} label="AC" />
              <Amenity icon={<Coffee size={22}/>} label="Breakfast" />
              <Amenity icon={<Tv size={22}/>} label="Smart TV" />
              <Amenity icon={<Clock size={22}/>} label="24/7 Service" />
              <Amenity icon={<MapPin size={22}/>} label="Ocean View" />
            </div>
          </div>

          <div className="mb-20">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-[#4A3427]/40 mb-8 font-bold">Other Rooms</h3>
            <div className="space-y-6">
              <RoomItem img="https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=500" title="Double Room" price="$180" />
              <RoomItem img="https://images.unsplash.com/photo-1590490360182-c33d57733427?w=500" title="Suite Room" price="$350" />
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 lg:sticky lg:top-10 h-fit mb-20">
          <div className="bg-white rounded-[3rem] p-12 shadow-2xl border border-white/60">
            <h3 className="text-2xl font-bold mb-10 tracking-tight">Booking Details</h3>
            <div className="space-y-8 mb-12">
              <div className="flex justify-between text-gray-400 font-bold text-sm uppercase">
                <span>Room Price</span>
                <span className="text-[#4A3427] text-lg font-black">
                  ${roomPrice}
                </span>
              </div>
              <div className="flex justify-between text-gray-400 font-bold text-sm uppercase">
                <span>Service Fee</span>
                <span className="text-[#4A3427] text-lg font-black">
                  ${SERVICE_FEE}
                </span>
              </div>
              <div className="pt-8 border-t border-gray-100 flex justify-between items-center">
                <span className="text-xl font-bold">Total</span>
                <span className="text-4xl font-serif font-bold text-[#4A3427]">${totalPrice}</span>
              </div>
            </div>
            <button 
              onClick={handleBookNow}
              className="w-full bg-[#4A3427] text-white py-6 rounded-2xl font-bold text-xl hover:bg-black transition-all"
            >
              Confirm Booking
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

const Amenity = ({ icon, label }) => (
  <div className="flex items-center gap-5 bg-white p-6 rounded-3xl border border-white shadow-sm hover:shadow-xl transition-all cursor-default group">
    <span className="text-[#E0C097] group-hover:scale-110 transition-transform">{icon}</span>
    <span className="text-sm font-bold text-[#4A3427]">{label}</span>
  </div>
);

const RoomItem = ({ img, title, price }) => (
  <div className="flex items-center bg-white/40 p-6 rounded-[2.5rem] gap-10 border border-white hover:bg-white transition-all group shadow-sm hover:shadow-xl">
    <img src={img} className="w-48 h-32 rounded-[2rem] object-cover" alt={title} />
    <div className="flex-1">
      <h4 className="font-bold text-2xl mb-2">{title}</h4>
      <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">Luxury Stay</p>
    </div>
    <div className="text-right px-8">
      <p className="text-3xl font-serif font-bold text-[#4A3427]">{price}</p>
      <button className="text-xs font-black uppercase text-[#E0C097] border-b-2 border-[#E0C097] tracking-[0.2em] mt-3">Details</button>
    </div>
  </div>
);

export default BookingPage;