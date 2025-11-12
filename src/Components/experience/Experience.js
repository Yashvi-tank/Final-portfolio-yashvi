import React from "react";
import "./experience.css";
import {
  FaPython,
  FaJava,
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaFigma,
} from "react-icons/fa";
import {
  SiJavascript,
  SiTypescript,
  SiMongodb,
  SiPostgresql,
  SiMysql,
  SiFirebase,
  SiFlask,
  SiStreamlit,
  SiDjango,
  SiDotnet,
  SiOpenai,
} from "react-icons/si";

const techStack = [
  { label: "JavaScript", icon: <SiJavascript className="skill__icon" /> },
  { label: "TypeScript", icon: <SiTypescript className="skill__icon" /> },
  { label: "Java", icon: <FaJava className="skill__icon" /> },
  { label: "Python", icon: <FaPython className="skill__icon" /> },
  { label: "Node.js", icon: <FaNodeJs className="skill__icon" /> },
  { label: "Express", icon: <span className="skill__icon">ex</span> },
  { label: "Flask", icon: <SiFlask className="skill__icon" /> },
  { label: "Streamlit", icon: <SiStreamlit className="skill__icon" /> },
  { label: "Django", icon: <SiDjango className="skill__icon" /> },
  { label: ".NET", icon: <SiDotnet className="skill__icon" /> },
  { label: "React", icon: <FaReact className="skill__icon" /> },
  { label: "HTML5", icon: <FaHtml5 className="skill__icon" /> },
  { label: "CSS3", icon: <FaCss3Alt className="skill__icon" /> },
  { label: "MongoDB", icon: <SiMongodb className="skill__icon" /> },
  { label: "PostgreSQL", icon: <SiPostgresql className="skill__icon" /> },
  { label: "MySQL / SQLite", icon: <SiMysql className="skill__icon" /> },
  { label: "Firebase", icon: <SiFirebase className="skill__icon" /> },
  { label: "OpenAI API", icon: <SiOpenai className="skill__icon" /> },
  { label: "Git / GitHub", icon: <FaGitAlt className="skill__icon" /> },
  { label: "Figma", icon: <FaFigma className="skill__icon" /> },
];

function MarqueeLine({ items }) {
  const loop = [...items, ...items];
  return (
    <div className="techLine">
      <div className="techTrack">
        {loop.map((it, i) => (
          <div key={i} className="techTile">
            <div className="tileIcon">{it.icon}</div>
            <span className="tileLabel">{it.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const Experience = () => {
  return (
    <section id="experience">
      <h5>What Skills I Have</h5>
      <h2>Experience</h2>

      <div className="container skill_container">
        {/* Continuous moving line */}
        <MarqueeLine items={techStack} />

        {/* Text box placed below the line */}
        <div className="experience__text below">
          I’ve gained practical experience across full-stack and AI-focused projects during my studies and internships. My work includes building responsive web interfaces, developing Python-based applications, and integrating APIs for real-time data and automation.
          Beyond development, I value structured collaboration, version control with Git/GitHub, and iterative learning through project-based experimentation.
        </div>
      </div>
    </section>
  );
};

export default Experience;
