import TiltButton from "./TiltButton";
import { Link } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import { FiArrowLeft, FiArrowRight, FiArrowUpRight } from "react-icons/fi";
export default function Workstation({ projects }) {
  const ref = useRef(),
    device = useRef(),
    [index, set] = useState(0),
    [live, ready] = useState(false);
  const total = projects.length + 1;
  useEffect(() => {
    let active = true;
    import("./workstation")
      .then(({ mount }) => {
        if (
          !active ||
          !ref.current.getContext("webgl2", { alpha: true, antialias: true })
        )
          return;
        device.current = mount(ref.current, () => set((i) => (i + 1) % total));
        ready(true);
      })
      .catch(() => ready(false));
    return () => {
      active = false;
      device.current?.dispose();
      device.current = null;
    };
  }, [total]);
  useEffect(() => {
    if (device.current && (index || live)) device.current.show(index);
  }, [index, live]);
  const project = projects[index - 1];
  return (
    <div className="art">
      <div className="artboard">
        {live && <TiltButton view={device} />}
        <i className="spark" />
        <i className="spark small" />
        <canvas
          ref={ref}
          className={live ? "live" : ""}
          tabIndex={live ? 0 : -1}
          role={live ? "button" : "img"}
          aria-label={
            live
              ? "Retro computer. Drag to rotate or press Enter to change project"
              : "Retro computer"
          }
          style={{
            "--fallback":
              "url(" + process.env.PUBLIC_URL + "/workstation.webp)",
          }}
        />
      </div>
      <div className="artControls">
        <button
          aria-label="Previous project"
          onClick={() => set((index + total - 1) % total)}
        >
          <FiArrowLeft />
        </button>
        <span aria-live="polite">
          {project ? (
            <Link to={"/projects?item=" + index}>
              {project.title.split(" - ")[0]} <FiArrowUpRight />
            </Link>
          ) : live ? (
            "Drag to rotate · Tap to explore"
          ) : (
            "Explore projects"
          )}
        </span>
        <button
          aria-label="Next project"
          onClick={() => set((index + 1) % total)}
        >
          <FiArrowRight />
        </button>
      </div>
    </div>
  );
}
