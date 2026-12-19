import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import ApartmentPage from './pages/ApartmentPage';
import AboutPage from './pages/AboutPage';
import ContactsPage from './pages/ContactsPage';
import BookingModal from './components/BookingModal';
import { Apartment } from './data/apartments';

function App() {
  const [bookingApartment, setBookingApartment] = useState<Apartment | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const openBooking = (apartment: Apartment) => {
    setBookingApartment(apartment);
    setIsBookingOpen(true);
  };

  const closeBooking = () => {
    setIsBookingOpen(false);
    setBookingApartment(null);
  };

  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage onBook={openBooking} />} />
            <Route path="/catalog" element={<CatalogPage onBook={openBooking} />} />
            <Route path="/apartment/:id" element={<ApartmentPage onBook={openBooking} />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contacts" element={<ContactsPage />} />
          </Routes>
        </main>
        <Footer />
        {isBookingOpen && bookingApartment && (
          <BookingModal apartment={bookingApartment} onClose={closeBooking} />
        )}
      </div>
    </Router>
  );
}

export default App;
