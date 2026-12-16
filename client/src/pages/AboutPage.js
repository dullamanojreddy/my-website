import { useState, useEffect } from "react";
import { FiArrowUpRight, FiBookOpen } from "react-icons/fi";
import { Link } from "react-router-dom";
import { getProfile } from "../services/api";
import initial from "../data/portfolio.json";
import TrophyCabinet from "../components/TrophyCabinet";
import "./about.css";

const chapters = [
  [
    FiBookOpen,
    "Education",
    "I expect to graduate in 2028 with a B.E. in Information Technology from Vasavi College of Engineering, Hyderabad. As of July 2026, my cumulative GPA was 8.64/10. I completed my higher secondary education at Narayana Junior College with 94.5%.",
  ],
];
export default function AboutPage() {
  const [name, setName] = useState(initial.profile.name);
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
          I design around what people need to do after a system makes a
          decision. In Bastion, I built a dashboard that lets developers examine
          prompts flagged by a language model’s security layer. In MediReminder,
          a patient’s WhatsApp reply updates the medication history a caregiver
          sees.
        </p>
        <Link to="/projects">
          Explore my work <FiArrowUpRight />
        </Link>
      </div>
      <div className="bio-details">
        {chapters.map(([Icon, heading, copy]) => (
          <section className="bio-detail" key={heading}>
            <h2>
              <Icon aria-hidden="true" />
              {heading}
            </h2>
            <p>{copy}</p>
          </section>
        ))}
      </div>
      <TrophyCabinet />
    </section>
  );
}
