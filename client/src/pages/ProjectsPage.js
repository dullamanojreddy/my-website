import ProjectCaseStudies from "../components/ProjectCaseStudies";
import ProjectArt from "../components/ProjectArt";
import { useEffect, useState } from "react";
import "./projects.css";
import { FiGithub, FiArrowRight, FiArrowLeft, FiPlus } from "react-icons/fi";

import { gallery } from "../data/gallery";
import { useSearchParams } from "react-router-dom";

function ProjectsPage() {
  const [params, change] = useSearchParams();
  const [text, search] = useState("");
  // Only publish curated projects with a reviewed description and model.
  const projects = gallery;
  const index = projects[Number(params.get("item")) - 1]
    ? Number(params.get("item")) - 1
    : 0;
  function set(i) {
    change({ item: i + 1 }, { replace: true });
  }
  const current = projects[index];
  useEffect(() => {
    document.title =
      current.title.split(" - ")[0] + " · 3D Gallery · Manoj Reddy";
  }, [current]);
  const archive = projects.filter((p) =>
    [p.title, ...(p.techStack || [])]
      .join(" ")
      .toLowerCase()
      .includes(text.toLowerCase()),
  );
  return (
    <section className="page-wrap gallery" style={{ "--accent": current.tint }}>
      <header>
        <div>
          <small className="kicker">03 / Projects</small>
          <h1>
            Project <em>gallery.</em>
          </h1>
        </div>
        <div className="arrows">
          <button
            aria-label="Previous project"
            onClick={() => set((index + projects.length - 1) % projects.length)}
          >
            <FiArrowLeft />
          </button>
          <span>
            {String(index + 1).padStart(2, "0")} / {projects.length}
          </span>
          <button
            aria-label="Next project"
            onClick={() => set((index + 1) % projects.length)}
          >
            <FiArrowRight />
          </button>
        </div>
      </header>
      <article className="feature" key={index} aria-live="polite">
        <ProjectArt project={current} />
        <div>
          <small className="kicker">{current.label}</small>
          <h2>{current.title.split(" - ")[0]}</h2>
          <p>{current.description}</p>
          <div className="tech-row">
            {current.techStack.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          <a href={current.githubUrl} target="_blank" rel="noreferrer">
            View on GitHub <FiGithub />
          </a>
        </div>
      </article>
      <ProjectCaseStudies />
      <section className="archive">
        <header>
          <h2>All projects</h2>
          <input
            type="search"
            placeholder="Filter by project or tech"
            aria-label="Search all projects"
            value={text}
            onChange={(e) => search(e.target.value)}
          />
        </header>
        {archive.map((p) => (
          <button
            key={p.title}
            aria-pressed={p === current}
            onClick={() => {
              set(projects.indexOf(p));
              window.scrollTo(0, 0);
            }}
          >
            {p.title}
            <FiPlus />
          </button>
        ))}
        {!archive.length && <p>No matching projects.</p>}
      </section>
    </section>
  );
}
export default ProjectsPage;
