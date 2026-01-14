import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; 
import { ChevronLeft, CreditCard, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import bookingService from './services/bookingService';
import { useAuth } from './context/AuthContext';

const ConfirmBooking = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  
  // states
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvc, setCvc] = useState('');
  
  const [bookingData, setBookingData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    // booking data from sessionStorage
    const storedData = sessionStorage.getItem('bookingData');
    if (storedData) {
      setBookingData(JSON.parse(storedData));
    } else {
      //  no booking data, redirect back
      navigate('/');
    }
    
    // user data if authenticated
    if (user) {
      setEmail(user.email || '');
      setFirstName(user.firstName || user.name?.split(' ')[0] || '');
      setLastName(user.lastName || user.name?.split(' ')[1] || '');
      setPhone(user.phone || '');
    }
  }, [navigate, user]);

  const handleCompleteBooking = async () => {
    setError('');
    
    // Validation
    if (!firstName || !lastName || !email || !phone) {
      setError('Please fill in all required fields');
      return;
    }
    
    if (!cardName || !cardNumber || !expiryDate || !cvc) {
      setError('Please fill in payment information');
      return;
    }

    try {
      setLoading(true);
      
      // Prepare booking data for API
      const newBooking = {
        // User info
        userId: user?._id,
        guestInfo: {
          firstName,
          lastName,
          email,
          phone,
        },
        // Booking details
        roomType: bookingData.roomType,
        checkInDate: bookingData.checkIn,
        checkOutDate: bookingData.checkOut,
        guests: {
          adults: bookingData.adults,
          children: bookingData.children,
        },
        // Pricing
        pricing: {
          roomPrice: bookingData.roomPrice,
          serviceFee: bookingData.serviceFee,
          totalPrice: bookingData.totalPrice,
        },
        nights: bookingData.nights,
        specialRequests,
        // Payment info (in real app, this would be tokenized)
        paymentInfo: {
          cardholderName: cardName,
          last4Digits: cardNumber.slice(-4),
        },
      };

      // Create booking via API
      const response = await bookingService.createBooking(newBooking);
      
      // clear booking data from sessionStorage
      sessionStorage.removeItem('bookingData');
      
      // store the booking ID for profile page
      sessionStorage.setItem('latestBookingId', response._id || response.id);
      
      // go to profile page
      navigate('/profile');
    } catch (err) {
      setError(err.message || 'Failed to create booking. Please try again.');
      console.error('Booking error:', err);
    } finally {
      setLoading(false);
    }
  };

  if (!bookingData) {
    return null;
  }

  return (
    // nav bar 
    <div className="bg-[#FDECE8] min-h-screen font-sans text-[#4A3427] pb-20 pt-24">
      
      <main className="px-6 md:px-16 grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-7xl mx-auto">
        
        <div className="lg:col-span-8 space-y-6">
          
          {/* new hedder*/}
          <div className="flex items-center gap-6 mb-2">
            <Link 
              to="/" 
              className="inline-flex items-center justify-center w-10 h-10 bg-white rounded-full shadow-md hover:bg-gray-100 hover:scale-105 transition-all text-[#4A3427] shrink-0"
              title="Back to Rooms"
            >
              <ChevronLeft size={20} />
            </Link>
            <h2 className="text-3xl md:text-4xl font-serif font-bold">Confirm Booking</h2>
          </div>

          <section className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-white">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2 uppercase tracking-widest text-gray-400 text-xs">Your Details</h3>
            {error && (
              <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm">
                {error}
              </div>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InputField 
                label="First Name" 
                placeholder="John" 
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
              />
              <InputField 
                label="Last Name" 
                placeholder="Doe" 
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
              />
              <InputField 
                label="Email Address" 
                placeholder="john@example.com" 
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <InputField 
                label="Phone Number" 
                placeholder="+94 77 123 4567"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
            <div className="mt-6">
              <label className="block text-[10px] uppercase font-bold text-gray-500 mb-2">Special Requests (Optional)</label>
              <textarea 
                className="w-full bg-[#FDECE8]/30 border border-orange-100 rounded-xl p-4 outline-none focus:border-[#4A3427] transition h-32" 
                placeholder="Tell us anything..."
                value={specialRequests}
                onChange={(e) => setSpecialRequests(e.target.value)}
              ></textarea>
            </div>
          </section>

          <section className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-white">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2 uppercase tracking-widest text-gray-400 text-xs">
              <CreditCard size={14} /> Payment Information
            </h3>
            <div className="space-y-6">
              <InputField 
                label="Cardholder Name" 
                placeholder="John Doe"
                value={cardName}
                onChange={(e) => setCardName(e.target.value)}
              />
              <InputField 
                label="Card Number" 
                placeholder="0000 0000 0000 0000"
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value)}
              />
              <div className="grid grid-cols-2 gap-6">
                <InputField 
                  label="Expiry Date" 
                  placeholder="MM/YY"
                  value={expiryDate}
                  onChange={(e) => setExpiryDate(e.target.value)}
                />
                <InputField 
                  label="CVC" 
                  placeholder="123"
                  value={cvc}
                  onChange={(e) => setCvc(e.target.value)}
                />
              </div>
            </div>
          </section>

          <button 
            onClick={handleCompleteBooking} 
            disabled={loading}
            className="w-full bg-[#4A3427] text-white py-6 rounded-2xl font-bold text-xl hover:cursor-pointer hover:bg-black transition-all shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Processing...' : 'Complete Booking'}
          </button>
        </div>

        <div className="lg:col-span-4 space-y-6 pt-0 lg:pt-16"> {/* Added padding top for desktop to align with form */}
          <div className="bg-white rounded-[2.5rem] p-8 shadow-2xl border border-white sticky top-28">
            <div className="rounded-2xl overflow-hidden h-40 mb-6">
              <img src="https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600" className="w-full h-full object-cover" alt="Selected Room" />
            </div>
            <h3 className="text-xl font-bold mb-2">{bookingData.roomType}</h3>
            <div className="flex text-[#E0C097] mb-6">
              <Star size={14} fill="currentColor" /><Star size={14} fill="currentColor" /><Star size={14} fill="currentColor" /><Star size={14} fill="currentColor" /><Star size={14} fill="currentColor" />
            </div>

            <div className="space-y-4 border-t border-gray-100 pt-6">
              <SummaryItem label="Check-in" value={new Date(bookingData.checkIn).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} />
              <SummaryItem label="Check-out" value={new Date(bookingData.checkOut).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} />
              <SummaryItem label="Guests" value={`${bookingData.adults} Adults, ${bookingData.children} Child${bookingData.children !== 1 ? 'ren' : ''}`} />
              <SummaryItem label="Nights" value={bookingData.nights} />
            </div>

            <div className="mt-8 pt-6 border-t border-dashed border-gray-200">
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-400 text-sm font-bold uppercase">Total Price</span>
                <span className="text-3xl font-serif font-bold text-[#4A3427]">${bookingData.totalPrice}</span>
              </div>
              <p className="text-[10px] text-gray-400 text-center mt-4 flex items-center justify-center gap-1">
                <ShieldCheck size={12} /> Secure & Encrypted Payment
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

const InputField = ({ label, placeholder, type = "text", value, onChange }) => (
  <div>
    <label className="block text-[10px] uppercase font-bold text-gray-500 mb-2">{label}</label>
    <input 
      type={type} 
      placeholder={placeholder} 
      value={value}
      onChange={onChange}
      className="w-full bg-[#FDECE8]/30 border border-orange-100 rounded-xl px-4 py-3 outline-none focus:border-[#4A3427] transition"
    />
  </div>
);

const SummaryItem = ({ label, value }) => (
  <div className="flex justify-between text-sm">
    <span className="text-gray-500 font-bold uppercase text-[10px]">{label}</span>
    <span className="font-bold">{value}</span>
  </div>
);

const Star = ({ size, fill }) => <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke="currentColor" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>;

export default ConfirmBooking;