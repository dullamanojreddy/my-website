import { createPortal } from "react-dom";
import { useLayoutEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import "./homeIntro.css";

const quotes = [
  ["Good code starts with", "a good question."],
  ["Build the tool", "you wish you had."],
  ["Every bug tells", "a story."],
  ["Make the hard part", "feel simple."],
  ["Small commits.", "Big ideas."],
  ["A prototype turns", "“what if” into “try it.”"],
];
const key = "manoj:next-quote";
const seenKey = "manoj:intro-seen";
let visited = false;
const duration = 3100;
let fallback = 0;

function nextIndex() {
  try {
    const value = Number(localStorage.getItem(key));
    if (Number.isInteger(value) && value >= 0 && value < quotes.length)
      return value;
  } catch {
    // Some private browsers disable storage.
  }
  return fallback;
}

function freshVisit(routeKey) {
  if (visited || routeKey !== "default") return false;
  const navigation = performance.getEntriesByType("navigation")[0];
  if (navigation && navigation.type !== "navigate") return false;
  try {
    return !sessionStorage.getItem(seenKey);
  } catch {
    return true;
  }
}

export default function HomeIntro() {
  const location = useLocation();
  const [autoplay] = useState(() => freshVisit(location.key));
  const dialog = useRef(null);
  const [index, setIndex] = useState(nextIndex);
  const [run, setRun] = useState(0);

  function replay() {
    setIndex(nextIndex());
    setRun((r) => r + 1);
  }

  useLayoutEffect(() => {
    const el = dialog.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    visited = true;
    try {
      sessionStorage.setItem(seenKey, "1");
    } catch {}
    if (!run && (!autoplay || motion.matches)) return;
    if (typeof el.showModal !== "function") return;
    el.showModal();
    fallback = (index + 1) % quotes.length;
    try {
      localStorage.setItem(key, String(fallback));
    } catch {}
    const close = () => el.close();
    window.addEventListener("pagehide", close);
    const timer = motion.matches ? null : window.setTimeout(close, duration);
    motion.addEventListener("change", close);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("pagehide", close);
      motion.removeEventListener("change", close);
      el.close();
    };
  }, [autoplay, index, run]);

  return (
    <>
      <button className="quote-next" aria-label="Next quote" onClick={replay}>
        .
      </button>
      {createPortal(
        <dialog
          ref={dialog}
          className="home-intro"
          aria-labelledby="opening-line"
          style={{ "--duration": duration + "ms" }}
          onClick={() => dialog.current.close()}
        >
          <div className="opening-stage" key={run}>
            <div className="opening-mark" aria-hidden="true">
              <svg
                viewBox="0 0 84 76"
                width="84"
                fill="none"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinejoin="round"
                strokeLinecap="round"
              >
                <rect x="6" y="5" width="72" height="52" rx="9" />
                <path d="M33 58v10m18-10v10M24 69h36" />
                <path className="prompt-chevron" d="m26 21 10 10-10 10" />
                <path className="prompt-caret" d="M44 41h14" />
              </svg>
            </div>
            <div className="opening-label">
              Dulla Manoj Reddy <span>/</span> Developer notes
            </div>
            <blockquote id="opening-line">
              {quotes[index][0]} <em>{quotes[index][1]}</em>
            </blockquote>
            <div className="opening-progress" aria-hidden="true" />
            <button className="intro-skip" type="button">
              Skip intro <FiArrowRight />
            </button>
          </div>
        </dialog>,
        document.body,
      )}
    </>
  );
}
