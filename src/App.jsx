import { useState } from "react";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Mail,
  Menu, X, Sparkles, Layers3, Workflow, Code2, FlaskConical,
  GraduationCap, MapPin, Download, ExternalLink
} from "lucide-react";
import "./index.css";

const projects = [
  {
    number: "01",
    type: "PRODUCT · FULL-STACK",
    title: "DailySpend",
    subtitle: "A clearer answer to one everyday question: can I afford today?",
    summary: "A budgeting tool designed around the reality of students managing limited money between paydays.",
    problem: "Most budgeting tools ask people to categorise every transaction. That can be a barrier when money is already tight and time is limited.",
    approach: "I built a Flask and SQLite application that estimates a safe daily spending amount from the current balance, remaining overdraft, upcoming income and recurring commitments.",
    details: ["Flask · Python", "SQLite", "Authentication & session handling", "Recurring payment calculations"],
    outcome: "A working academic prototype focused on turning a complicated financial picture into one practical daily number. No bank integration or automatic transaction tracking.",
    icon: Workflow,
    tone: "mint"
  },
  {
    number: "02",
    type: "AI · DOCUMENT PROCESSING",
    title: "Medical Report Summariser",
    subtitle: "Making dense documents easier to understand.",
    summary: "An MVP that extracts text from medical PDFs and produces a plain-language summary using a locally run language model.",
    problem: "Medical reports can be difficult to navigate, especially when important information is buried in long documents or technical language.",
    approach: "I explored a pipeline using FastAPI and PDF text extraction, with OCR as a fallback and a local Ollama model for summarisation.",
    details: ["Python · FastAPI", "PyMuPDF · OCR", "Ollama · local LLM", "PDF processing"],
    outcome: "An exploratory MVP demonstrating document ingestion and AI-assisted summarisation. It is not a diagnostic tool and its output needs human review.",
    icon: FlaskConical,
    tone: "lavender"
  },
  {
    number: "03",
    type: "BACKEND · TEAM PROJECT",
    title: "XLN Case Management",
    subtitle: "Building structure into a real-world workflow.",
    summary: "A group software project focused on a case-management API, where I took a team-lead role.",
    problem: "A case-management workflow needs consistent records and predictable handling of categories and identifiers.",
    approach: "Our team developed a .NET 9 API. My work included coordinating the group and addressing issues such as duplicate identifiers and category handling.",
    details: [".NET 9 · C#", "REST API", "Team coordination", "Validation & data integrity"],
    outcome: "A collaborative academic project that gave me experience translating requirements into API behaviour and coordinating implementation across a team.",
    icon: Layers3,
    tone: "blue"
  },
  {
    number: "04",
    type: "MACHINE LEARNING · EXPERIMENT",
    title: "AI Rock Paper Scissors",
    subtitle: "Testing how a model learns from visual input.",
    summary: "A computer-vision experiment comparing a custom CNN approach with transfer learning using ResNet50.",
    problem: "The challenge was to recognise hand gestures from images and understand how different model approaches behave on a small classification task.",
    approach: "I used a notebook-based workflow to prepare image data, train models and compare a CNN with a ResNet50-based approach.",
    details: ["Python", "Convolutional neural networks", "ResNet50", "Google Colab"],
    outcome: "A learning-focused experiment that helped me explore image classification and compare model architectures.",
    icon: Code2,
    tone: "peach"
  }
];

const capabilities = [
  { title: "Building useful software", text: "Web applications, APIs, data-backed features and practical prototypes.", tags: "Python · Flask · C# · .NET · React · SQL" },
  { title: "Thinking through quality", text: "Breaking requirements into behaviours, checking edge cases and making systems more dependable.", tags: "Testing mindset · Postman · Validation · Git" },
  { title: "Connecting people and technology", text: "Communicating clearly, coordinating work and understanding what a user or team actually needs.", tags: "Teamwork · User focus · Project coordination" }
];

