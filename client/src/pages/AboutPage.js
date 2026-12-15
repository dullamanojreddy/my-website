import { useState, useEffect } from "react";
import { FiArrowUpRight, FiAward, FiCode, FiBookOpen } from "react-icons/fi";
import { Link } from "react-router-dom";
import { getProfile } from "../services/api";
import initial from "../data/portfolio.json";
import "./about.css";

const chapters = [
  [
    FiAward,
    "Hackathons",
    <ul className="awards">
      <li>
        <b>1st · GenAI Forge 2026</b>Bhoomitra, an AI and IoT project for
        precision farming
      </li>
      <li>
        <b>Winner · AgentX National Hackathon</b>Sutra, a multi-agent campus
        assistant
      </li>
      <li>
        <b>3rd · TechSavishkar 4.0</b>Bastion, a security layer for language
        models
      </li>
      <li>
        <b>3rd · AI Domain-X Challenge 2026</b>Industrial water leak detection
        using IoT and AI
      </li>
    </ul>,
  ],
  [
    FiCode,
    "Problem solving",
    "I’ve solved 300+ data structures and algorithms problems. I also like working through practical questions, like how to keep medication reminders on schedule across time zones.",
  ],
  [
    FiBookOpen,
    "Education",
    "I’m pursuing a B.E. in Information Technology at Vasavi College of Engineering in Hyderabad, with graduation expected in 2028. My CGPA was 8.64/10 in July 2026. Before that, I studied at Narayana Junior College, where I scored 94.5%.",
  ],
];
export default function AboutPage() {
  const [name, setName] = useState(initial.profile.name);
  const [chapter, setChapter] = useState(0);
  useEffect(() => {
    getProfile()
      .then((r) => {
        if (r.data.data?.name) setName(r.data.data.name);
      })
      .catch(() => {});
  }, []);
  return (
    <section className="page-wrap bio">
      <figure>
        <img
          src={process.env.PUBLIC_URL + "/assets/myimage2.jpeg"}
          alt={name}
        />
        <figcaption>
          {name} <span>✳</span>
        </figcaption>
      </figure>
      <div>
        <small className="kicker">01 / About me</small>
        <h1>
          Hi, I’m <em>Manoj.</em>
        </h1>
        <p>
          I’m an IT student at Vasavi College of Engineering in Hyderabad. I
          build full-stack applications and AI tools, from a dashboard that
          flags suspicious prompts to a reminder service that turns WhatsApp
          replies into updates for caregivers.
        </p>
        <div className="chapters">
          {chapters.map(([Icon, label, copy], i) => (
            <div key={label}>
              <button
                aria-expanded={chapter === i}
                onClick={() => setChapter(i === chapter ? -1 : i)}
              >
                <Icon />
                {label}
                <span>{i === chapter ? "−" : "+"}</span>
              </button>
              {chapter === i && <div className="chapter-copy">{copy}</div>}
            </div>
          ))}
        </div>
        <Link to="/projects">
          Explore my work <FiArrowUpRight />
        </Link>
      </div>
    </section>
  );
}
