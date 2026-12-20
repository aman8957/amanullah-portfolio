
import Navbar from './components/Navbar';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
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
            I build modern web applications
            using React, Node.js and JavaScript.
          </p>

          <button className="hero-button">
            View My Projects
          </button>
          <a
            href="/Amanullah-Ahmad-Resume.pdf"
            download
            className="resume-button"
          >
            Download Resume
          </a>

        </div>
      </main>

      {/* About Section */}
      <About />

      <Skills />
      <Projects />
      <Experience />
      <Education />
      <Contact />
      <Footer />

    </>
  );
}

export default App;
