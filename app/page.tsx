"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const GH = "https://github.com/mohtadaayesha";
const LI = "https://www.linkedin.com/in/mohtada-ayesha-aalim-chowdhury-561a38216/";

const projects = [
  {
    number: "01",
    name: "SkyRoute",
    category: "FULL-STACK PRODUCT",
    tag: "Flight reservation platform",
    art: "route",
    accent: "#c9ff43",
    description:
      "A full-stack flight reservation platform that connects flight discovery with booking management. Travelers can search by route and date, review fares and seat availability, reserve flights, and manage their bookings. An admin dashboard handles flight operations and user records.",
    details: ["Flight search & seat availability", "Reservation history and cancellation", "Role-based admin dashboard"],
    stack: ["React", "TypeScript", "Node.js", "Express", "MongoDB", "JWT"],
    href: `${GH}/SkyRoute`,
  },
  {
    number: "02",
    name: "YumBite",
    category: "WEB APPLICATION",
    tag: "Food ordering & delivery",
    art: "food",
    accent: "#ff9b70",
    description:
      "A food ordering experience built around the complete customer journey: discover menus, explore categories, search for dishes, add items to a cart, and place orders. A separate admin area gives operators a place to manage food items, restaurants, menus, and incoming orders.",
    details: ["Menu discovery and food filtering", "Cart, checkout and order tracking", "Admin tools for menu and order management"],
    stack: ["PHP", "MySQL", "JavaScript", "HTML", "CSS"],
    href: `${GH}/YumBite`,
  },
  {
    number: "03",
    name: "Critix",
    category: "NLP / MACHINE LEARNING",
    tag: "Movie review intelligence",
    art: "critix",
    accent: "#b49aff",
    description:
      "A movie-review analysis chatbot that goes beyond a simple positive-or-negative label. It predicts sentiment with a confidence score, retrieves semantically similar reviews, surfaces recurring aspects and keywords, builds a community verdict, and recommends up to five movies related to the submitted review.",
    details: ["Sentiment prediction with confidence", "Similar-review retrieval and keyword insights", "Semantic movie recommendations"],
    stack: ["Python", "NLP", "Deep Learning", "FAISS", "Gradio"],
    href: `${GH}/Critix`,
  },
  {
    number: "04",
    name: "AI Museum Management",
    category: "AI-ASSISTED SYSTEM CONCEPT",
    tag: "Smarter museum operations",
    art: "museum",
    accent: "#62d9e8",
    description:
      "An AI-assisted museum management concept focused on bringing day-to-day operations into a more organized digital workflow. The idea explores how intelligent assistance could help museum teams coordinate information, reduce repetitive administration, and make operational work easier to manage.",
    details: ["Digital-first museum workflow concept", "AI-assisted operational support", "Designed around clearer information management"],
    stack: ["AI", "System Design", "Management"],
    href: `${GH}/AI-Museum-Management-System`,
  },
  {
    number: "05",
    name: "Airline Ticketing System",
    category: "SOFTWARE PROJECT",
    tag: "Booking workflow design",
    art: "ticket",
    accent: "#ff70b8",
    description:
      "A software project centered on the core flight-ticketing journey. It frames the process as a structured application flow—from organizing flight information and capturing passenger details to managing booking records— with an emphasis on making reservation tasks easier to follow.",
    details: ["Flight-ticketing workflow", "Passenger and reservation information", "Structured booking management"],
    stack: ["Software Engineering", "Ticketing", "Reservation Flow"],
    href: `${GH}/Airline-Ticketing-System`,
  },
  {
    number: "06",
    name: "Pneumonia Detection",
    category: "COMPUTER VISION",
    tag: "Chest X-ray classification",
    art: "xray",
    accent: "#f5d45f",
    description:
      "A CNN-based image-classification notebook that separates Normal and Pneumonia chest X-ray images. The workflow includes exploratory image analysis, class-imbalance handling, model training, and evaluation with precision, recall, F1-score, ROC-AUC, and a confusion matrix—not accuracy alone.",
    details: ["Binary Normal / Pneumonia classification", "Image exploration and sample weighting", "Multi-metric model evaluation"],
    stack: ["Python", "CNN", "TensorFlow", "Jupyter", "Computer Vision"],
    note: "Educational project only — not a clinical diagnostic tool.",
    href: `${GH}/Pneumonia-Detection`,
  },
];

