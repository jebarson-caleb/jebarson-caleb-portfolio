import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import profileCutout from "./assets/profile-cutout.png";
import faceEmotionOne from "./assets/face-emotion-1.jpg";
import faceEmotionTwo from "./assets/face-emotion-2.jpg";
import faceEmotionThree from "./assets/face-emotion-3.jpg";
import hexacopterOne from "./assets/hexacopter-1.jpg";
import hexacopterTwo from "./assets/hexacopter-2.jpg";
import codelabDashboardPreview from "./assets/codelab-dashboard-preview.mp4";
import voabtDemoFast from "./assets/voabt-demo-fast.mp4";

type Project = {
  number: string;
  title: string;
  eyebrow: string;
  description: string;
  services: string[];
  metric: string;
  metricLabel: string;
  video?: string;
  images?: string[];
  href: string;
  accent: string;
};

const projects: Project[] = [
  {
    number: "01",
    title: "CodeLab",
    eyebrow: "Academic evaluation platform",
    description:
      "A full-stack learning platform that combines coding practice, automated evaluation, classroom management, and outcome-ready reporting.",
    services: ["Product", "Full-stack", "Systems"],
    metric: "1,000+",
    metricLabel: "active learners supported",
    video: codelabDashboardPreview,
    href: "https://codelab.612151820.xyz/",
    accent: "#ff4d20",
  },
  {
    number: "02",
    title: "VOABT",
    eyebrow: "Voice-activated cartesian bot",
    description:
      "An assistive robotics system that turns natural speech into handwriting through Whisper AI, Python control software, and custom motion hardware.",
    services: ["Python", "Whisper AI", "Hardware"],
    metric: "Voice →",
    metricLabel: "precise physical movement",
    video: voabtDemoFast,
    href: "https://github.com/jebarson-caleb",
    accent: "#d7ff3f",
  },
  {
    number: "03",
    title: "Hexacopter",
    eyebrow: "Swarm automation platform",
    description:
      "A custom aerial robotics program built around hexacopter and quadcopter platforms for coordinated-flight experiments and rapid prototyping.",
    services: ["Flight systems", "Swarm tech", "R&D"],
    metric: "06",
    metricLabel: "motors, one control system",
    images: [hexacopterOne, hexacopterTwo],
    href: "https://github.com/jebarson-caleb",
    accent: "#5a7dff",
  },
  {
    number: "04",
    title: "Emotion AI",
    eyebrow: "Real-time computer vision",
    description:
      "A live facial-analysis system that detects, tracks, and classifies human emotion from video using deep-learning computer vision.",
    services: ["AI / ML", "Vision", "Python"],
    metric: "LIVE",
    metricLabel: "frame-by-frame inference",
    images: [faceEmotionOne, faceEmotionTwo, faceEmotionThree],
    href: "https://github.com/jebarson-caleb",
    accent: "#ff3f98",
  },
];

function Clock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => {
      setTime(
        new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date()),
      );
    };

    update();
    const timer = window.setInterval(update, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  return <span>TIRUPUR {time} IST</span>;
}

function Preloader({ onComplete }: { onComplete: () => void }) {
  useEffect(() => {
    const timer = window.setTimeout(onComplete, 1800);
    return () => window.clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="preloader"
      exit={{ y: "-100%" }}
      transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="preloader__top micro">
        <span>JEBARSON CALEB®</span>
        <span>PORTFOLIO / 2026</span>
      </div>
      <div className="preloader__mark" aria-hidden="true">
        <motion.span
          initial={{ y: "110%", rotate: 4 }}
          animate={{ y: 0, rotate: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          J
        </motion.span>
        <motion.em
          initial={{ y: "110%", rotate: -4 }}
          animate={{ y: 0, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          C
        </motion.em>
      </div>
      <div className="preloader__track">
        <motion.span
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.45, ease: [0.65, 0, 0.35, 1] }}
        />
      </div>
    </motion.div>
  );
}

function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 700, damping: 45, mass: 0.25 });
  const springY = useSpring(y, { stiffness: 700, damping: 45, mass: 0.25 });
  const [active, setActive] = useState(false);

  useEffect(() => {
    const move = (event: MouseEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
    };
    const over = (event: MouseEvent) => {
      setActive(Boolean((event.target as HTMLElement).closest("a, button, [data-cursor]")));
    };

    window.addEventListener("mousemove", move);
    document.addEventListener("mouseover", over);
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", over);
    };
  }, [x, y]);

  return (
    <motion.div
      className={`cursor ${active ? "is-active" : ""}`}
      style={{ left: springX, top: springY }}
      aria-hidden="true"
    >
      <span />
    </motion.div>
  );
}

