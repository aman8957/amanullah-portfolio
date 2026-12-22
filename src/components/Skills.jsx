
import {
    FaHtml5,
    FaCss3Alt,
    FaJs,
    FaReact,
    FaNodeJs,
    FaPython,
    FaGitAlt,
    FaGithub,
    FaAws,
    FaCode,
    FaSearch,
    FaBrain,
    FaImage,
    FaCheckCircle,
    FaRobot,
    FaClipboardCheck
} from "react-icons/fa";

import {
    SiTailwindcss,
    SiExpress,
    SiDjango,
    SiMongodb,
    SiMysql,
    SiPostgresql,
    SiPostman
} from "react-icons/si";

function Skills() {

    const skillCategories = [
        {
            title: "Frontend Development",
            skills: [
                { name: "HTML", icon: FaHtml5 },
                { name: "CSS", icon: FaCss3Alt },
                { name: "JavaScript", icon: FaJs },
                { name: "React.js", icon: FaReact },
                { name: "Tailwind CSS", icon: SiTailwindcss }
            ]
        },
        {
            title: "Backend Development",
            skills: [
                { name: "Node.js", icon: FaNodeJs },
                { name: "Express.js", icon: SiExpress },
                { name: "Python", icon: FaPython },
                { name: "REST APIs", icon: FaCode }
            ]
        },
        {
            title: "Database",
            skills: [
                { name: "MongoDB", icon: SiMongodb },
                { name: "MySQL", icon: SiMysql },
            
            ]
        },
        {
            title: "Tools & Technologies",
            skills: [
                { name: "Git", icon: FaGitAlt },
                { name: "GitHub", icon: FaGithub },
                { name: "Postman", icon: SiPostman },
                { name: "VS Code", icon: FaCode },
                { name: "AWS", icon: FaAws },
                { name: "Gemini", icon: FaRobot }
            ]
        },
        {
            title: "Data Annotation & Computer Vision",
            skills: [
                { name: "CVAT", icon: FaImage },
                { name: "LabelImg", icon: FaImage },
                { name: "Labelbox", icon: FaImage },
                { name: "Roboflow", icon: FaBrain },
                { name: "Bounding Box", icon: FaCode },
                { name: "Polygon Annotation", icon: FaCode },
                { name: "Image Segmentation", icon: FaImage },
                { name: "RGB & Thermal Images", icon: FaSearch }
            ]
        },
        {
            title: "AI Research & Evaluation",
            skills: [
                { name: "LLM Evaluation", icon: FaRobot },
                { name: "Generative AI", icon: FaBrain },
                { name: "Google Gemini", icon: FaRobot },
                { name: "AI Output Validation", icon: FaCheckCircle },
                { name: "Quality Assurance", icon: FaClipboardCheck },
                { name: "Data Validation", icon: FaCheckCircle },
                { name: "Workflow Evaluation", icon: FaSearch },
                { name: "SOP Compliance", icon: FaClipboardCheck }
            ]
        }
    ];

    return (
        <section className="skills" id="skills">

            <div className="skills-container">

                <p className="section-tag">MY EXPERTISE</p>

                <h2 className="skills-title">
                    Technical <span>Skills</span>
                </h2>

                <p className="skills-description">
                    My expertise across full stack development,
                    computer vision, data annotation and AI evaluation.
                </p>

                <div className="skills-grid">

                    {skillCategories.map((category) => (
                        <div className="skill-card" key={category.title}>

                            <h3>{category.title}</h3>

                            <div className="skill-list">

                                {category.skills.map((skill) => {
                                    const Icon = skill.icon;

                                    return (
                                        <span
                                            className="skill-item"
                                            key={skill.name}
                                        >
                                            <Icon className="skill-icon" />
                                            {skill.name}
                                        </span>
                                    );
                                })}

                            </div>

                        </div>
                    ))}

                </div>

            </div>

        </section>
    );
}

export default Skills;