const skills = [
  "TypeScript", "Next.js", "React", "Python", "PHP", "Machine Learning",
  "Natural Language Processing", "Jupyter", "Git & GitHub", "MySQL",
];

const roles = ["Computer Science Student", "Web Developer", "AI & ML Explorer", "Creative Problem Solver"];

function TypedRole() {
  const [index, setIndex] = useState(0);
  const [value, setValue] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[index];
    let delay = deleting ? 34 : 72;
    let timer: ReturnType<typeof setTimeout>;

    if (!deleting && value === current) {
      delay = 1350;
      timer = setTimeout(() => setDeleting(true), delay);
    } else if (deleting && value.length === 0) {
      delay = 260;
      timer = setTimeout(() => {
        setDeleting(false);
        setIndex((previous) => (previous + 1) % roles.length);
      }, delay);
    } else {
      timer = setTimeout(() => {
        setValue(deleting ? current.slice(0, value.length - 1) : current.slice(0, value.length + 1));
      }, delay);
    }

    return () => clearTimeout(timer);
  }, [value, deleting, index]);

  return <div className="role-line"><span>{value}</span><span className="caret" aria-hidden="true" /></div>;
}

const Reveal = ({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 32 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-70px" }}
    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay }}
  >
    {children}
  </motion.div>
);

function ProjectArtwork({ type }: { type: string }) {
  if (type === "route") {
    return (
      <div className="artwork route-art" aria-hidden="true">
        <div className="route-grid" />
        <div className="route-orbit orbit-one" />
        <div className="route-orbit orbit-two" />
        <div className="route-path"><i /><i /><i /></div>
        <span className="route-label from">DAC</span><span className="route-label to">JFK</span>
        <div className="route-plane">SKY / 001</div>
      </div>
    );
  }
  if (type === "food") {
    return (
      <div className="artwork food-art" aria-hidden="true">
        <div className="food-disc disc-back" /><div className="food-disc disc-front" />
        <div className="food-ring" /><div className="food-leaf leaf-one" /><div className="food-leaf leaf-two" />
        <span className="food-word">GOOD<br />TASTE.</span>
        <span className="food-caption">MENU / 01</span>
      </div>
    );
  }
  if (type === "critix") {
    return (
      <div className="artwork critix-art" aria-hidden="true">
        <div className="critix-window"><div className="window-top"><b /><b /><b /><span>REVIEW ANALYSIS</span></div>
          <div className="sentiment-row"><span>POSITIVE</span><strong>82%</strong></div>
          <div className="sentiment-track"><i /></div>
          <div className="sentiment-row negative"><span>NEGATIVE</span><strong>18%</strong></div>
          <div className="sentiment-track negative-track"><i /></div>
          <div className="keyword-line"><em>story</em><em>acting</em><em>visuals</em></div>
        </div>
        <div className="critix-stamp">C / X</div>
      </div>
    );
  }
  if (type === "museum") {
    return (
      <div className="artwork museum-art" aria-hidden="true">
        <div className="museum-sun" /><div className="museum-building">
          <div className="museum-roof" /><div className="museum-columns"><i /><i /><i /><i /></div><div className="museum-base" />
        </div>
        <span className="museum-index">ARCHIVE<br />OF IDEAS</span><span className="museum-scan">AI / SYSTEMS</span>
      </div>
    );
  }
  if (type === "ticket") {
    return (
      <div className="artwork ticket-art" aria-hidden="true">
        <div className="ticket-card"><div className="ticket-head"><span>BOARDING PASS</span><b>05</b></div>
          <div className="ticket-route"><div><small>FROM</small><strong>CGP</strong><span>Chattogram</span></div><div className="ticket-line"><i /></div><div><small>TO</small><strong>DXB</strong><span>Dubai</span></div></div>
          <div className="ticket-foot"><span>PASSENGER / 001</span><div className="barcode"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div></div>
        </div>
        <span className="ticket-noise">BOOK / MANAGE / GO</span>
      </div>
    );
  }
  return (
    <div className="artwork xray-art" aria-hidden="true">
      <div className="xray-frame"><div className="xray-spine" /><div className="lung lung-left" /><div className="lung lung-right" /><div className="xray-rib rib-a" /><div className="xray-rib rib-b" /><div className="xray-rib rib-c" /></div>
      <div className="xray-readout"><span>IMAGE CLASSIFICATION</span><strong>NORMAL <i>↔</i> PNEUMONIA</strong><small>CNN / INFERENCE</small></div>
      <div className="xray-crosshair" />
    </div>
  );
}

