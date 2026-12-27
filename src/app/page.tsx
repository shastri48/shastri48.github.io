import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Impact from '@/components/Impact';
import Experience from '@/components/Experience';
import Education from '@/components/Education';
import Projects from '@/components/Projects';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-clip bg-white dark:bg-gray-900">
      <Navigation />
      <Hero />
      <About />
      <Impact />
      <Projects />
      <Experience />
      <Education />
      <Footer />
    </div>
  );
}
