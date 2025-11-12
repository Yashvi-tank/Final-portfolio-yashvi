import React, { useEffect, useMemo, useState } from "react";
import "./project.css";
import { fetchProjects } from "../../admin/firebase"; // Firestore fetch

/* ----------------------------------------------------------
   KEEP YOUR EXISTING PROJECTS — I just renamed the array to
   `staticProjects`. Everything below is exactly what you had.
-----------------------------------------------------------*/
const staticProjects = [
  {
    title: "Solea – Travel Planner Web App",
    image: "/projects/solea.png",
    tech: "Node.js • Express • React • MongoDB • TailwindCSS • JWT",
    description:
      "Solea is a modern travel planner that helps users explore destinations, plan personalized trips, and manage preferences with secure authentication and a smooth interactive UI. Built using the MERN stack for dynamic, scalable performance.",
    github: "https://github.com/Yashvi-tank/Solea",
  },
  {
    title: "AI-Compliance – GDPR Assistant",
    image: "/projects/ai.png",
    tech: "Python • Streamlit • OpenAI API • SQLite • bcrypt",
    description:
      "An AI-powered compliance assistant that analyzes GDPR documents, detects risks, and provides actionable fixes with article citations. Features secure login, local data storage, and a ChatGPT-style user experience.",
    github: "https://github.com/Yashvi-tank/gdpr-copilot",
  },
  {
    title: "Networking Lab – OSPF & BGP Dynamic Routing",
    image: "/projects/network.png",
    tech: "GNS3 • Cisco IOS • OSPF • BGP • MPLS • VRF",
    description:
      "Designed and configured a 5-router GNS3 topology using OSPF multi-area and BGP for inter-domain routing. Implemented redundancy, failover, and advanced VPN support with MPLS + VRF integration for enterprise-level scalability.",
  },
  {
    title: "Red Alert – Android Wellness App",
    image: "/projects/android.png",
    tech: "Java • Android Studio • Firebase Auth • Firestore",
    description:
      "Developed Red Alert, a menstrual and wellness tracking app with mood logging, personalized predictions, and secure Firebase authentication. Built with a clean and modern UI for intuitive health tracking.",
    github: "https://github.com/arcreane/android-project-eclipse",
  },
  {
    title: "Student Database Management Portal",
    image: "/projects/student.png",
    tech: "HTML • CSS • JavaScript • Python • Flask • MySQL",
    description:
      "A web app that automates generating student grade reports from a database. Dynamic pages, basic data visualization, and PDF export integrated with Flask and MySQL.",
    github: "https://github.com/Yashvi-tank/EPITA-Student-database-Management-portal",
  },
  {
    title: "Guessing Game – Turtle Race",
    image: "/projects/turtle.png",
    tech: "Python",
    description:
      "An interactive Python game using Turtle graphics to visualize a turtle race. Includes input validation and random winner generation with real-time animation.",
  },
  {
    title: "Memory Card Game",
    image: "/projects/memory.png",
    tech: "React • TypeScript • Vite • CSS Modules",
    description:
      "A superhero-themed memory game with flip animations, matching logic, and React Hooks for state. Responsive UI with smooth CSS transitions.",
    github: "https://github.com/Yashvi-tank/memory-card-react",
  },
  {
    title: "SyncBeats – Watch YouTube Together",
    image: "/projects/syncbeats.png",
    tech: "React • TypeScript • Flask • Socket.IO • TailwindCSS",
    description:
      "Real-time app for watching YouTube together with unique room IDs, live chat, queue management, and synchronized playback. React frontend + Flask-SocketIO backend.",
    github: "https://github.com/Yashvi-tank/SyncBeats_TheSangeet",
  },
  {
    title: "EntangleMe – Emoji-Powered React App",
    image: "/projects/entangleme.png",
    tech: "React • Bootstrap • JavaScript • CSS • Context API",
    description:
      "A playful single-page React app with light/dark theme toggle, random sci-fi quotes, auth pages (Login/Signup), protected routes, and 401/404 pages. Built with Context and deployed on Netlify.",
    github: "https://github.com/Yashvi-tank/EntangleMe",
  },
];

/* ----------------------------------------------------------
   Component: merge Firestore projects with static ones.
   - Static projects stay visible ALWAYS.
   - Firestore projects are appended.
   - Duplicates (same title+github) are removed.
-----------------------------------------------------------*/
const Project = () => {
  const [remote, setRemote] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const list = await fetchProjects(); // [{ id, title, description, image, tech, github, demo, createdAt }]
        // Sort newest first if createdAt exists
        list.sort(
          (a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0)
        );
        if (mounted) setRemote(list);
      } catch (e) {
        if (mounted) setErr("Could not load online projects (showing local ones).");
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  // Merge static + remote, avoid dupes by title+github
  const merged = useMemo(() => {
    const seen = new Set();
    const all = [...staticProjects, ...remote];
    return all.filter((p) => {
      const key = `${p.title || ""}|${p.github || ""}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }, [remote]);

  return (
    <section id="projects" className="projects__section">
      <h5>My Work</h5>
      <h2>Projects</h2>

      {loading && <p style={{ textAlign: "center" }}>Loading…</p>}
      {err && <p style={{ textAlign: "center", color: "#f87171" }}>{err}</p>}

      <div className="container projects__grid">
        {merged.map((p, idx) => (
          <article key={`${p.id || p.github || p.title}-${idx}`} className="project__card">
            <div className="project__thumb">
              {p.image ? <img src={p.image} alt={p.title} loading="lazy" /> : null}
            </div>

            <div className="project__body">
              <h3>{p.title}</h3>
              <p className="project__desc">{p.description}</p>
              {p.tech && <p className="project__tech">{p.tech}</p>}

              <div className="project__actions">
                {p.github ? (
                  <a className="btn" href={p.github} target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                ) : (
                  <button className="btn btn--ghost" disabled>
                    GitHub (soon)
                  </button>
                )}

                {p.demo ? (
                  <a className="btn btn-primary" href={p.demo} target="_blank" rel="noreferrer">
                    Live Demo
                  </a>
                ) : (
                  <button className="btn btn-primary btn--ghost" disabled>
                    Demo (on request)
                  </button>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Project;
