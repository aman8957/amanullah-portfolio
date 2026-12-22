
import {
    FaCertificate,
    FaBrain,
    FaDatabase,
    FaCode,
    FaPython,
    FaShieldAlt,
    FaCloud,
    FaGraduationCap,
    FaCube,
    FaJava,
    FaMicrosoft,
    FaLinkedin
} from "react-icons/fa";

import { SiHackerrank } from "react-icons/si";

function Certifications() {

    const certifications = [
        {
            title: "Career Essentials in Generative AI",
            issuer: "Microsoft",
            issued: "July 2024",
            icon: FaMicrosoft,
            category: "Generative AI",
            skills: "Computer Ethics, Artificial Intelligence"
        },
        {
            title: "Artificial Intelligence and Machine Learning",
            issuer: "Infosys Springboard",
            issued: "July 2024",
            icon: FaBrain,
            category: "AI & Machine Learning"
        },
        {
            title: "Ethics in the Age of Generative AI",
            issuer: "LinkedIn",
            issued: "July 2024",
            icon: FaLinkedin,
            category: "Responsible AI",
            skills: "Computer Ethics, Responsible AI"
        },
        {
            title: "SQL (Advanced)",
            issuer: "HackerRank",
            issued: "July 2024",
            icon: SiHackerrank,
            category: "SQL",
            credentialId: "E96A786BB0AA"
        },
        {
            title: "Data Structure Using C++",
            issuer: "Li-Mat Soft Solutions Pvt Ltd",
            icon: FaCode,
            category: "Programming"
        },
        {
            title: "Advanced Python",
            issuer: "Li-Mat Soft Solutions Pvt Ltd",
            icon: FaPython,
            category: "Python"
        },
        {
            title: "OOP's with Java Training",
            issuer: "Lakshya IT Solutions",
            issued: "November 2023",
            icon: FaJava,
            category: "Java Programming"
        },
        {
            title: "Microsoft Azure Machine Learning Fundamentals",
            issuer: "LinkedIn",
            issued: "July 2024",
            icon: FaCloud,
            category: "Cloud & Machine Learning",
            skills: "Microsoft Azure Machine Learning, Microsoft Azure"
        },
        {
            title: "SQL (Intermediate)",
            issuer: "HackerRank",
            issued: "July 2024",
            icon: SiHackerrank,
            category: "SQL",
            credentialId: "86167841E6E3"
        },
        {
            title: "Python Problem Solving (Basic)",
            issuer: "HackerRank",
            issued: "July 2024",
            icon: SiHackerrank,
            category: "Python",
            credentialId: "CAD4EC4E0251"
        },
        {
            title: "Database and SQL",
            issuer: "Infosys Springboard",
            issued: "July 2024",
            icon: FaDatabase,
            category: "Database",
            skills: "Databases"
        },
        {
            title: "HTML5",
            issuer: "Infosys Springboard",
            issued: "July 2023",
            icon: FaCode,
            category: "Web Development",
            skills: "HTML5, HTML"
        },
        {
            title: "Blockchain Developer Training",
            issuer: "Simplilearn",
            issued: "May 2023",
            icon: FaCube,
            category: "Blockchain",
            credentialId: "4306796"
        },
        {
            title: "Introduction to Cyber Security",
            issuer: "Simplilearn",
            issued: "February 2023",
            icon: FaShieldAlt,
            category: "Cyber Security",
            credentialId: "4173332"
        },
        {
            title: "SQL (Basic)",
            issuer: "HackerRank",
            issued: "September 2023",
            icon: SiHackerrank,
            category: "SQL",
            credentialId: "B02D54A1CB13"
        },
        {
            title: "Python (Basic)",
            issuer: "HackerRank",
            issued: "July 2024",
            icon: SiHackerrank,
            category: "Python",
            credentialId: "4399E7B35155"
        }
    ];

    return (
        <section className="certifications" id="certifications">

            <div className="certifications-container">

                <p className="section-tag">
                    CONTINUOUS LEARNING
                </p>

                <h2 className="certifications-title">
                    Licenses & <span>Certifications</span>
                </h2>

                <p className="certifications-description">
                    Professional certifications, technical training
                    and learning achievements.
                </p>

                <div className="certifications-grid">

                    {certifications.map((cert, index) => {
                        const Icon = cert.icon;

                        return (
                            <div
                                className="certification-card"
                                key={cert.title}
                            >

                                <div className="certification-icon">
                                    <Icon />
                                </div>

                                <div className="certification-info">

                                    <h3>{cert.title}</h3>

                                    <p className="certification-issuer">
                                        {cert.issuer}
                                    </p>

                                    {cert.issued && (
                                        <p className="certification-date">
                                            Issued {cert.issued}
                                        </p>
                                    )}

                                    <span className="certification-category">
                                        {cert.category}
                                    </span>

                                    {cert.skills && (
                                        <p className="certification-skills">
                                            Skills: {cert.skills}
                                        </p>
                                    )}

                                    {cert.credentialId && (
                                        <p className="certification-id">
                                            Credential ID: {cert.credentialId}
                                        </p>
                                    )}

                                </div>

                            </div>
                        );
                    })}

                </div>

            </div>

        </section>
    );
}

export default Certifications;
