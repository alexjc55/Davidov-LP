import { Header } from '../sections/Header';
import { Hero } from '../sections/Hero';
import { Positioning } from '../sections/Positioning';
import { Lifecycle } from '../sections/Lifecycle';

export default function Home() {
  return (
    <div className="bg-background min-h-screen font-sans">
      <Header />
      <main>
        <Hero />
        <Positioning />
        <Lifecycle />
      </main>
    </div>
  );
}
