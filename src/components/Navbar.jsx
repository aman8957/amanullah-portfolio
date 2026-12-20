import { useState } from 'react';

function Navbar() {

    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <nav className="navbar">

            <div className="logo">
                Amanullah<span>.dev</span>
            </div>

            <button
                className="menu-toggle"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label="Toggle navigation menu"
            >
                {isMenuOpen ? '✕' : '☰'}
            </button>

            <div className={isMenuOpen ? "nav-links active" : "nav-links"}>

                <a href="#home" onClick={() => setIsMenuOpen(false)}>Home</a>
                <a href="#about" onClick={() => setIsMenuOpen(false)}>About</a>
                <a href="#skills" onClick={() => setIsMenuOpen(false)}>Skills</a>
                <a href="#projects" onClick={() => setIsMenuOpen(false)}>Projects</a>
                <a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a>

            </div>

            <a href="#contact" className="nav-button">
                Let's Talk
            </a>

        </nav>
    );
}

export default Navbar;
