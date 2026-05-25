/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import MissionValues from './components/MissionValues';
import Founder from './components/Founder';
import Careers from './components/Careers';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-primary-navy overflow-x-hidden selection:bg-main-accent/30 selection:text-main-accent">
      {/* Navigation */}
      <Navbar />

      {/* Main Structural Layout */}
      <main>
        <Hero />
        <About />
        <MissionValues />
        <Founder />
        <Careers />
        <Contact />
      </main>

      {/* Footer Details */}
      <Footer />
    </div>
  );
}

