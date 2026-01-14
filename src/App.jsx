import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import BookingPage from './BookingPage';
import ConfirmBooking from './ConfirmBooking';
import ProfilePage from './ProfilePage';
import LoginPage from './LoginPage';

import Footer from './components/footer/Footer';
import Navbar from './components/navbar/Navbar';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar /> {/*nav bar*/}
        
        <Routes>
          <Route path="/" element={<BookingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/confirm" element={<ConfirmBooking />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Routes>

        <Footer />
      </Router>
    </AuthProvider>
  );
}

export default App;