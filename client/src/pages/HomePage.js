import Sculpture from "../components/SculptureView";
import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiArrowDown,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiArrowRight,
} from "react-icons/fi";
import { INITIAL_PROJECTS } from "../data/projectsData";

const picks = ["Bastion", "Distributed URL Shortener", "Binary Bounty"]
  .map((name) => INITIAL_PROJECTS.find((p) => p.title.startsWith(name)))
  .filter(Boolean);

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
            Manoj
            <br />
            <span>Reddy.</span>
          </h1>
          <h2>Full Stack Developer</h2>
          <p>
            I build web apps with the MERN stack, from the APIs behind them to
            the interfaces people use.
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
        <Sculpture />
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
            onClick={() =>
              document
                .querySelector(".worklist")
                .scrollIntoView({
                  behavior: window.matchMedia(
                    "(prefers-reduced-motion: reduce)",
                  ).matches
                    ? "instant"
                    : "smooth",
                })
            }
          >
            Scroll to explore <FiArrowDown />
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
