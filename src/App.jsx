import Navbar from './component/Navbar';
import Hero from './component/Hero';
import About from './component/About';
import Skills from './component/Skills';
import Projects from './component/Projects';
import Contact from './component/Contact';
import './index.css';
import Experience from './component/Experience';
import Education from './component/Education';

function App() {
  return (
    // Yahan bg-slate-900 aur text-slate-100 kar diya hai
    <div className="bg-slate-900 min-h-screen text-slate-100">
      
      <Navbar />
      
      <main className="pt-20">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Contact />
      </main>
      
    </div>
  );
}

export default App;