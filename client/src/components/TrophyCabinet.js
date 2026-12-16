import { useState } from "react";
import "./trophyCabinet.css";

const awards = [
  [
    "1st place",
    "GenAI Forge 2026",
    "Bhoomitra",
    "AI and IoT for precision farming.",
  ],
  [
    "Winner",
    "AgentX National Hackathon",
    "Sutra",
    "A multi-agent assistant for campus services.",
  ],
  [
    "3rd place",
    "TechSavishkar 4.0",
    "Bastion",
    "A security layer that screens prompts before they reach a language model.",
  ],
  [
    "3rd place",
    "AI Domain-X Challenge 2026",
    "Industrial water leak detection",
    "An IoT and AI project for detecting industrial water leaks.",
  ],
];

export default function TrophyCabinet() {
  const [selected, setSelected] = useState(0);
  const [place, event, project, description] = awards[selected];
  return (
    <section className="trophy-cabinet" aria-labelledby="trophy-heading">
      <h2 id="trophy-heading">Hackathon highlights</h2>
      <div className="trophy-shelf">
        {awards.map(([rank, competition, name], index) => (
          <button
            key={competition}
            type="button"
            aria-label={name + ", " + rank + " at " + competition}
            aria-pressed={selected === index}
            onClick={() => setSelected(index)}
          >
            <span className="trophy-model" aria-hidden="true">
              <i className="trophy-handles" />
              <i className="trophy-cup" />
              <i className="trophy-stem" />
              <i className="trophy-base" />
            </span>
            <span>{name}</span>
          </button>
        ))}
      </div>
      <div className="trophy-plaque" aria-live="polite">
        <small>
          {place} · {event}
        </small>
        <h3>{project}</h3>
        <p>{description}</p>
      </div>
    </section>
  );
}
