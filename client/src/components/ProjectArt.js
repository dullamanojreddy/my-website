import { FiShield, FiBookOpen, FiHeart } from "react-icons/fi";
const icons = [FiShield, FiBookOpen, FiHeart];
export default function ProjectArt({ index }) {
  const Icon = icons[index];
  return (
    <div className="project-art" aria-hidden="true">
      <div className="chip">
        {[0, 1, 2, 3].map((n) => (
          <div key={n} style={{ "--z": n }}>
            {n === 3 ? <Icon /> : null}
          </div>
        ))}
      </div>
    </div>
  );
}
