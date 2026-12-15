import "./certificates.css";
import { useRef, useEffect, useState } from "react";
import { FiExternalLink, FiX } from "react-icons/fi";
import {
  Code2,
  Database,
  Network,
  ScrollText,
  ShieldCheck,
} from "lucide-react";
import initial from "../data/portfolio.json";
import { getCertifications } from "../services/api";

const getCertificateVisual = (title = "") => {
  const normalizedTitle = title.toLowerCase();

  if (normalizedTitle.includes("database"))
    return { Icon: Database, label: "Databases" };
  if (normalizedTitle.includes("cyber")) {
    return { Icon: ShieldCheck, label: "Cybersecurity", tone: "cyber" };
  }

  if (normalizedTitle.includes("ccna") || normalizedTitle.includes("network")) {
    return { Icon: Network, label: "Networking", tone: "network" };
  }

  if (normalizedTitle.includes("c++") || normalizedTitle.includes("program")) {
    return { Icon: Code2, label: "Programming", tone: "programming" };
  }

  return { Icon: ScrollText, label: "Certificate", tone: "default" };
};

function CertificationsPage() {
  const [certifications, setCertifications] = useState(initial.certifications);

  const [selected, choose] = useState(0);
  const dialog = useRef(null);

  useEffect(() => {
    const loadCertifications = async () => {
      try {
        const response = await getCertifications();
        if (response.data.data?.length)
          setCertifications([
            ...response.data.data,
            ...initial.certifications.filter(
              (c) =>
                !response.data.data.some(
                  (item) =>
                    item.title === c.title ||
                    (item.issuer === c.issuer && c.issuer === "Oracle Dev Gym"),
                ),
            ),
          ]);
      } catch {
        // Keep rendering gracefully if the API is temporarily unavailable.
      }
    };

    loadCertifications();
  }, []);

  const cert = certifications[selected] || certifications[0];
  const { Icon, label } = getCertificateVisual(cert.title);
  const src = cert.certificatePath?.startsWith("/")
    ? process.env.PUBLIC_URL + cert.certificatePath
    : cert.certificatePath;
  const [open, setOpen] = useState(false);
  return (
    <section className="page-wrap credentials">
      <header>
        <small className="kicker">04 / Certifications</small>
        <h1>
          My <em>credentials.</em>
        </h1>
      </header>
      <div className="wallet">
        <div className="pass" key={cert.title}>
          <div className="seal">
            <Icon />
          </div>
          <small>{label}</small>
          <h2>{cert.title}</h2>
          <p>{cert.issuer}</p>
          <footer>
            {cert.status} {cert.score && " · " + cert.score}
            {src && (
              <button
                onClick={() => {
                  setOpen(true);
                  dialog.current.showModal();
                }}
              >
                View PDF <FiExternalLink />
              </button>
            )}
          </footer>
        </div>
        <div className="issuers">
          {certifications.map((c, i) => (
            <button
              key={c.title}
              aria-pressed={c === cert}
              onClick={() => choose(i)}
            >
              <small>0{i + 1}</small>
              <span>
                {c.title}
                <small>{c.issuer}</small>
              </span>
            </button>
          ))}
        </div>
      </div>
      <dialog
        ref={dialog}
        onClose={() => setOpen(false)}
        aria-label={cert.title}
      >
        <header>
          <a href={src} target="_blank" rel="noreferrer">
            Open PDF in new tab <FiExternalLink />
          </a>
          <button
            className="close-btn"
            aria-label="Close certificate"
            onClick={() => dialog.current.close()}
          >
            <FiX />
          </button>
        </header>
        {open && <iframe src={src} title={cert.title} />}
      </dialog>
    </section>
  );
}
export default CertificationsPage;
