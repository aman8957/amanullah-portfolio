
import Navbar from './components/Navbar';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Certifications from "./components/Certifications";
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingIcons from "./components/FloatingIcons";

import './App.css';

function App() {
  return (
    <>
      {/* Navigation Bar */}
      <Navbar />

      {/* Hero Section */}

      <main className="hero" id="home">
        <div className="hero-content">

          <p className="hero-greeting">
            HELLO, I'M
          </p>

          <h1 className="hero-title">
            Amanullah Ahmad
          </h1>

          <h2 className="hero-role">
            Full Stack Developer
          </h2>

          <p className="hero-description">
            Computer Science graduate with experience in
            Full Stack Web Development, Data Annotation,
            and AI Evaluation.
          </p>

          <p className="hero-description">
            Building modern web applications and contributing
            to AI-powered solutions using React, Node.js,
            Python, and Computer Vision technologies.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="hero-button">
              View My Projects
            </a>

            <a
              href="/Amanullah-Ahmad-Resume.pdf"
              download
              className="resume-button"
            >
              Download Resume
            </a>
          </div>

        </div>
      </main>

      {/* About Section */}
      <About />

      <Skills />
      <Projects />
      <Experience />
      <Education />
      <Certifications />
      <Contact />
      <Footer />
      <FloatingIcons />




    </>
  );
}

export default App;
