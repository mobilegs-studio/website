"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";

/**
 * Setgrid device mock-ups, drawn in CSS (see setgrid.css, ".sg-dev" and ".sg-duo"):
 * iPhone 18 Pro, Galaxy S26 Ultra and the folding iPhone Duo. Every size is in
 * container units, so a device scales with whatever width its wrapper gets.
 * Rules for using them: docs/SETGRID-PLAYBOOK.md, section 8.
 */

type PhoneModel = "iphone" | "galaxy";

type PhoneProps = {
  model: PhoneModel;
  /** One screenshot, or several to cycle through. */
  shots: string[];
  alt: string;
  priority?: boolean;
  /** Milliseconds per screenshot when there are several. */
  interval?: number;
  className?: string;
};

function StatusIcons() {
  return (
    <svg viewBox="0 0 66 14" className="sg-dev-icons" aria-hidden="true">
      <rect x="0" y="9" width="3" height="4" rx="1" />
      <rect x="5" y="6.5" width="3" height="6.5" rx="1" />
      <rect x="10" y="4" width="3" height="9" rx="1" />
      <rect x="15" y="1" width="3" height="12" rx="1" />
      <path d="M31 4.2a9.6 9.6 0 0 1 6.8 2.8l1.3-1.4a11.5 11.5 0 0 0-16.2 0l1.3 1.4A9.6 9.6 0 0 1 31 4.2Zm0 3.6c1.6 0 3 .6 4.1 1.7l1.3-1.4a7.7 7.7 0 0 0-10.8 0l1.3 1.4A5.8 5.8 0 0 1 31 7.8Zm0 3.4-1.9 2 1.9 1.9 1.9-1.9-1.9-2Z" transform="translate(0 -1.5)" />
      <rect x="44.5" y="1.5" width="18" height="11" rx="3.4" fill="none" stroke="currentColor" strokeOpacity="0.45" />
      <rect x="46" y="3" width="13" height="8" rx="2.2" />
      <rect x="63.6" y="5" width="1.6" height="4" rx="0.8" fillOpacity="0.5" />
    </svg>
  );
}

/** Shows one screenshot, or fades through several. */
function Shots({
  shots,
  alt,
  priority,
  interval = 3200,
}: Pick<PhoneProps, "shots" | "alt" | "priority" | "interval">) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (reduce || !inView || shots.length < 2) return;
    const id = setInterval(
      () => setActive((i) => (i + 1) % shots.length),
      interval
    );
    return () => clearInterval(id);
  }, [reduce, inView, shots.length, interval]);

  return (
    <div ref={ref} className="sg-dev-shots">
      {shots.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt={i === 0 ? alt : ""}
          width={800}
          height={1422}
          priority={priority && i === 0}
          loading={priority && i === 0 ? undefined : "lazy"}
          sizes="(min-width: 768px) 280px, 46vw"
          className="sg-dev-shot"
          style={{ opacity: i === active ? 1 : 0 }}
        />
      ))}
    </div>
  );
}

