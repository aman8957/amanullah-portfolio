
import {
    FaReact,
    FaJs,
    FaPython,
    FaNodeJs,
    FaGitAlt,
    FaGithub,
    FaAws,
    FaHtml5,
    FaCss3Alt,
    FaDatabase,
    FaCode,
    FaRobot,
    FaImage,
    FaSearch,
    FaLaptopCode
} from "react-icons/fa";

import {
    SiMongodb,
    SiMysql,
    SiPostgresql,
    SiTailwindcss,
    SiExpress,
    SiDjango,
    SiPostman,
    SiRoboflow
} from "react-icons/si";

const floatingSkills = [
    FaReact,
    FaJs,
    FaPython,
    FaNodeJs,
    FaGitAlt,
    FaGithub,
    FaAws,
    FaHtml5,
    FaCss3Alt,
    FaDatabase,
    FaCode,
    FaRobot,
    FaImage,
    SiMongodb,
    SiMysql,
    SiPostgresql,
    SiTailwindcss,
    SiExpress,
    SiDjango,
    SiPostman,
    SiRoboflow,
    FaSearch,
    FaLaptopCode,
    FaReact,
    FaPython,
    FaJs,
    FaNodeJs,
    FaGithub,
    FaRobot,
    FaDatabase
];

function FloatingIcons() {
    return (
        <div className="floating-background">

            {floatingSkills.map((Icon, index) => (
                <span
                    className="floating-icon"
                    key={index}
                    style={{
                        left: `${(index * 37) % 96}%`,
                        top: `${(index * 53) % 95}%`,
                        animationDelay: `${-(index % 12) * 1.5}s`,
                        animationDuration: `${12 + (index % 9) * 2}s`
                    }}
                >
                    <Icon />
                </span>
            ))}

        </div>
    );
}

export default FloatingIcons;
