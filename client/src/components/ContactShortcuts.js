import { useState } from "react";
import { FiGithub, FiLinkedin, FiMail, FiCopy, FiCheck } from "react-icons/fi";
import initial from "../data/portfolio.json";

const email = initial.profile.email;
const shortcuts = [
  [FiMail, "Email", "mailto:" + email],
  [FiGithub, "GitHub", "https://github.com/dullamanojreddy"],
  [FiLinkedin, "LinkedIn", "https://www.linkedin.com/in/manojreddy-dulla"],
];

export default function ContactShortcuts() {
  const [status, setStatus] = useState("");
  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Copied");
    } catch {
      setStatus("Select the address to copy it manually.");
    }
  }
  return (
    <div className="contact-intro">
      <small className="kicker">05 / Contact</small>
      <h1>
        Let’s <br />
        build<span>.</span>
      </h1>
      <p>
        Hiring for a software role or planning a project? Tell me about the
        problem you want to solve.
      </p>
      <div className="shortcut-board">
        {shortcuts.map(([Icon, title, href]) => (
          <a
            key={title}
            href={href}
            target={href.startsWith("https") ? "_blank" : undefined}
            rel="noreferrer"
          >
            <Icon aria-hidden="true" />
            {title}
          </a>
        ))}
      </div>
      <div className="direct-email">
        <a href={"mailto:" + email}>{email}</a>
        <button
          type="button"
          aria-label="Copy email address"
          title="Copy email address"
          onClick={copyAddress}
          onBlur={() => setStatus("")}
        >
          {status === "Copied" ? <FiCheck /> : <FiCopy />}
        </button>
      </div>
      <div role="status" className="copy-status">
        {status}
      </div>
    </div>
  );
}
