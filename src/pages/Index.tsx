import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Experience from '@/components/Experience';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Certifications from '@/components/Certifications';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import LinuxEasterEggs from '@/components/LinuxEasterEggs';

const Index = () => {
  return (
    <div className="min-h-screen bg-bg text-foreground grain-overlay">
      <Navigation />
      <main className="relative z-10">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Certifications />
        <Contact />
      </main>
      <Footer />
      <LinuxEasterEggs />
    </div>
  );
};

export default Index;
