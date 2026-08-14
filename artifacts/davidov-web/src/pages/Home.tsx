import { Header } from '../sections/Header';
import { Hero } from '../sections/Hero';
import { Positioning } from '../sections/Positioning';
import { Lifecycle } from '../sections/Lifecycle';
import { Preloader } from '../components/Preloader';
import { Marquee } from '../components/Marquee';
import { ContactStrip } from '../sections/ContactStrip';

export default function Home() {
  return (
    <div className="bg-[#0A0A0A] min-h-screen font-sans text-[#F5F5F3] selection:bg-[#F5B400] selection:text-[#0A0A0A]">
      <Preloader />
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Positioning />
        <Lifecycle />
        <ContactStrip />
      </main>
    </div>
  );
}
