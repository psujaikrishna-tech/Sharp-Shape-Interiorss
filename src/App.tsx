import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ClientWorks } from './components/ClientWorks';
import { Services } from './components/Services';
import { Reviews } from './components/Reviews';
import { ContactForm } from './components/ContactForm';
import { Footer } from './components/Footer';
import { GALLERY_PHOTOS } from './data/gallery';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-[#1C1C1C]">
      <Navbar />
      <main>
        <Hero primaryPhoto={GALLERY_PHOTOS[0]} />
        <ClientWorks photos={GALLERY_PHOTOS} />
        <Services />
        <Reviews />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}
