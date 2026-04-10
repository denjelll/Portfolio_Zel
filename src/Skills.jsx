import React from "react";

const skillsData = {
  "Languages & Databases": [
    { name: "Python", icon: "fab fa-python" },
    { name: "JavaScript (ES6+)", icon: "fab fa-js" },
    { name: "PHP", icon: "fab fa-php" },
    { name: "HTML5", icon: "fab fa-html5" },
    { name: "CSS3", icon: "fab fa-css3-alt" },
    { name: "MySQL", icon: "fas fa-database" },
    { name: "PostgreSQL", icon: "fas fa-database" },
  ],
  "Frameworks & Libraries": [
    { name: "React", icon: "fab fa-react" },
    { name: "Node.js", icon: "fab fa-node-js" },
    { name: "Laravel", icon: "fab fa-laravel" },
    { name: "TailwindCSS", icon: "fas fa-wind" },
  ],
  "Tools & Platforms": [
    { name: "Git", icon: "fab fa-git-alt" },
    { name: "GitHub", icon: "fab fa-github" },
    { name: "Vite", icon: "fas fa-bolt" },
    { name: "Figma", icon: "fab fa-figma" },
    { name: "Postman", icon: "fas fa-paper-plane" },
  ],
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
                    <div className="skill-chip" key={skill.name}>
                      <i className={skill.icon}></i>
                      {skill.name}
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
