

import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { About } from './components/About';
import { Gallery } from './components/Gallery';
import { Services } from './components/Services';
import { Contact } from './components/Contact';
import { Pricing } from './components/Pricing';
import { NotConvinced } from './components/NotConvinced';
import { ScrollUpButton } from './components/ScrollUpButton';
import { Footer } from './components/Footer';


export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Hero />
      <Navbar />
      <About />
      <Gallery />
      <Services />
      <Contact />
      <Pricing />
      <NotConvinced />
      <ScrollUpButton />
      <Footer />
    </main>
  );
}
