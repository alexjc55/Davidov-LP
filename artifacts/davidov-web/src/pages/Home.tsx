import { Header } from '../sections/Header';
import { Hero } from '../sections/Hero';
import { Positioning } from '../sections/Positioning';
import { DrawingToProduct } from '../sections/DrawingToProduct';
import { CoreDomains } from '../sections/CoreDomains';
import { Lifecycle } from '../sections/Lifecycle';
import { Advantages } from '../sections/Advantages';
import { Projects } from '../sections/Projects';
import { Preloader } from '../components/Preloader';
import { CapabilitiesStrip } from '../components/CapabilitiesStrip';
import { ContactStrip } from '../sections/ContactStrip';

export default function Home() {
  return (
    <div className="bg-[#0A0A0A] min-h-screen font-sans text-[#F5F5F3] selection:bg-[#F5B400] selection:text-[#0A0A0A]">
      <Preloader />
      <Header />
      <main>
        <Hero />
        <CapabilitiesStrip />
        <Positioning />
        <Lifecycle />
        <DrawingToProduct />
        <Advantages />
        <Projects />
        <CoreDomains />
        <ContactStrip />
      </main>
    </div>
  );
}
