import { useEffect, useState } from "react";
import initial from "../data/portfolio.json";
import { getProfile, getProjects, getSkills } from "../services/api";
import { INITIAL_PROJECTS } from "../data/projectsData";

function AboutPage() {
  const [profile, setProfile] = useState(initial.profile);
  const [projects, setProjects] = useState(INITIAL_PROJECTS);
  const [skillCount, setSkillCount] = useState(initial.skillCount);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const [profileResponse, projectResponse, skillResponse] =
          await Promise.all([getProfile(), getProjects(), getSkills()]);

        setProfile(profileResponse.data.data);
        if (
          projectResponse.data?.data &&
          projectResponse.data.data.length >= INITIAL_PROJECTS.length
        ) {
          setProjects(projectResponse.data.data);
        }
        if (skillResponse.data?.data) {
          setSkillCount(skillResponse.data.data.length);
        }
      } catch {
        // Keep rendering gracefully if the API is temporarily unavailable.
      }
    };

    loadProfile();
  }, []);

  const highlights = [
    { label: "Projects", value: `${projects.length}+` },
    { label: "Core Skills", value: `${skillCount}+` },
    { label: "Focus", value: "MERN + UX" },
  ];

  return (
    <section className="page-wrap">
      <div className="about-grid card-surface">
        <div className="profile-card">
          <img
            src={process.env.PUBLIC_URL + "/assets/myimage2.jpeg"}
            alt={profile?.name}
            className="round-profile"
          />
          <h2>{profile?.name}</h2>
          <p>{profile?.role}</p>
          <a href={`mailto:${profile?.email}`} className="profile-link">
            {profile?.email}
          </a>
          <p>{profile?.mobile}</p>
          <div className="stats-grid">
            {highlights.map((item) => (
              <article key={item.label}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </article>
            ))}
          </div>
        </div>
        <div className="story-content">
          <h2>About Me</h2>
          <p className="muted-text">
            I build reliable experiences with clean architecture and thoughtful
            user interactions.
          </p>
          <div className="story-timeline">
            {profile?.about?.map((line, index) => (
              <article key={line} className="timeline-item">
                <span className="timeline-dot">{index + 1}</span>
                <p>{line}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutPage;
