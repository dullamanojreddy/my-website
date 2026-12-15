import { useState } from "react";
import { skillsData } from "../data/skills";
import { INITIAL_PROJECTS } from "../data/projectsData";
import "./skills.css";
const names = Object.keys(skillsData);
const all = names.flatMap((group) =>
  skillsData[group].skills.map((skill) => ({ skill, group })),
);
const code = {
  JavaScript: "JS",
  TypeScript: "TS",
  "React.js": "⚛",
  "Node.js": "N",
  "Express.js": "Ex",
  Python: "Py",
  MongoDB: "M",
  "C++": "C++",
  Java: "J",
  HTML: "</>",
  CSS: "#",
};
export default function SkillsPage() {
  const [query, search] = useState(""),
    [category, filter] = useState("All"),
    [pressed, select] = useState("React.js");
  const results = all.filter(
    ({ skill, group }) =>
      (category === "All" || category === group) &&
      skill.toLowerCase().includes(query.trim().toLowerCase()),
  );
  const key = results.find((k) => k.skill === pressed) || results[0];
  const examples =
    key &&
    INITIAL_PROJECTS.filter((p) =>
      p.techStack.some(
        (t) =>
          t.toLowerCase().replace(".js", "") ===
          key.skill.toLowerCase().replace(".js", ""),
      ),
    )
      .slice(0, 2)
      .map((p) => p.title.split(" - ")[0])
      .join(" + ");
  return (
    <section className="page-wrap kit">
      <header>
        <small className="kicker">02 / Skills</small>
        <div className="kit-head">
          <h1>
            My <em>toolkit.</em>
          </h1>
          <input
            className="search-input"
            type="search"
            aria-label="Search skills"
            placeholder="Search skills…"
            value={query}
            onChange={(e) => {
              search(e.target.value);
              filter("All");
            }}
          />
        </div>
      </header>
      <div className="console">
        <nav aria-label="Skill categories">
          {["All", ...names].map((g, i) => (
            <button
              key={g}
              className={category === g ? "active" : ""}
              aria-pressed={category === g}
              onClick={() => {
                filter(g);
                search("");
              }}
            >
              <small>0{i}</small>
              {g}
            </button>
          ))}
        </nav>
        <div className="keys">
          <output>
            {key ? "> " + key.skill : "No matching skills"}
            <small>
              {examples
                ? "Used in " + examples
                : key
                  ? key.group
                  : "Try Python or React"}
            </small>
          </output>
          <div className="keygrid">
            {results.map(({ skill }) => (
              <button
                key={skill}
                aria-pressed={key.skill === skill}
                onClick={() => select(skill)}
              >
                <b aria-hidden="true">{code[skill] || skill.slice(0, 2)}</b>
                {skill}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
