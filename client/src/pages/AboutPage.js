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
    "Bhoomitra took first place at GenAI Forge 2026. We combined machine learning with IoT for plant detection. Bastion, my LLM security project, placed third at TechSavishkar 4.0.",
  ],
  [
    FiCode,
    "Problem solving",
    "I’ve solved 300+ data structures and algorithms problems. I also like working through practical questions, like how to keep medication reminders on schedule across time zones.",
  ],
  [
    FiBookOpen,
    "Education",
    "I started my B.E. in Information Technology at Vasavi College of Engineering in 2024. My CGPA is 8.64/10. Before that, I studied at Narayana Junior College, where I scored 94.5%.",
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
          I study IT at Vasavi College of Engineering. I like building apps
          around real questions. Can you catch a risky prompt before it reaches
          an AI model? Can a caregiver check a medication schedule with a
          WhatsApp reply?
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
              {chapter === i && <p>{copy}</p>}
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
