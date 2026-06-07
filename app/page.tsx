import Navbar from '../Navbar';
import Hero from '../Hero';
import About from '../About';
import Amenities from '../Amenities';
import RoomsSection from '../RoomsSection';
import BookingForm from '../BookingForm';
import Footer from '../Footer';
import FloatingContacts from '../FloatingContacts';

export default function Page() {
  return (
    <>
      <Navbar />
      <main className="relative pt-20">
        <Hero />
        <About />
        <Amenities />
        <RoomsSection />
        <BookingForm />
        <Footer />
      </main>
      <FloatingContacts />
    </>
  );
}
