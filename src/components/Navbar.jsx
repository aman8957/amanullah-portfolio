
import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {

    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    return (
        <nav className="navbar">

            <a href="#home" className="logo" onClick={closeMenu}>
                Amanullah<span>.dev</span>
            </a>

            {/* Mobile Menu Button */}
            <button
                className="menu-toggle"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={isMenuOpen}
                aria-controls="main-navigation"
                type="button"
            >
                {isMenuOpen ? <FaTimes /> : <FaBars />}
            </button>

            {/* Navigation Links */}
            <div
                id="main-navigation"
                className={isMenuOpen ? "nav-links active" : "nav-links"}
            >

                <a href="#home" onClick={closeMenu}>Home</a>

                <a href="#about" onClick={closeMenu}>About</a>

                <a href="#skills" onClick={closeMenu}>Skills</a>

                <a href="#projects" onClick={closeMenu}>Projects</a>

                <a href="#certifications" onClick={closeMenu}>
                    Certifications
                </a>

                <a href="#experience" onClick={closeMenu}>
                    Experience
                </a>

                <a href="#education" onClick={closeMenu}>
                    Education
                </a>

                <a href="#contact" onClick={closeMenu}>
                    Contact
                </a>

            </div>

            <a
                href="#contact"
                className="nav-button"
                onClick={closeMenu}
            >
                Let's Talk
            </a>

        </nav>
    );
}

export default Navbar;