const journey = [
  { date: "2026", title: "BSc (Hons) Computer Science", place: "Sheffield Hallam University", text: "Applied software development, architecture, secure software engineering and AI-related project work." },
  { date: "2025–26", title: "Culture Connect Super Mentor", place: "Sheffield Hallam University", text: "Supported students, helped create welcoming experiences and developed confidence in communication and coordination." },
  { date: "ONGOING", title: "Learning by building", place: "Independent projects", text: "Exploring practical applications of software, automation and AI — with a focus on solving understandable problems." }
];

function SectionLabel({ children, number }) {
  return <div className="section-label"><span>{number}</span><span>{children}</span><i /></div>;
}

function Project({ project, expanded, onToggle }) {
  const Icon = project.icon;
  return (
    <article className={`project-card ${project.tone} ${expanded ? "is-open" : ""}`}>
      <div className="project-topline"><span>{project.number} / SELECTED WORK</span><span>{project.type}</span></div>
      <div className="project-art" aria-hidden="true">
        <div className="art-grid" />
        <div className="art-orbit orbit-one" />
        <div className="art-orbit orbit-two" />
        <div className="art-core"><Icon size={38} strokeWidth={1.35} /></div>
        <span className="art-index">{project.number}</span>
        <span className="art-caption">FIELD NOTES / ADHI</span>
      </div>
      <div className="project-copy">
        <h3>{project.title}</h3>
        <p className="project-subtitle">{project.subtitle}</p>
        <p>{project.summary}</p>
        <div className="tag-row">{project.details.map(tag => <span key={tag}>{tag}</span>)}</div>
        {expanded && (
          <div className="project-detail">
            <div><b>THE PROBLEM</b><p>{project.problem}</p></div>
            <div><b>MY APPROACH</b><p>{project.approach}</p></div>
            <div><b>WHAT IT DEMONSTRATES</b><p>{project.outcome}</p></div>
          </div>
        )}
        <button className="text-action" onClick={onToggle} aria-expanded={expanded}>
          {expanded ? "Close case notes" : "Explore the thinking"} <ArrowUpRight size={16} />
        </button>
      </div>
    </article>
  );
}

