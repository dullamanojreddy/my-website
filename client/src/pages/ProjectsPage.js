import ProjectArt from "../components/ProjectArt";
import { useEffect, useState } from "react";
import "./projects.css";
import { FiGithub, FiArrowRight, FiArrowLeft, FiPlus } from "react-icons/fi";

import { getProjects } from "../services/api";
import { INITIAL_PROJECTS } from "../data/projectsData";

function ProjectsPage() {
  const [projects, setProjects] = useState(INITIAL_PROJECTS);

  useEffect(() => {
    const loadProjects = async () => {
      try {
        const response = await getProjects();
        if (
          response.data?.data &&
          response.data.data.length >= INITIAL_PROJECTS.length
        ) {
          setProjects(response.data.data);
        }
      } catch {
        // Fallback to INITIAL_PROJECTS
      }
    };

    loadProjects();
  }, []);

  const [index, set] = useState(0);
  const [text, search] = useState("");
  const featured = ["Bastion", "NyayAI", "MediReminder"].map((n) =>
    INITIAL_PROJECTS.find((p) => p.title.startsWith(n)),
  );
  const current = featured[index];
  const archive = projects.filter(
    (p) =>
      !featured.some((f) => f.githubUrl === p.githubUrl) &&
      [p.title, ...(p.techStack || [])]
        .join(" ")
        .toLowerCase()
        .includes(text.toLowerCase()),
  );
  return (
    <section className="page-wrap gallery" data-slide={index}>
      <header>
        <div>
          <small className="kicker">03 / Projects</small>
          <h1>
            Selected <em>work.</em>
          </h1>
        </div>
        <div className="arrows">
          <button
            aria-label="Previous project"
            onClick={() => set((index + 2) % 3)}
          >
            <FiArrowLeft />
          </button>
          <span>0{index + 1} / 03</span>
          <button
            aria-label="Next project"
            onClick={() => set((index + 1) % 3)}
          >
            <FiArrowRight />
          </button>
        </div>
      </header>
      <article className="feature" key={index} aria-live="polite">
        <ProjectArt index={index} />
        <div>
          <small className="kicker">
            {
              [
                "AI security · 3rd at TechSavishkar 4.0",
                "Legal technology",
                "Healthcare",
              ][index]
            }
          </small>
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
      <section className="archive">
        <header>
          <h2>More projects</h2>
          <input
            type="search"
            placeholder="Filter by project or tech"
            aria-label="Filter more projects"
            value={text}
            onChange={(e) => search(e.target.value)}
          />
        </header>
        {archive.map((p) => (
          <details key={p.title}>
            <summary>
              {p.title}
              <FiPlus />
            </summary>
            <p>{p.description}</p>
            <p>{p.techStack?.join(" · ")}</p>
            {p.githubUrl && (
              <a href={p.githubUrl} target="_blank" rel="noreferrer">
                GitHub <FiGithub />
              </a>
            )}
          </details>
        ))}
        {!archive.length && <p>No matching projects.</p>}
      </section>
    </section>
  );
}
export default ProjectsPage;
