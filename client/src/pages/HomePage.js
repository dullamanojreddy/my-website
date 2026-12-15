import HomeIntro from "../components/HomeIntro";
import Workstation from "../components/WorkstationView";
import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiArrowDown,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiArrowRight,
} from "react-icons/fi";
import { gallery } from "../data/gallery";
const picks = gallery.slice(0, 3);

export default function HomePage() {
  return (
    <div className="folio">
      <section className="cover">
        <div className="intro">
          <div className="availability">
            <i />
            Available for work
          </div>
          <h1>
            Dulla Manoj
            <br />
            <span>
              Reddy
              <HomeIntro />
            </span>
          </h1>
          <h2>Full Stack Developer</h2>
          <p>
            I build tools for AI security, courtroom simulation and medication
            reminders.
          </p>
          <div className="actions">
            <Link to="/projects">
              View projects <FiArrowUpRight />
            </Link>
            <Link to="/contact">
              Contact me <FiMail />
            </Link>
          </div>
        </div>
        <Workstation projects={gallery} />
        <div className="baseline">
          <div className="networks">
            <a
              href="https://github.com/dullamanojreddy"
              aria-label="GitHub"
              target="_blank"
              rel="noreferrer"
            >
              <FiGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/manojreddy-dulla"
              aria-label="LinkedIn"
              target="_blank"
              rel="noreferrer"
            >
              <FiLinkedin />
            </a>
            <a href="mailto:dullamanojreddy@gmail.com" aria-label="Email">
              <FiMail />
            </a>
          </div>
          <button
            aria-label="Scroll to selected work"
            onClick={() =>
              document.querySelector(".worklist").scrollIntoView({
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
                  .matches
                  ? "instant"
                  : "smooth",
              })
            }
          >
            <FiArrowDown aria-hidden="true" />
          </button>
        </div>
      </section>
      <section className="worklist">
        <h2>
          Selected work<span>.</span>
        </h2>
        {picks.map((p, i) => (
          <a href={p.githubUrl} key={p.title} rel="noreferrer" target="_blank">
            <small>0{i + 1}</small>
            <div>
              <h3>{p.title}</h3>
              <p>{p.techStack.join("  /  ")}</p>
            </div>
            <FiArrowUpRight />
          </a>
        ))}
        <Link to="/projects">
          All projects <FiArrowRight />
        </Link>
      </section>
    </div>
  );
}