export default function App() {
  const [openProject, setOpenProject] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" onClick={closeMenu}>A<span>.</span></a>
        <nav className={menuOpen ? "nav-open" : ""} aria-label="Main navigation">
          <a href="#work" onClick={closeMenu}>Selected work <span>01</span></a>
          <a href="#approach" onClick={closeMenu}>What I bring <span>02</span></a>
          <a href="#about" onClick={closeMenu}>About <span>03</span></a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15} /></a>
        </nav>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"}>{menuOpen ? <X /> : <Menu />}</button>
      </header>

      <section className="hero" id="top">
        <div className="hero-noise" />
        <div className="hero-inner">
          <div className="eyebrow"><span className="status-dot" /> OPEN TO THE RIGHT OPPORTUNITY <span className="eyebrow-line" /></div>
          <p className="hero-kicker">HELLO, I'M ADITHYAN SANTHAKUMAR</p>
          <h1>I make technology<br /><em>make sense.</em></h1>
          <div className="hero-bottom">
            <p className="hero-intro">A Computer Science graduate interested in the space between software, people and practical problem-solving. I like turning complicated requirements into clear, useful experiences.</p>
            <a className="round-link" href="#work" aria-label="Explore selected work"><ArrowDown size={21} /></a>
          </div>
          <div className="hero-meta"><span>BASED IN SHEFFIELD, UK</span><span>SOFTWARE · PRODUCT · QUALITY</span><span>SCROLL TO EXPLORE ↓</span></div>
        </div>
        <div className="hero-side-note">A PORTFOLIO IN PROGRESS — ALWAYS LEARNING</div>
      </section>

      <section className="intro-strip">
        <div className="strip-mark"><Sparkles size={18} /></div>
        <p>Curious by default. <strong>Practical by design.</strong> Interested in work that makes a difference to the person using it.</p>
      </section>

      <section className="work-section section-wrap" id="work">
        <SectionLabel number="01">SELECTED WORK</SectionLabel>
        <div className="section-heading-row">
          <div><p className="overline">A FEW THINGS I'VE MADE</p><h2>Ideas, meet<br /><em>implementation.</em></h2></div>
          <p className="section-aside">Different problems. Different tools. One common thread: understand the need, build thoughtfully, keep learning.</p>
        </div>
        <div className="projects-grid">
          {projects.map(project => <Project key={project.number} project={project} expanded={openProject === project.number} onToggle={() => setOpenProject(openProject === project.number ? null : project.number)} />)}
        </div>
      </section>

      <section className="approach-section" id="approach">
        <div className="section-wrap">
          <SectionLabel number="02">WHAT I BRING</SectionLabel>
          <div className="approach-heading"><p className="overline">MORE THAN A LIST OF LANGUAGES</p><h2>Good work happens<br />at the <em>intersection.</em></h2></div>
          <div className="capability-list">
            {capabilities.map((item, i) => (
              <article className="capability" key={item.title}>
                <span className="cap-number">0{i + 1}</span><div><h3>{item.title}</h3><p>{item.text}</p><small>{item.tags}</small></div><ArrowUpRight className="cap-arrow" />
              </article>
            ))}
          </div>
          <div className="toolbox"><span className="overline">TOOLS I'VE WORKED WITH</span><div className="tool-list"><span>Python</span><span>Flask</span><span>C# / .NET</span><span>JavaScript</span><span>React</span><span>HTML / CSS</span><span>SQL / SQLite</span><span>Git & GitHub</span><span>Postman</span><span>Ollama</span></div><p className="tool-note">A snapshot of tools used across projects and coursework — not a claim of equal depth in every technology.</p></div>
        </div>
      </section>

      <section className="about-section section-wrap" id="about">
        <SectionLabel number="03">A LITTLE CONTEXT</SectionLabel>
        <div className="about-layout">
          <div className="about-lead"><p className="overline">THE PERSON BEHIND THE SCREEN</p><h2>Technical curiosity.<br /><em>Human perspective.</em></h2></div>
          <div className="about-copy"><p className="about-large">I’m Adhi — a Computer Science graduate based in Sheffield.</p><p>My interests sit across software development, quality, product thinking and the way technology supports people. I enjoy understanding the reason behind a feature, not just writing the code that makes it work.</p><p>Alongside university projects, mentoring and student-facing roles helped me become a more confident communicator and collaborator. I bring that people-first mindset into technical work.</p><div className="location-line"><MapPin size={16} /> SHEFFIELD, UNITED KINGDOM</div></div>
        </div>
        <div className="timeline">
          {journey.map((item, i) => <div className="timeline-item" key={item.title}><span className="timeline-date">{item.date}</span><div><h3>{item.title}</h3><span className="timeline-place">{item.place}</span><p>{item.text}</p></div><span className="timeline-index">0{i + 1}</span></div>)}
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-inner">
          <SectionLabel number="04">THE NEXT CHAPTER</SectionLabel>
          <p className="overline">HAVE A GOOD PROBLEM TO SOLVE?</p>
          <h2>Let's make<br /><em>something useful.</em></h2>
          <p className="contact-copy">I'm interested in opportunities where I can contribute, keep learning and work with people who care about doing things well.</p>
          <a className="contact-cta" href="mailto:adithyankmr@gmail.com">Start a conversation <ArrowUpRight size={19} /></a>
          <div className="contact-details"><a href="mailto:adithyankmr@gmail.com"><Mail size={16} /> adithyankmr@gmail.com</a><a href="https://github.com/adhixdev" target="_blank" rel="noreferrer"><Github size={16} /> GitHub <ExternalLink size={12} /></a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn <ExternalLink size={12} /></a></div>
        </div>
      </section>

      <footer className="site-footer"><a className="wordmark" href="#top">A<span>.</span></a><span>DESIGNED TO BE EXPLORED. BUILT TO BE USEFUL.</span><span>© {new Date().getFullYear()} ADITHYAN SANTHAKUMAR</span><a href="#top">BACK TO TOP ↑</a></footer>
    </main>
  );
}