export default function Home() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 28, mass: 0.25 });
  const heroRef = useRef<HTMLElement | null>(null);

  // Pointer parallax makes the contour field feel like a responsive instrument.
  const moveHeroField = (event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType === "touch") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    const root = heroRef.current;
    if (!root) return;
    root.style.setProperty("--ray-shift-x", `${(x * 28).toFixed(1)}px`);
    root.style.setProperty("--ray-shift-y", `${(y * 20).toFixed(1)}px`);
    root.style.setProperty("--ray-shift-x-reverse", `${(x * -42).toFixed(1)}px`);
    root.style.setProperty("--ray-shift-y-reverse", `${(y * -30).toFixed(1)}px`);
    root.style.setProperty("--core-tilt-x", `${(y * -7).toFixed(2)}deg`);
    root.style.setProperty("--core-tilt-y", `${(x * 9).toFixed(2)}deg`);
  };

  const resetHeroField = () => {
    const root = heroRef.current;
    if (!root) return;
    root.style.setProperty("--ray-shift-x", "0px");
    root.style.setProperty("--ray-shift-y", "0px");
    root.style.setProperty("--ray-shift-x-reverse", "0px");
    root.style.setProperty("--ray-shift-y-reverse", "0px");
    root.style.setProperty("--core-tilt-x", "0deg");
    root.style.setProperty("--core-tilt-y", "0deg");
  };

  return (
    <main>
      <motion.div className="scroll-progress" style={{ scaleX: progress }} />

      <nav className="nav-shell" aria-label="Main navigation">
        <a className="nav-brand" href="#home">MA<span>.</span></a>
        <div className="nav-links">
          <a href="#home">Home</a><a href="#projects">Projects</a><a href="#skills">Skills</a><a href="#journey">Journey</a><a href="#contact">Contact</a>
        </div>
        <a className="nav-availability" href={LI} target="_blank" rel="noreferrer"><span /> Available to connect</a>
      </nav>

      <section
        id="home"
        ref={heroRef}
        className="hero section-wrap"
        onPointerMove={moveHeroField}
        onPointerLeave={resetHeroField}
      >
        <div className="hero-ray-field" aria-hidden="true">
          <svg viewBox="0 0 1920 1200" preserveAspectRatio="xMidYMid slice">
            <defs>
              <linearGradient id="raySpectrum" x1="620" y1="80" x2="1780" y2="1080" gradientUnits="userSpaceOnUse">
                <stop stopColor="#C9FF43" stopOpacity="0" />
                <stop offset=".32" stopColor="#62D9E8" stopOpacity=".78" />
                <stop offset=".7" stopColor="#B49AFF" stopOpacity=".78" />
                <stop offset="1" stopColor="#FF70B8" stopOpacity="0" />
              </linearGradient>
              <filter id="rayBloom" x="520" y="0" width="1450" height="1200" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse">
                <feGaussianBlur stdDeviation="8" />
              </filter>
            </defs>
            <g className="ray-parallax ray-parallax-back" stroke="url(#raySpectrum)" strokeWidth="2" opacity=".22">
              <path d="M720 -140 C1040 70 870 260 1090 420 S1080 830 1320 1300" />
              <path d="M790 -140 C1110 70 940 260 1160 420 S1150 830 1390 1300" />
              <path d="M860 -140 C1180 70 1010 260 1230 420 S1220 830 1460 1300" />
              <path d="M930 -140 C1250 70 1080 260 1300 420 S1290 830 1530 1300" />
              <path d="M1000 -140 C1320 70 1150 260 1370 420 S1360 830 1600 1300" />
              <path d="M1070 -140 C1390 70 1220 260 1440 420 S1430 830 1670 1300" />
              <path d="M1140 -140 C1460 70 1290 260 1510 420 S1500 830 1740 1300" />
            </g>
            <g className="ray-parallax ray-parallax-front" fill="none" stroke="url(#raySpectrum)" strokeWidth="1.3" opacity=".54">
              <path d="M590 -120 C930 80 790 290 1010 470 S960 860 1210 1290" />
              <path d="M650 -120 C990 80 850 290 1070 470 S1020 860 1270 1290" />
              <path d="M710 -120 C1050 80 910 290 1130 470 S1080 860 1330 1290" />
              <path d="M770 -120 C1110 80 970 290 1190 470 S1140 860 1390 1290" />
              <path d="M830 -120 C1170 80 1030 290 1250 470 S1200 860 1450 1290" />
              <path d="M890 -120 C1230 80 1090 290 1310 470 S1260 860 1510 1290" />
              <path d="M950 -120 C1290 80 1150 290 1370 470 S1320 860 1570 1290" />
            </g>
            <g className="ray-glow-trace" filter="url(#rayBloom)" fill="none" stroke="#B49AFF" strokeWidth="18" strokeLinecap="round" opacity=".15">
              <path d="M1050 -90 C1350 110 1200 300 1430 490 S1370 860 1620 1200" />
            </g>
            <path className="ray-live-trace" d="M1050 -90 C1350 110 1200 300 1430 490 S1370 860 1620 1200" fill="none" stroke="#C9FF43" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </div>
        <div className="hero-copy">
          <Reveal>
            <div className="eyebrow"><span className="eyebrow-line" /> PORTFOLIO / 2026 <span className="eyebrow-location">CHITTAGONG, BD</span></div>
            <h1>Curious mind.<br /><span className="hero-outline">Wild ideas.</span><br />Real <span className="hero-accent">builds<span className="hero-period">.</span></span></h1>
            <TypedRole />
            <p className="hero-description">I'm Mohtada Ayesha, a Computer Science student at East Delta University. I enjoy turning rough ideas into thoughtful web experiences and exploring how AI can make digital products more useful.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <span>↗</span></a>
              <a className="button button-quiet" href={LI} target="_blank" rel="noreferrer">Let's connect <span>↗</span></a>
            </div>
            <div className="hero-footnote"><span>SCROLL TO EXPLORE</span><span className="scroll-dash" /></div>
          </Reveal>
        </div>

        <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.88, rotate: 4 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}>
          <div className="visual-orbit orbit-a" /><div className="visual-orbit orbit-b" /><div className="visual-orbit orbit-c" />
          <div className="visual-orbit orbit-d" />
          <div className="core-satellite satellite-one" /><div className="core-satellite satellite-two" />
          <div className="visual-core">
            <span className="core-overline"><i /> SIGNAL / 001 <i /></span>
            <div className="core-monogram"><span className="monogram-ghost" aria-hidden="true">MA</span><strong data-text="MA">MA</strong></div>
            <span className="core-underline" />
            <span className="core-caption">LEARN / BUILD / REPEAT</span>
            <span className="core-index">CREATIVE ENGINE <b>v.∞</b></span>
          </div>
          <div className="orbit-tag tag-web">WEB<br /><b>01</b></div>
          <div className="orbit-tag tag-ai">AI + ML<br /><b>02</b></div>
          <div className="orbit-tag tag-ideas">IDEAS<br /><b>03</b></div>
          <span className="visual-coordinate coordinate-top">22°21' N</span><span className="visual-coordinate coordinate-bottom">91°48' E</span>
          <div className="visual-sticker">MAKE<br />IT<br /><i>MATTER</i></div>
        </motion.div>

        <div className="hero-bottomline"><span>COMPUTER SCIENCE / DIGITAL CRAFT</span><span>INDEPENDENT THINKER · CONSTANT BUILDER</span></div>
      </section>

      <section id="projects" className="projects-section section-wrap">
        <Reveal>
          <div className="section-topline"><span>01 / SELECTED WORK</span><span>THINGS I'VE MADE</span></div>
          <div className="section-heading-row"><h2>Projects that<br /><span>think different.</span></h2><p>From full-stack platforms to machine-learning experiments, each project is a chance to understand a problem and build a useful way through it.</p></div>
        </Reveal>

        <div className="project-grid">
          {projects.map((project, index) => (
            <Reveal key={project.number} delay={(index % 2) * 0.08} className={`project-wrap project-wrap-${index + 1}`}>
              <div style={{ "--project-accent": project.accent } as React.CSSProperties}>
                <motion.a
                  className={`project-card project-${project.art}`}
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ y: -8, transition: { duration: 0.25 } }}
                  whileTap={{ scale: 0.985 }}
                >
                  <div className="project-art-frame"><ProjectArtwork type={project.art} /><span className="project-number">{project.number} / 06</span><span className="project-open">↗</span></div>
                  <div className="project-content">
                    <div className="project-meta"><span>{project.category}</span><span className="project-dot" /></div>
                    <h3>{project.name}</h3>
                    <p className="project-tagline">{project.tag}</p>
                    <p className="project-description">{project.description}</p>
                    <ul className="project-details">{project.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
                    <div className="project-bottom">
                      <div className="tech-list">{project.stack.map((tech) => <span key={tech}>{tech}</span>)}</div>
                      <span className="project-link">VIEW REPOSITORY <b>↗</b></span>
                    </div>
                    {project.note && <p className="project-note">{project.note}</p>}
                  </div>
                </motion.a>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal><div className="projects-endnote"><span>MORE EXPERIMENTS IN PROGRESS</span><span>OPEN TO WHAT'S NEXT <b>↗</b></span></div></Reveal>
      </section>

      <section id="skills" className="skills-section section-wrap">
        <Reveal>
          <div className="section-topline"><span>02 / TOOLKIT</span><span>MY CURRENT STACK</span></div>
          <div className="skills-layout"><h2>Tools are<br /><span>just the start.</span></h2><div className="skills-copy"><p>I like learning by building. My toolkit moves between frontend development, backend fundamentals, and machine-learning experiments.</p><div className="skill-cloud">{skills.map((skill, index) => <motion.span key={skill} className={`skill-pill skill-pill-${index % 4}`} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.045 }} whileHover={{ y: -5, rotate: index % 2 === 0 ? -2 : 2 }}>{skill}</motion.span>)}</div></div></div>
        </Reveal>
      </section>

      <section id="journey" className="journey-section section-wrap">
        <Reveal>
          <div className="section-topline"><span>03 / THE BACKSTORY</span><span>LEARNING IN PUBLIC</span></div>
          <div className="journey-layout"><h2>Still becoming.<br /><span>Always learning.</span></h2><div className="timeline">
            <div className="timeline-item"><div className="timeline-mark">01</div><div><span className="timeline-date">MAY 2023 — 2027</span><h3>B.Sc. in Computer Science</h3><p>East Delta University, Chattogram</p></div></div>
            <div className="timeline-item"><div className="timeline-mark">02</div><div><span className="timeline-date">OCT 2020 — DEC 2022</span><h3>Higher Secondary Certificate</h3><p>Cantonment English School and College · GPA 5.00</p></div></div>
          </div></div>
        </Reveal>
      </section>

      <section id="contact" className="contact-section section-wrap">
        <Reveal>
          <div className="contact-panel"><div className="contact-orbit contact-orbit-one" /><div className="contact-orbit contact-orbit-two" />
            <div className="contact-kicker">HAVE A GOOD ONE IN MIND?</div>
            <h2>Let's make<br /><span>something matter.</span></h2>
            <p>Have an idea, internship opportunity, or a project worth building? I'd love to hear about it.</p>
            <div className="contact-actions"><a className="button button-dark" href={LI} target="_blank" rel="noreferrer">Message on LinkedIn <span>↗</span></a><a className="contact-github" href={GH} target="_blank" rel="noreferrer">Explore GitHub ↗</a></div>
            <span className="contact-side-note">GOOD IDEAS START WITH A CONVERSATION.</span>
          </div>
        </Reveal>
      </section>

      <footer className="footer section-wrap"><a href="#home" className="footer-brand">MA<span>.</span></a><span>DESIGNED TO KEEP EVOLVING.</span><span>MOHTADA AYESHA AALIM CHOWDHURY · 2026</span></footer>
    </main>
  );
}
