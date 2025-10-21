import { Navigation } from './components/Navigation';
import { Hero } from './sections/Hero';
import { Context } from './sections/Context';
import { Problem } from './sections/Problem';
import { Solution } from './sections/Solution';
import { Features } from './sections/Features';
import { Market } from './sections/Market';
import { Milestones } from './sections/Milestones';
import { Financials } from './sections/Financials';
import { Investment } from './sections/Investment';
import { ExitStrategy } from './sections/ExitStrategy';
import { Closing } from './sections/Closing';

export default function Home() {
  return (
    <main className="relative">
      <Navigation />
      <Hero />
      <Context />
      <Problem />
      <Solution />
      <Features />
      <Market />
      <Milestones />
      <Financials />
      <Investment />
      <ExitStrategy />
      <Closing />
    </main>
  );
}
