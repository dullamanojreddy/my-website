import { FiArrowRight, FiGithub } from "react-icons/fi";
import { caseStudies } from "../data/caseStudies";
import "./projectCaseStudies.css";

export default function ProjectCaseStudies() {
  return (
    <section className="case-studies" aria-labelledby="case-study-heading">
      <h2 id="case-study-heading">Project case studies</h2>
      {caseStudies.map(
        ({ id, title, challenge, flow, contribution, result, repo }) => (
          <details key={id} className="case-study">
            <summary>{title}</summary>
            <div className="case-study-content">
              <h3>Challenge</h3>
              <p>{challenge}</p>
              <h3>Architecture</h3>
              <ol aria-label="Architecture steps">
                {flow.map((step, index) => (
                  <li key={step}>
                    {step}
                    {index < flow.length - 1 && (
                      <FiArrowRight aria-hidden="true" />
                    )}
                  </li>
                ))}
              </ol>
              <h3>My contribution</h3>
              <p>{contribution}</p>
              <h3>Outcome</h3>
              <p>{result}</p>
              {repo && (
                <a href={repo} target="_blank" rel="noreferrer">
                  View repository <FiGithub aria-hidden="true" />
                </a>
              )}
            </div>
          </details>
        ),
      )}
    </section>
  );
}
