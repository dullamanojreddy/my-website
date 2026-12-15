import { gallery } from "../data/gallery";
import { useEffect, useRef, useState } from "react";
import TiltButton from "./TiltButton";
import { FiBox } from "react-icons/fi";
export default function ProjectArt({ project }) {
  const ref = useRef(),
    instance = useRef(),
    [live, ready] = useState(false);
  useEffect(() => {
    let active = true;
    import("./projectScene")
      .then(({ mountProject }) => {
        if (
          !active ||
          !ref.current.getContext("webgl2", { alpha: true, antialias: true })
        )
          return;
        instance.current = mountProject(
          ref.current,
          project.title.split(" ")[0],
          project.tint,
        );
        ready(true);
      })
      .catch(() => ready(false));
    return () => {
      active = false;
      instance.current?.dispose();
      instance.current = null;
    };
  }, [project]);
  return (
    <div className="project-art">
      {!live &&
        (gallery.includes(project) ? (
          <img
            alt=""
            src={
              process.env.PUBLIC_URL +
              "/models/art" +
              gallery.indexOf(project) +
              ".webp"
            }
          />
        ) : (
          <FiBox aria-hidden="true" />
        ))}
      <canvas
        className={live ? "live" : ""}
        ref={ref}
        role="img"
        tabIndex={live ? 0 : -1}
        aria-label={project.model + ". Drag or use arrow keys to rotate."}
      />
      {live && (
        <>
          <small>Drag to rotate</small>
          <TiltButton view={instance} />
        </>
      )}
    </div>
  );
}