function LetterReveal({ text, serifFrom = -1 }: { text: string; serifFrom?: number }) {
  return (
    <span className="letter-reveal" aria-label={text}>
      {Array.from(text).map((letter, index) => (
        <motion.span
          key={`${letter}-${index}`}
          aria-hidden="true"
          className={index >= serifFrom && serifFrom >= 0 ? "serif italic" : ""}
          initial={{ y: "115%", rotate: index >= serifFrom && serifFrom >= 0 ? 3 : 0 }}
          animate={{ y: 0, rotate: 0 }}
          transition={{ duration: 0.9, delay: 0.55 + index * 0.022, ease: [0.22, 1, 0.36, 1] }}
        >
          {letter === " " ? "\u00A0" : letter}
        </motion.span>
      ))}
    </span>
  );
}

function Nav() {
  return (
    <nav className="nav micro" aria-label="Primary navigation">
      <a href="#home" className="nav__identity" aria-label="Jebarson Caleb — home">
        <span>Jebarson</span>
        <span>Caleb</span>
      </a>
      <div className="nav__socials">
        <a href="https://github.com/jebarson-caleb" target="_blank" rel="noreferrer">
          GITHUB
        </a>
        <i>/</i>
        <a href="https://www.linkedin.com/in/jebarson-caleb/" target="_blank" rel="noreferrer">
          LINKEDIN
        </a>
      </div>
      <div className="nav__clock">
        <Clock />
      </div>
      <div className="nav__links">
        <a href="#home">HOME</a>
        <a href="#work">WORK</a>
        <a href="#info">INFO</a>
        <a href="#contact">CONTACT</a>
      </div>
    </nav>
  );
}

