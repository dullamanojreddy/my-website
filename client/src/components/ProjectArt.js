import {
  FiCode,
  FiCreditCard,
  FiShield,
  FiCommand,
  FiLink,
  FiShare2,
  FiSun,
  FiCloud,
  FiHeart,
  FiBookOpen,
  FiMonitor,
  FiFileText,
  FiPackage,
  FiCpu,
} from "react-icons/fi";
const symbols = {
  AI: FiCode,
  Banking: FiCreditCard,
  Bastion: FiShield,
  Binary: FiCommand,
  Distributed: FiLink,
  Dynamic: FiShare2,
  KisanSetu: FiSun,
  Mana: FiCloud,
  MediReminder: FiHeart,
  NyayAI: FiBookOpen,
  Personal: FiMonitor,
  Result: FiFileText,
  Smart: FiPackage,
  Sutra: FiCpu,
};
export default function ProjectArt({ title }) {
  const Icon = symbols[title.split(" ")[0]] || FiCode;
  return (
    <div className="project-image-shell" aria-hidden="true">
      <Icon />
    </div>
  );
}
