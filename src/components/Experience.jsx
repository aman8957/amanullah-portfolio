
function Experience() {

    const experiences = [
        {
            role: "Research Analyst",
            company: "Tech Mahindra",
            type: "Contractual",
            description:
                "Worked on AI research, annotation and evaluation workflows, contributing to data quality and AI model evaluation.",
            skills: ["AI Evaluation", "Research", "Quality Assurance"]
        },
        {
            role: "Data Annotator",
            company: "DeepMatrix",
            type: "Internship",
            description:
                "Worked on image annotation using bounding boxes, polygons and segmentation for RGB and thermal images.",
            skills: ["CVAT", "Image Annotation", "Segmentation"]
        }
    ];

    return (
        <section className="experience" id="experience">

            <div className="experience-container">

                <p className="section-tag">MY JOURNEY</p>

                <h2 className="experience-title">
                    Professional <span>Experience</span>
                </h2>

                <p className="experience-description">
                    My professional experience and learning journey.
                </p>

                <div className="experience-list">

                    {experiences.map((item) => (
                        <div className="experience-card" key={item.company}>

                            <div className="experience-header">
                                <div>
                                    <h3>{item.role}</h3>
                                    <h4>{item.company}</h4>
                                </div>

                                <span className="experience-type">
                                    {item.type}
                                </span>
                            </div>

                            <p>{item.description}</p>

                            <div className="experience-skills">
                                {item.skills.map((skill) => (
                                    <span key={skill}>{skill}</span>
                                ))}
                            </div>

                        </div>
                    ))}

                </div>

            </div>

        </section>
    );
}

export default Experience;
