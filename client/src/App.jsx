import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Projects from './components/Projects.jsx';
import Skills from './components/Skills.jsx';
import Journey from './components/Journey.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import useActiveSection from './hooks/useActiveSection.js';

const SECTION_IDS = ['projects', 'skills', 'journey', 'contact'];

export default function App() {
  const activeId = useActiveSection(SECTION_IDS);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navbar activeId={activeId} />
      <main id="main">
        <Hero />
        <Projects />
        <Skills />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