/** iPhone 18 Pro or Galaxy S26 Ultra with a Setgrid screenshot on screen. */
export function SetgridPhone({ model, className, ...shots }: PhoneProps) {
  return (
    <div className={`sg-dev sg-dev-${model} ${className ?? ""}`}>
      <div className="sg-dev-body">
        {model === "iphone" ? (
          <>
            <span className="sg-dev-key sg-dev-key-l" style={{ top: "17%", height: "3.4%" }} />
            <span className="sg-dev-key sg-dev-key-l" style={{ top: "24%", height: "6%" }} />
            <span className="sg-dev-key sg-dev-key-l" style={{ top: "32%", height: "6%" }} />
            <span className="sg-dev-key sg-dev-key-r" style={{ top: "27%", height: "9.5%" }} />
            <span className="sg-dev-key sg-dev-key-r sg-dev-key-flat" style={{ top: "57%", height: "5.5%" }} />
          </>
        ) : (
          <>
            <span className="sg-dev-key sg-dev-key-r" style={{ top: "20%", height: "11%" }} />
            <span className="sg-dev-key sg-dev-key-r" style={{ top: "35%", height: "6%" }} />
          </>
        )}
        <div className="sg-dev-bezel">
          <div className="sg-dev-screen">
            <div className="sg-dev-status">
              <span className="sg-dev-time">
                {model === "iphone" ? "9:41" : "12:45"}
              </span>
              <span className="sg-dev-cam" />
              <StatusIcons />
            </div>
            <Shots {...shots} />
            <div className="sg-dev-home">
              <span />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

type DuoProps = {
  /** Screenshot on the cover screen and on the left half when open. */
  left: string;
  /** Screenshot on the right half when open. */
  right: string;
  alt: string;
  className?: string;
};

function DuoPane({ src, alt }: { src: string; alt: string }) {
  return (
    <Image
      src={src}
      alt={alt}
      width={800}
      height={1422}
      loading="lazy"
      sizes="(min-width: 768px) 300px, 45vw"
      className="sg-duo-shot"
    />
  );
}

/**
 * iPhone Duo. Starts closed (cover screen), unfolds to the inner display with
 * two screens side by side, holds, and folds again. Still and open when the
 * visitor asked for reduced motion.
 */
export function SetgridDuo({ left, right, alt, className }: DuoProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  // 180 = closed, 0 = open flat.
  const fold = useMotionValue(reduce ? 0 : 180);
  // A closed Duo only covers the right half, so slide it to the middle.
  const x = useTransform(fold, [0, 180], ["0%", "-25%"]);

  useEffect(() => {
    if (reduce) {
      fold.set(0);
      return;
    }
    if (!inView) return;
    const controls = animate(fold, [180, 0, 0, 180, 180], {
      duration: 9,
      times: [0, 0.2, 0.72, 0.9, 1],
      ease: "easeInOut",
      repeat: Infinity,
      delay: 0.6,
    });
    return () => controls.stop();
  }, [reduce, inView, fold]);

  return (
    <div ref={ref} className={`sg-duo ${className ?? ""}`}>
      <motion.div className="sg-duo-stage" style={{ x }}>
        <div className="sg-duo-half sg-duo-right">
          <div className="sg-duo-pane">
            <DuoPane src={right} alt="" />
          </div>
        </div>

        <motion.div
          className="sg-duo-flap"
          style={{ rotateY: fold, originX: 1, transformStyle: "preserve-3d" }}
        >
          <div className="sg-duo-face sg-duo-half sg-duo-left">
            <div className="sg-duo-pane">
              <DuoPane src={left} alt={alt} />
            </div>
          </div>
          <div className="sg-duo-face sg-duo-cover">
            <div className="sg-duo-cover-screen">
              <div className="sg-duo-cover-status">
                <span className="sg-duo-cover-cam" />
              </div>
              <DuoPane src={left} alt="" />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

type FloatProps = {
  children: React.ReactNode;
  className?: string;
  /** Seconds before the device rises in. */
  delay?: number;
  /** Starting tilt in degrees; it settles to `rest`. */
  tilt?: number;
  rest?: number;
  /** Slow up-and-down drift after it has landed. */
  drift?: boolean;
};

/** Lets a device rise in once when it scrolls into view, then drift slowly. */
export function SetgridFloat({
  children,
  className,
  delay = 0,
  tilt = 0,
  rest = 0,
  drift = true,
}: FloatProps) {
  const reduce = useReducedMotion();

  if (reduce) {
    return (
      <div className={className} style={{ transform: `rotate(${rest}deg)` }}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 56, rotate: tilt }}
      whileInView={{ opacity: 1, y: 0, rotate: rest }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        animate={drift ? { y: [0, -9, 0] } : undefined}
        transition={{
          duration: 6.5,
          delay: delay + 1,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
