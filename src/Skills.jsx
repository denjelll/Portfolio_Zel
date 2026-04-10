import React from "react";

const skillsData = {
  "Languages & Databases": [
    "Python",
    "JavaScript (ES6+)",
    "PHP",
    "HTML5",
    "CSS3",
    "MySQL",
    "PostgreSQL",
  ],
  "Frameworks & Libraries": ["React", "Node.js", "TailwindCSS"],
  "Tools & Platforms": ["Git", "GitHub", "Vite", "Figma", "Postman"],
};

function Skills() {
  return (
    <section className="skills" id="skills">
      <div className="max-width">
        <h2 className="title">My Tech Stack</h2>
        <div className="skills-content">
          <div className="column left">
            <div className="text">Technologies I work with.</div>
            <p>
              I&apos;m always eager to learn new technologies and expand my
              skillset. Here are some of the tools and languages I&apos;m
              proficient in and use regularly in my projects.
            </p>
            <a href="#projects" className="cta-button">
              See my work
            </a>
          </div>
          <div className="column right">
            {Object.entries(skillsData).map(([category, skills]) => (
              <div className="skill-category" key={category}>
                <h3>{category}</h3>
                <div className="skills-list">
                  {skills.map((skill) => (
                    <div className="skill-chip" key={skill}>
                      {skill}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
