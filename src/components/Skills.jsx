
function Skills() {
    const skillCategories = [
        {
            title: "Frontend Development",
            skills: ["HTML", "CSS", "JavaScript", "React.js", "Tailwind CSS"]
        },
        {
            title: "Backend Development",
            skills: ["Node.js", "Express.js", "Python", "Django", "REST APIs"]
        },
        {
            title: "Database",
            skills: ["MongoDB", "MySQL", "PostgreSQL"]
        },
        {
            title: "Tools & Technologies",
            skills: ["Git", "GitHub", "Postman", "VS Code", "AWS"]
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
                    Technologies and tools I use to build
                    modern and scalable applications.
                </p>

                <div className="skills-grid">

                    {skillCategories.map((category) => (
                        <div className="skill-card" key={category.title}>

                            <h3>{category.title}</h3>

                            <div className="skill-list">
                                {category.skills.map((skill) => (
                                    <span className="skill-item" key={skill}>
                                        {skill}
                                    </span>
                                ))}
                            </div>

                        </div>
                    ))}

                </div>

            </div>

        </section>
    );
}

export default Skills;
