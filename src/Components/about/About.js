import React from "react";
import "../about/about.css";
import { FaAward } from "react-icons/fa";
import { ImFolderOpen } from "react-icons/im";
import { BsLaptop } from "react-icons/bs";

const About = () => {
  return (
    <section id="about">
      <h5>Get to Know</h5>
      <h2>About Me</h2>

      <div className="container about__container">
        <div className="about__content">
          <div className="about__cards">
            <article className="about__card">
              <FaAward className="about__icon" />
              <h5>3rd Year at EPITA</h5>
              <small>Bachelor’s in Computer Science</small>
            </article>

            <article className="about__card">
              <BsLaptop className="about__icon" />
              <h5>Bridging AI, Design & Engineering</h5>
              <small>Driven by innovation and logic</small>
            </article>

            <article className="about__card">
              <ImFolderOpen className="about__icon" />
              <h5>4+ Major Projects</h5>
              <small>AI • Web • Android • Networking</small>
            </article>
          </div>

          <a
            href="#contact"
            style={{ marginTop: "3rem" }}
            className="btn btn-primary"
          >
            Let's Connect
          </a>
        </div>

        <div className="about__bio">
          <p>
            Hey there! I’m <strong>Yashvi Tank</strong> — a third-year Computer
            Science student at <strong>EPITA University</strong> in France,
            passionate about creating impactful technology that blends{" "}
            <strong>AI, software engineering, and cybersecurity</strong>.
          </p>
          <br />
          <p>
            I love building products that go beyond code — solving real
            problems through intelligent design and clean architecture. My work
            ranges from developing AI assistants like <strong>AI-Compliance</strong> that
            detect GDPR risks, to crafting full-stack experiences such as{" "}
            <strong>Solea</strong>, a global travel planner, and even complex
            network simulations with <strong>OSPF & BGP routing</strong> in
            Cisco GNS3 labs.
          </p>
          <br />
          <p>
            I’m currently seeking a <strong>6-month internship</strong> where I
            can push the limits of technology — whether in{" "}
            <strong>AI development, full-stack engineering, or cybersecurity</strong>.
            My strength lies in adaptability, curiosity, and a genuine love for
            building things that matter.
          </p>
          <br />
          <p>
            Beyond the screen, I’m deeply into <strong>music</strong> and find
            rhythm in every challenge. I believe creativity and logic go hand in
            hand — both in music and in code. Every new project is a melody in
            progress, and I’m here to make it resonate.
          </p>
          <br />
          <p>
            If you’re looking for someone who codes with purpose and learns with
            passion — you’re in the right place. Scroll down, and let’s build
            something extraordinary together.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
