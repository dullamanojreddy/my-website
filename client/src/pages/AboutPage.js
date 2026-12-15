import { useState, useEffect } from "react";
import {
  FiArrowUpRight,
  FiAward,
  FiCpu,
  FiCode,
  FiBookOpen,
} from "react-icons/fi";
import { Link } from "react-router-dom";
import { getProfile } from "../services/api";
import initial from "../data/portfolio.json";
import "./about.css";

const chapters = [
  [
    FiAward,
    "Hackathon distinctions",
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
    FiCpu,
    "Applied AI research",
    "I led the machine learning work on ClarifEye, a research prototype for diabetic retinopathy screening. I cleaned the retinal image dataset, trained the classification model and integrated it into the application through FastAPI. The React dashboard displays each prediction alongside a heatmap highlighting the regions of the image that influenced it.",
  ],
  [
    FiCode,
    "Engineering approach",
    "Solving more than 300 problems in data structures and algorithms has shaped how I approach software design. I start with the edge cases. For MediReminder, that meant preserving each patient’s local schedule while storing reminders in UTC and reconciling replies from WhatsApp.",
  ],
  [
    FiBookOpen,
    "Education",
    "I expect to graduate in 2028 with a B.E. in Information Technology from Vasavi College of Engineering, Hyderabad. As of July 2026, my cumulative GPA was 8.64/10. I completed my higher secondary education at Narayana Junior College with 94.5%.",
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
          I’m Dulla Manoj Reddy, a full-stack developer studying Information
          Technology at Vasavi College of Engineering in Hyderabad. My work
          spans applied AI, software security and healthcare.
        </p>
        <p>
          I’m particularly interested in what happens after a system makes a
          decision. In Bastion, I built a dashboard that lets developers examine
          prompts flagged by a language model’s security layer. In MediReminder,
          a patient’s WhatsApp reply updates the medication history a caregiver
          sees.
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
