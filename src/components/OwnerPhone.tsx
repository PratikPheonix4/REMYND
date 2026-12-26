import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import "./owner-phone.css";

// Phone design size: 393x852 screen + 12px bezel on each side.
const PW = 417;
const PH = 876;
const CALLOUTS = [
  "Summary at a glance",
  "WhatsApp with the message already typed",
  "Add walk-ins in seconds",
  "Attendance dashboard",
  "Approve sign-ups before they count",
];

export function OwnerPhone() {
  const track = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [scale, setScale] = useState(1);
  const [front, setFront] = useState(false); // only ONE face is visible at a time (no 3D depth sorting)
  const [ready, setReady] = useState(false); // the demo is tappable once the phone faces front

  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 110, damping: 26, mass: 0.5 });
  const rot = useTransform(p, [0, 0.6], [180, 0]);
  const rotX = useTransform(p, [0, 0.6], [8, 0]);
  const rise = useTransform(p, [0, 0.6], [90, 0]);
  const grow = useTransform(p, [0, 0.6], [0.86, 1]);
  const floor = useTransform(p, [0.2, 0.6], [0, 1]);
  const callout = useTransform(p, [0.4, 0.62], [0, 1]);

  useMotionValueEvent(rot, "change", (v) => {
    setFront(v <= 90);
    setReady(v <= 9);
  });
  useEffect(() => {
    if (reduce) {
      setFront(true);
      setReady(true);
    }
  }, [reduce]);
  useEffect(() => {
    const fit = () => setScale(Math.max(0.3, Math.min(1, (window.innerHeight - 140) / PH, (window.innerWidth - 32) / PW)));
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  const motionStyle = reduce ? undefined : { rotateY: rot, rotateX: rotX, y: rise, scale: grow };
  const list = (items: string[], cls: string) => (
    <motion.ul className={"op-callouts " + cls} style={cls === "op-m" || reduce ? undefined : { opacity: callout }}>
      {items.map((t) => <li key={t}>{t}</li>)}
    </motion.ul>
  );

  return (
    <section id="owner-app" className="op" aria-labelledby="op-h">
      <div className="op-head">
        <p className="op-eyebrow">OWNER APP</p>
        <h2 id="op-h">Your whole gym in your pocket</h2>
        <p>Everything an owner needs each day, in one app. Scroll and try the demo below. It is the real app running on sample data.</p>
      </div>
      <div ref={track} className="op-track">
        <div className="op-stage">
          {list(CALLOUTS.slice(0, 3), "op-l")}
          <div className="op-persp" style={{ width: PW * scale, height: PH * scale }}>
            <motion.div className="op-rot" style={motionStyle}>
              <div className="op-scaled" style={{ transform: `scale(${scale})` }}>
                <div className="op-phone" style={{ visibility: front ? "visible" : "hidden" }}>
                  <div className="op-screen">
                    <iframe
                      src="/owner-demo.html"
                      title="REMYND owner app demo (sample data)"
                      sandbox="allow-scripts allow-same-origin"
                      loading="eager"
                      tabIndex={ready ? 0 : -1}
                      style={{ pointerEvents: ready ? "auto" : "none" }}
                    />
                  </div>
                  <i className="op-island" />
                  <i className="op-home" />
                  <b className="op-sb a" /><b className="op-sb v1" /><b className="op-sb v2" /><b className="op-sb p" />
                </div>
                <div className="op-back" style={{ visibility: front ? "hidden" : "visible" }} aria-hidden="true">
                  <div className="op-cam"><i className="op-lens l1" /><i className="op-lens l2" /><i className="op-lens l3" /><i className="op-flash" /></div>
                  <span className="op-mark">REMYND</span>
                </div>
              </div>
            </motion.div>
            <motion.div className="op-floor" style={{ opacity: reduce ? 1 : floor }} aria-hidden="true" />
          </div>
          {list(CALLOUTS.slice(3), "op-r")}
        </div>
      </div>
      {list(CALLOUTS, "op-m")}
      <p className="op-cap">Demo with sample data. Nothing here is real.</p>
    </section>
  );
}

export default OwnerPhone;
