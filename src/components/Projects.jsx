
function Projects() {

    const projects = [
        {
            title: "Employee Management System",
            description: "A web application for managing employee records and generating reports.",
            technologies: ["React", "Spring Boot", "MySQL"]
        },
        {
            title: "Real-Time Device Tracking",
            description: "A real-time device tracking application using interactive maps.",
            technologies: ["Node.js", "Express.js", "Leaflet.js"]
        },
        {
            title: "Text Summarizer",
            description: "A Python application that summarizes lengthy text into concise content.",
            technologies: ["Python", "HTML", "CSS"]
        },
        {
            title: "Drider - Ride & Drive",
            description: "A ride-hailing and carpooling platform with an AI-based ride matching concept.",
            technologies: ["JavaScript", "Web Development", "AI Concept"]
        }
    ];

    return (
        <section className="projects" id="projects">

            <div className="projects-container">

                <p className="section-tag">MY WORK</p>

                <h2 className="projects-title">
                    Featured <span>Projects</span>
                </h2>

                <p className="projects-description">
                    Some projects that showcase my development skills.
                </p>

                <div className="projects-grid">

                    {projects.map((project) => (
                        <div className="project-card" key={project.title}>

                            <h3>{project.title}</h3>

                            <p>{project.description}</p>

                            <div className="project-tech">
                                {project.technologies.map((tech) => (
                                    <span key={tech}>{tech}</span>
                                ))}
                            </div>

                        </div>
                    ))}

                </div>

            </div>

        </section>
    );
}

export default Projects;
