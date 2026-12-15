import { useEffect, useState } from "react";
import { FiSmartphone } from "react-icons/fi";

export default function TiltButton({ view }) {
  const [status, setStatus] = useState("off");
  const supported =
    typeof window.DeviceOrientationEvent !== "undefined" &&
    navigator.maxTouchPoints > 0;
  useEffect(() => {
    if (status !== "on") return;
    let base;
    const timeout = setTimeout(() => {
      if (!base) setStatus("unavailable");
    }, 3200);
    function move(e) {
      if (e.beta == null || e.gamma == null) return;
      if (!base) base = e;
      const angle = ((window.screen.orientation?.angle || 0) * Math.PI) / 180;
      const dx = e.gamma - base.gamma,
        dy = e.beta - base.beta;
      const clamp = (v) => Math.min(0.42, Math.max(-0.42, v * 0.016));
      view.current?.tilt(
        clamp(dx * Math.cos(angle) + dy * Math.sin(angle)),
        clamp(dy * Math.cos(angle) - dx * Math.sin(angle)),
      );
    }
    window.addEventListener("deviceorientation", move);
    return () => {
      clearTimeout(timeout);
      window.removeEventListener("deviceorientation", move);
      view.current?.tilt(0, 0);
    };
  }, [view, status]);
  if (!supported) return null;
  async function toggle() {
    if (status === "on") {
      setStatus("off");
      return;
    }
    try {
      const sensor = window.DeviceOrientationEvent;
      if (
        sensor.requestPermission &&
        (await sensor.requestPermission()) !== "granted"
      ) {
        setStatus("unavailable");
        return;
      }
      setStatus("on");
    } catch {
      setStatus("unavailable");
    }
  }
  return (
    <button className="tilt" aria-pressed={status === "on"} onClick={toggle}>
      <FiSmartphone />
      {status === "unavailable"
        ? "Tilt unavailable"
        : status === "on"
          ? "Tilt on"
          : "Enable tilt"}
    </button>
  );
}