function EdgeMarks() {
  return (
    <div className="edge-marks" aria-hidden="true">
      <div className="edge-mark edge-mark--left">J</div>
      <div className="edge-mark edge-mark--right">C</div>
    </div>
  );
}

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const visualScale = useTransform(scrollYProgress, [0, 1], [1, 1.22]);
  const visualY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const visualOpacity = useTransform(scrollYProgress, [0, 0.72, 1], [0.78, 0.42, 0]);
  const titleY = useTransform(scrollYProgress, [0, 1], ["0%", "-26%"]);

  return (
    <section className="hero" id="home" ref={ref}>
      <motion.div
        className="hero__visual"
        style={{ scale: visualScale, y: visualY, opacity: visualOpacity }}
        aria-hidden="true"
      >
        <div className="hero__halo hero__halo--one" />
        <div className="hero__halo hero__halo--two" />
        <div className="hero__glass">
          <span className="hero__glass-letter">J</span>
          <span className="hero__glass-ring">C</span>
        </div>
        <motion.img
          src={profileCutout}
          alt=""
          animate={{ y: [0, -10, 0], rotate: [-0.6, 0.6, -0.6] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="hero__scan" />
      </motion.div>

      <p className="hero__statement">
        A <em>creative engineer</em> for products and systems
        <br />
        that are built to move forward.
      </p>

      <motion.div className="hero__masthead" style={{ y: titleY }}>
        <h1>
          <LetterReveal text="Jebarson" />
          <LetterReveal text="Caleb D" serifFrom={0} />
        </h1>
        <div className="hero__meta micro">
          <Clock />
          <span>SOFTWARE / SYSTEMS / AI</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </motion.div>
    </section>
  );
}

function About() {
  return (
    <section className="about" id="info">
      <div className="about__headline">
        <motion.h2
          initial={{ opacity: 0, filter: "blur(14px)", y: 70 }}
          whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
        >
          I build <em>intelligent products</em> that connect ambitious ideas to
          <span> useful, real-world systems.</span>
        </motion.h2>
      </div>

      <div className="about__grid">
        <motion.figure className="about__portrait">
          <div className="about__portrait-bg" />
          <img src={profileCutout} alt="Jebarson Caleb" />
          <figcaption className="micro">JEBARSON CALEB / TIRUPUR, INDIA</figcaption>
        </motion.figure>

        <div className="about__label micro">(INFO)</div>
        <motion.div
          className="about__copy"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <p>
            My name is Jebarson. I’m a software engineer and product builder working across full-stack
            platforms, embedded systems, AI, and robotics.
          </p>
          <p>
            I like the difficult middle: where an ambitious concept has to become dependable code,
            tangible hardware, and an experience people can actually use.
          </p>
          <a className="text-link" href="mailto:jebarsoncalebd@gmail.com">
            Start a conversation <ArrowUpRight size={14} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

function FolioIntro() {
  return (
    <section className="folio-intro" id="work">
      <div className="folio-intro__label micro">(JC®_FOLIO)</div>
      <motion.div
        className="folio-intro__version"
        initial={{ opacity: 0, y: 110 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      >
        V1.0
      </motion.div>
      <div className="folio-intro__footer micro">
        <span>SELECTED WORK / 2024—2026</span>
        <span>FULL-STACK · EMBEDDED · AI</span>
      </div>
    </section>
  );
}

function ProjectMedia({ project }: { project: Project }) {
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    if (!project.images || project.images.length < 2) return;
    const timer = window.setInterval(
      () => setActiveImage((current) => (current + 1) % project.images!.length),
      2300,
    );
    return () => window.clearInterval(timer);
  }, [project.images]);

  if (project.video) {
    return (
      <video src={project.video} muted loop autoPlay playsInline preload="metadata" aria-label={`${project.title} preview`} />
    );
  }

  return (
    <AnimatePresence mode="sync">
      <motion.img
        key={project.images?.[activeImage]}
        src={project.images?.[activeImage]}
        alt={`${project.title} project view ${activeImage + 1}`}
        initial={{ opacity: 0, scale: 1.07, filter: "blur(12px)" }}
        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
        exit={{ opacity: 0, scale: 0.96, filter: "blur(10px)" }}
        transition={{ duration: 0.65 }}
      />
    </AnimatePresence>
  );
}

function ProjectStage({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 80, damping: 24, mass: 0.45 });
  const mediaScale = useTransform(smooth, [0, 0.16, 0.58, 0.82, 1], [0.48, 0.6, 0.82, 1.28, 1.48]);
  const mediaRotate = useTransform(smooth, [0, 0.2, 0.75], [index % 2 === 0 ? -5 : 5, 0, 0]);
  const mediaY = useTransform(smooth, [0, 0.3, 1], ["18%", "0%", "0%"]);
  const introOpacity = useTransform(smooth, [0, 0.12, 0.32], [1, 1, 0]);
  const detailsOpacity = useTransform(smooth, [0.45, 0.64, 1], [0, 1, 1]);
  const detailsY = useTransform(smooth, [0.45, 0.67], [45, 0]);
  const counterY = useTransform(smooth, [0.55, 1], ["90%", "52%"]);
  const counterOpacity = useTransform(smooth, [0.55, 0.78, 1], [0, 0.75, 1]);
  const thumbnailOpacity = useTransform(smooth, [0.62, 0.76, 1], [0, 1, 1]);
  const thumbnailX = useTransform(smooth, [0.62, 0.8], [70, 0]);

  return (
    <section className="project-stage" ref={ref} style={{ "--accent": project.accent } as CSSProperties}>
      <div className="project-stage__sticky">
        <motion.div className="project-stage__intro" style={{ opacity: introOpacity }}>
          <span className="project-stage__eyebrow micro">{project.eyebrow}</span>
          <h3>{project.title}</h3>
          <span className="project-stage__number micro">PROJECT {project.number} / 04</span>
        </motion.div>

        <motion.div
          className="project-stage__media"
          style={{ scale: mediaScale, rotate: mediaRotate, y: mediaY }}
          data-cursor
        >
          <ProjectMedia project={project} />
          <div className="project-stage__media-wash" />
          <div className="project-stage__media-index micro">{project.number}</div>
        </motion.div>

        <motion.div
          className="project-stage__details"
          style={{ opacity: detailsOpacity, y: detailsY }}
        >
          <div>
            <span className="micro">© {project.title}</span>
            <p>{project.description}</p>
          </div>
          <div className="project-stage__services micro">
            {project.services.map((service) => (
              <span key={service}>{service}</span>
            ))}
          </div>
          <a href={project.href} target="_blank" rel="noreferrer" className="project-stage__link">
            VIEW PROJECT <ArrowUpRight size={15} />
          </a>
        </motion.div>

        <motion.a
          className="project-stage__thumbnail"
          href={project.href}
          target="_blank"
          rel="noreferrer"
          style={{ opacity: thumbnailOpacity, x: thumbnailX }}
          aria-label={`Open ${project.title}`}
        >
          <ProjectMedia project={project} />
          <span className="micro">CASE STUDY ↗</span>
        </motion.a>

        <motion.div
          className="project-stage__metric"
          style={{ opacity: counterOpacity, y: counterY }}
          aria-hidden="true"
        >
          <strong>{project.metric}</strong>
          <span className="micro">{project.metricLabel}</span>
        </motion.div>
      </div>
    </section>
  );
}

function Metrics() {
  const metrics = [
    ["9.55", "CGPA / KITS"],
    ["40%", "API RESPONSE IMPROVEMENT"],
    ["1K+", "USERS SUPPORTED"],
    ["15+", "CRITICAL BUGS RESOLVED"],
  ];

  return (
    <section className="metrics">
      <div className="metrics__heading">
        <span className="micro">(PROOF IN THE SYSTEM)</span>
        <h2>
          Numbers that sit behind
          <br />
          <em>the work.</em>
        </h2>
      </div>
      <div className="metrics__grid">
        {metrics.map(([value, label], index) => (
          <motion.div
            key={label}
            className="metric"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, delay: index * 0.08 }}
          >
            <strong>{value}</strong>
            <span className="micro">{label}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer__top micro">
        <span>HAVE A PROJECT IN MIND?</span>
        <span>AVAILABLE FOR SELECT COLLABORATIONS</span>
      </div>

      <a className="footer__cta" href="mailto:jebarsoncalebd@gmail.com">
        <span>Let’s build</span>
        <em>what’s next.</em>
        <ArrowUpRight />
      </a>

      <div className="footer__details">
        <p>
          Software engineer, product builder, and creative technologist working from Tirupur, India.
        </p>
        <div className="footer__links">
          <a href="mailto:jebarsoncalebd@gmail.com">
            <Mail size={16} /> EMAIL
          </a>
          <a href="https://www.linkedin.com/in/jebarson-caleb/" target="_blank" rel="noreferrer">
            <Linkedin size={16} /> LINKEDIN
          </a>
          <a href="https://github.com/jebarson-caleb" target="_blank" rel="noreferrer">
            <Github size={16} /> GITHUB
          </a>
        </div>
      </div>

      <div className="footer__bottom micro">
        <span>© {new Date().getFullYear()} JEBARSON CALEB D.</span>
        <a href="#home">BACK TO TOP ↑</a>
      </div>
    </footer>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 160, damping: 35, mass: 0.25 });

  useEffect(() => {
    document.body.style.overflow = loading ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [loading]);

  return (
    <>
      <AnimatePresence>{loading ? <Preloader onComplete={() => setLoading(false)} /> : null}</AnimatePresence>
      <motion.div className="progress" style={{ scaleX: progress }} />
      <Cursor />
      <Nav />
      <EdgeMarks />
      <main>
        <Hero />
        <About />
        <FolioIntro />
        {projects.map((project, index) => (
          <ProjectStage key={project.number} project={project} index={index} />
        ))}
        <Metrics />
      </main>
      <Footer />
      <div className="noise" aria-hidden="true" />
    </>
  );
}
