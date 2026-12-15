import { useEffect, useRef, useState } from "react";
import { FiPause, FiPlay, FiMove } from "react-icons/fi";
export default function Sculpture() {
  const canvas = useRef(null),
    instance = useRef(null);
  const [ready, setReady] = useState(false);
  const motion = useRef(
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [playing, setPlaying] = useState(motion.current);
  useEffect(() => {
    let active = true;
    import("./sculpture")
      .then(({ mount }) => {
        if (
          !active ||
          !canvas.current.getContext("webgl2", { alpha: true, antialias: true })
        )
          return;
        instance.current = mount(canvas.current, motion);
        setReady(true);
      })
      .catch(() => setReady(false));
    return () => {
      active = false;
      instance.current?.dispose();
    };
  }, []);
  return (
    <div className="art">
      <div className="artboard">
        <i className="orbit" />
        <i className="spark" />
        <i className="spark small" />
        <canvas
          style={{
            "--fallback": "url(" + process.env.PUBLIC_URL + "/knot.webp)",
          }}
          ref={canvas}
          className={ready ? "live" : ""}
          tabIndex={ready ? 0 : -1}
          role="img"
          aria-label="Iridescent trefoil. Drag or use arrow keys to rotate."
        />
      </div>
      {ready && (
        <div className="artControls">
          <FiMove /> Drag to rotate
          <button
            aria-label={playing ? "Pause animation" : "Play animation"}
            onClick={() => {
              motion.current = !playing;
              setPlaying(!playing);
              instance.current.request();
            }}
          >
            {playing ? <FiPause /> : <FiPlay />}
          </button>
        </div>
      )}
    </div>
  );
}
