import React, { useEffect, useMemo, useState } from "react";
import {
  fetchProjects,
  createProject,
  updateProject,
  removeProject,
  watchAuth,
  logout,
} from "./firebase";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const nav = useNavigate();
  const [loading, setLoading] = useState(true);
  const [projects, setProjects] = useState([]);
  const [err, setErr] = useState("");
  const [ok, setOk] = useState("");
  const [search, setSearch] = useState("");

  // form state for add/edit
  const blank = { title: "", description: "", image: "", tech: "", github: "", demo: "" };
  const [draft, setDraft] = useState(blank);
  const [editingId, setEditingId] = useState(null);

  // guard: only admin can be here
  useEffect(() => {
    const stop = watchAuth((user) => {
      if (!user) nav("/admin-login");
    });
    return stop;
  }, [nav]);

  async function load() {
    setLoading(true);
    setErr("");
    try {
      const list = await fetchProjects();
      // sort newest first (if createdAt exists)
      list.sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));
      setProjects(list);
    } catch (e) {
      setErr(e.message || "Failed to load projects");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  function onChange(e) {
    const { name, value } = e.target;
    setDraft((d) => ({ ...d, [name]: value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setErr(""); setOk("");

    // basic validation
    if (!draft.title.trim() || !draft.description.trim()) {
      setErr("Title and description are required.");
      return;
    }

    try {
      if (editingId) {
        await updateProject(editingId, draft);
        setOk("Project updated.");
      } else {
        await createProject(draft);
        setOk("Project added.");
      }
      setDraft(blank);
      setEditingId(null);
      await load();
    } catch (e) {
      setErr(e.message || "Save failed");
    }
  }

  function startEdit(p) {
    setEditingId(p.id);
    setDraft({
      title: p.title || "",
      description: p.description || "",
      image: p.image || "",
      tech: p.tech || "",
      github: p.github || "",
      demo: p.demo || "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function onDelete(id) {
    if (!window.confirm("Delete this project?")) return;
    setErr(""); setOk("");
    try {
      await removeProject(id);
      setOk("Project deleted.");
      await load();
    } catch (e) {
      setErr(e.message || "Delete failed");
    }
  }

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return projects.filter(
      (p) =>
        p.title?.toLowerCase().includes(q) ||
        p.tech?.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q)
    );
  }, [projects, search]);

  return (
    <section className="container" style={{ padding: "3rem 0" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <h2>Admin Dashboard</h2>
        <button className="btn" onClick={() => logout().then(() => nav("/admin-login"))}>
          Sign out
        </button>
      </div>

      <p className="text-light" style={{ marginTop: ".25rem" }}>
        Add, edit, or delete portfolio projects. Changes appear instantly on your site.
      </p>

      {/* Alerts */}
      {err && <div style={{ color: "#f87171", marginTop: "1rem" }}>{err}</div>}
      {ok && <div style={{ color: "#34d399", marginTop: "1rem" }}>{ok}</div>}

      {/* Add/Edit form */}
      <form onSubmit={onSubmit} className="contact__form" style={{ marginTop: "1.5rem" }}>
        <input
          name="title" placeholder="Title *" value={draft.title} onChange={onChange} required
        />
        <textarea
          name="description" placeholder="Description *" value={draft.description} onChange={onChange} required
          rows={4}
        />
        <input
          name="image" placeholder="Image URL (e.g., /projects/solea.png)" value={draft.image} onChange={onChange}
        />
        <input
          name="tech" placeholder="Tech (e.g., React • Firebase)" value={draft.tech} onChange={onChange}
        />
        <input
          name="github" placeholder="GitHub URL (optional)" value={draft.github} onChange={onChange}
        />
        <input
          name="demo" placeholder="Live demo URL (optional)" value={draft.demo} onChange={onChange}
        />

        <div style={{ display: "flex", gap: "1rem" }}>
          <button className="btn btn-primary" type="submit">
            {editingId ? "Update Project" : "Add Project"}
          </button>
          {editingId && (
            <button
              type="button"
              className="btn"
              onClick={() => { setEditingId(null); setDraft(blank); }}
            >
              Cancel Edit
            </button>
          )}
        </div>
      </form>

      {/* Search + list */}
      <div style={{ marginTop: "2rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h3 style={{ margin: 0 }}>Projects</h3>
        <input
          style={{ maxWidth: 320, width: "100%" }}
          placeholder="Search title / tech / description…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading ? (
        <p style={{ marginTop: "1rem" }}>Loading…</p>
      ) : filtered.length === 0 ? (
        <p style={{ marginTop: "1rem" }}>No projects found.</p>
      ) : (
        <div className="projects__grid" style={{ marginTop: "1rem" }}>
          {filtered.map((p) => (
            <article key={p.id} className="project__card">
              <div className="project__thumb">
                {p.image ? <img src={p.image} alt={p.title} loading="lazy" /> : <div style={{ padding: "2rem", opacity: .6 }}>No image</div>}
              </div>
              <div className="project__body">
                <h3>{p.title}</h3>
                <p className="project__desc">{p.description}</p>
                {p.tech && <p className="project__tech">{p.tech}</p>}
                <div className="project__actions">
                  {p.github ? (
                    <a className="btn" href={p.github} target="_blank" rel="noreferrer">GitHub</a>
                  ) : (
                    <button className="btn btn--ghost" disabled>GitHub (none)</button>
                  )}
                  {p.demo ? (
                    <a className="btn btn-primary" href={p.demo} target="_blank" rel="noreferrer">Live Demo</a>
                  ) : (
                    <button className="btn btn-primary btn--ghost" disabled>Demo (none)</button>
                  )}
                  <button className="btn" onClick={() => startEdit(p)}>Edit</button>
                  <button className="btn btn-primary" onClick={() => onDelete(p.id)}>Delete</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
