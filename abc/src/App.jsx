import { useEffect, useState } from 'react';
import emailjs from '@emailjs/browser';

const projects = [
  {
    number: '01', name: 'Job Portal', type: 'Full-stack · AI integration',
    description: 'A MERN job platform designed to help candidates discover relevant opportunities and help recruiters identify promising applicants.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'AI'],
    mark: 'JOB', tone: 'mint', status: 'In development', github: 'https://github.com/Subhampatra989/MERN-Job-Portal.git', live: 'https://mern-job-portal-bmg7.vercel.app/',
  },
  {
    number: '02', name: 'Advance Portfolio', type: 'Frontend · Web application',
    description: 'A Vite and React web application focused on a clean, responsive interface and a smooth user experience.',
    stack: ['React', 'Vite', 'JavaScript'],
    mark: 'AP', tone: 'green', status: 'Project', github: '', live: '',
  },
  
  {
    number: '03', name: 'GHOST', type: 'Python · Personal assistant',
    description: 'A Python-based personal assistant project exploring automation and a more natural way to interact with everyday tasks.',
    stack: ['Python', 'Automation'],
    mark: 'G', tone: 'violet', status: 'Project',
    github: 'https://github.com/Subhampatra989/Ghost', live: '',
  },
  {
    number: '04', name: 'Chartancy', type: 'Frontend · Web application',
    description: 'A Vite and React web application focused on a clean, responsive interface and a smooth user experience.',
    stack: ['React', 'Vite', 'JavaScript'],
    mark: 'CH', tone: 'amber', status: 'Project', github: 'https://github.com/Subhampatra989/Chartancy.git', live: 'https://chartancy-six.vercel.app/login',
  },
  
  {
    number: '05', name: 'Portfolio Website', type: 'Frontend · Web application',
    description: 'A Vite and React web application focused on a clean, responsive interface and a smooth user experience.',
    stack: ['React', 'Vite', 'JavaScript'],
    mark: 'AP', tone: 'blue', status: 'Project', github: 'https://github.com/Subhampatra989/Portfolio.git', live: 'https://portfolio-bice-beta-16.vercel.app/',
  },
  {
    number: '06', name: 'NexUni', type: 'Full-stack · Student platform',
    description: 'A university-focused platform connecting students to buy and sell useful services and items within their campus community.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    mark: 'NU', tone: 'blue', status: 'Project',
    github: 'https://github.com/Ankibegins/NEXUNI', live: '',
  },
];

const skills = [
  ['LANGUAGES', 'C++', 'Java', 'Python', 'JavaScript'],
  ['FRONTEND', 'React', 'HTML5', 'CSS3', 'Tailwind CSS', 'Redux'],
  ['BACKEND & DATA', 'Node.js', 'Express.js', 'MongoDB', 'MySQL', 'REST APIs'],
  ['TOOLS & PLATFORMS', 'Git', 'GitHub', 'Postman', 'VS Code', 'Vercel', 'Cloudinary'],
  ['CORE CS', 'Data Structures', 'Algorithms', 'OOP', 'DBMS', 'Computer Networks'],
  ['CURRENT EXPLORATION', 'AI integration', ' n8n', 'Three.js', 'IoT', 'Spring Boot'],
];

const extraProjects = [
  { number: '05', name: 'Add your next project', type: 'Your next build', description: 'Add a project object in the projects list in src/App.jsx. Include its name, summary, stack, GitHub URL and live Vercel URL.', stack: ['Your stack', 'Your features'], mark: '+', tone: 'mint', status: 'Ready to customize', github: '', live: '' },
];

const Arrow = () => <span aria-hidden="true">↗</span>;

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sending, setSending] = useState(false);
  const [notice, setNotice] = useState('');
  const [showAllProjects, setShowAllProjects] = useState(false);

  useEffect(() => {
    const moveCursor = (event) => {
      document.documentElement.style.setProperty('--cursor-x', `${event.clientX}px`);
      document.documentElement.style.setProperty('--cursor-y', `${event.clientY}px`);
    };
    window.addEventListener('pointermove', moveCursor);
    return () => window.removeEventListener('pointermove', moveCursor);
  }, []);

  const submit = async (event) => {
    event.preventDefault();
    setSending(true); setNotice('');
    try {
      await emailjs.send(
        import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
        { from_name: form.name, to_name: 'Subham Patra', from_email: form.email, to_email: 'Subham Patra', message: form.message },
        import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY
      );
      setNotice('Message sent successfully. Thanks for reaching out!');
      setForm({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('EmailJS error:', error);
      setNotice('Could not send your message. Please try again later.');
    } finally { setSending(false); }
  };

  const closeMenu = () => setMenuOpen(false);
  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">S<span>.</span></span><span>SUBHAM PATRA</span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? '×' : '☰'}</button>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {[['About', '#about'], ['Projects', '#projects'], ['Journey', '#journey'], ['Contact', '#contact']].map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <Arrow /></a>
        </nav>
      </header>

      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><i /> AVAILABLE FOR OPPORTUNITIES</div>
          <p className="hero-kicker">HELLO, I'M SUBHAM PATRA</p>
          <h1>I build digital<br /><span>experiences</span><br />that make sense.</h1>
          <p className="hero-description">Computer Science student & full-stack developer focused on building useful products, thoughtful interfaces and practical solutions.</p>
          <div className="hero-actions"><a className="button button-primary" href="#projects">Explore my work <Arrow /></a><a className="button button-quiet" href="#contact">Get in touch <span>↓</span></a></div>
          <div className="hero-meta"><span>BASED IN INDIA</span><span className="meta-line" /><span>BUILDING FOR THE WEB</span></div>
        </div>
        <div className="hero-art" aria-label="Abstract developer illustration">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="art-grid" />
          <div className="code-window"><div className="window-bar"><span /><span /><span /><small>subham.dev</small></div><div className="code-lines"><p><b>01</b> <i>const</i> developer = {'{'}</p><p><b>02</b> &nbsp; name: <em>'Subham'</em>,</p><p><b>03</b> &nbsp; focus: <em>'Full Stack'</em>,</p><p><b>04</b> &nbsp; learning: <em>'Always'</em></p><p><b>05</b> {'}'}</p><p className="code-cursor">▍</p></div></div>
          <div className="floating-chip chip-top">✳ &nbsp; BUILD · LEARN · REPEAT</div><div className="floating-chip chip-bottom"><span className="chip-dot" /> Open to collaborate</div>
          <div className="art-caption">CREATIVE THINKING / CLEAN CODE</div>
        </div>
        <a className="scroll-cue" href="#about"><span /> SCROLL TO EXPLORE</a>
      </section>

      <section className="section-wrap about-section" id="about">
        <div className="section-label"><span>01 / ABOUT</span><span className="label-rule" /></div>
        <div className="about-grid"><div><p className="eyebrow muted">A LITTLE INTRODUCTION</p><h2>Curious mind.<br /><span>Builder's mindset.</span></h2></div><div className="about-copy"><p>I'm a Computer Science student at Chandigarh University who enjoys turning ideas into working digital products. I work across the frontend and backend, and I’m especially interested in products that solve real problems.</p><p>From building full-stack platforms to exploring automation and AI-powered features, I like learning by creating, iterating and improving. I actively learn new technologies, follow what's evolving in the industry, and keep refining my skills day by day.</p><p>I'm confident with Data Structures and Algorithms, having solved <strong>300+ problems across platforms</strong> — and I'm still grinding, practising and improving my problem-solving approach.</p><div className="about-facts"><div><strong>01</strong><span>Problem-solving<br />with code</span></div><div><strong>02</strong><span>Full-stack<br />development</span></div><div><strong>03</strong><span>Always<br />learning</span></div></div></div></div>
      </section>

      <section className="section-wrap projects-section" id="projects">
        <div className="section-label"><span>02 / SELECTED WORK</span><span className="label-rule" /></div>
        <div className="section-heading"><div><p className="eyebrow muted">THINGS I'VE BEEN BUILDING</p><h2>Featured <span>projects.</span></h2></div><p className="heading-note">A selection of experiments and products<br />built with curiosity and purpose.</p></div>
        <div className="project-grid">{(showAllProjects ? [...projects, ...extraProjects] : projects).map((project) => <article className={`project-card ${project.tone}`} key={project.number}>
          <div className="project-visual"><span className="project-number">/{project.number}</span><div className="project-symbol">{project.mark}</div><span className="visual-caption">{project.type.toUpperCase()}</span><span className="visual-cross">✳</span></div>
          <div className="project-info"><div className="project-title-row"><div><p className="project-type">{project.type}</p><h3>{project.name}</h3></div><span className="project-status">{project.status}</span></div><p className="project-description">{project.description}</p><div className="tag-row">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div><div className="project-links">{project.github ? <a href={project.github} target="_blank" rel="noreferrer">GitHub <Arrow /></a> : <span className="link-pending">GitHub link pending</span>}{project.live ? <a href={project.live} target="_blank" rel="noreferrer">Live demo <Arrow /></a> : <span className="link-pending">Live link pending</span>}</div></div>
        </article>)}</div>
        <div className="projects-more"><p className="project-footnote">Have more builds to showcase? Expand your project shelf and add new entries in <code>src/App.jsx</code>.</p><button className="button button-quiet" type="button" onClick={() => setShowAllProjects(value => !value)}>{showAllProjects ? 'Show featured only' : 'View more projects'} <span>{showAllProjects ? '↑' : '↓'}</span></button></div>
      </section>

      <section className="skills-band"><div className="section-wrap"><div className="section-label"><span>03 / TOOLKIT</span><span className="label-rule" /></div><div className="section-heading"><div><p className="eyebrow muted">TOOLS OF THE TRADE</p><h2>My tech <span>stack.</span></h2></div><p className="heading-note">The technologies I use to<br />turn ideas into applications.</p></div><div className="skills-marquee"><div className="skills-track">{[...skills, ...skills].map(([group, ...items], index) => <div className="skill-group" key={`${group}-${index}`}><p>{group}</p><div>{items.map(item => <span key={item}>{item}</span>)}</div></div>)}</div></div><p className="skill-hint">A growing toolkit — always exploring what’s next.</p></div></section>

      <section className="section-wrap journey-section" id="journey"><div className="section-label"><span>04 / THE JOURNEY</span><span className="label-rule" /></div><div className="section-heading"><div><p className="eyebrow muted">LEARNING BEYOND THE SCREEN</p><h2>Experience & <span>milestones.</span></h2></div></div><div className="journey-list"><article><span className="journey-year">2025</span><div><h3>Community event organizer</h3><p>Helped organize Google Cloud Community Days at Chandigarh University with Chandigarh Developers Group and C Square Club.</p></div><span className="journey-type">COMMUNITY</span></article><article><span className="journey-year">ONGOING</span><div><h3>B.Tech · Computer Science</h3><p>Building a foundation in computer science, software development and problem-solving at Chandigarh University.</p></div><span className="journey-type">EDUCATION</span></article><article><span className="journey-year">CERTIFICATE</span><div><h3>IoT Devices — with Honors</h3><p>Completed the Internet of Things course offered by the University of Illinois Urbana-Champaign through Coursera.</p></div><span className="journey-type">LEARNING</span></article><article><span className="journey-year">SIH</span><div><h3>Smart India Hackathon participant</h3><p>Participated in the Smart India Hackathon experience, collaborating around problem-solving, idea development and building practical solutions as part of a team.</p></div><span className="journey-type">HACKATHON</span></article><article><span className="journey-year">ONGOING</span><div><h3>Leadership, communication & teamwork</h3><p>Comfortable taking initiative, coordinating with peers, communicating ideas clearly and contributing as a dependable team collaborator. I enjoy learning from feedback and helping a team move from ideas to execution.</p></div><span className="journey-type">EXTRACURRICULAR</span></article><article><span className="journey-year">DAILY</span><div><h3>Continuous learning mindset</h3><p>Consistently exploring new tools, frameworks and industry trends, then applying what I learn through hands-on projects and experimentation.</p></div><span className="journey-type">GROWTH</span></article></div></section>

      <section className="contact-section" id="contact"><div className="section-wrap contact-wrap"><div className="section-label"><span>05 / CONTACT</span><span className="label-rule" /></div><div className="contact-grid"><div><p className="eyebrow">HAVE AN IDEA IN MIND?</p><h2>Let's make<br /><span>something</span><br />meaningful.</h2><p className="contact-intro">Have a project, opportunity or just want to connect? Send me a message.</p><a className="email-link" href="#contact">Let's start a conversation <Arrow /></a></div><form className="contact-form" onSubmit={submit}><label>Your name<input required value={form.name} onChange={e => setForm({...form, name:e.target.value})} placeholder="Name" /></label><label>Email address<input required type="email" value={form.email} onChange={e => setForm({...form, email:e.target.value})} placeholder="you@example.com" /></label><label>Your message<textarea required rows="4" value={form.message} onChange={e => setForm({...form, message:e.target.value})} placeholder="Tell me what you're thinking..." /></label><button className="button button-primary" disabled={sending}>{sending ? 'Sending...' : 'Send message'} <Arrow /></button>{notice && <p className="form-notice" role="status">{notice}</p>}</form></div></div></section>
      <footer className="footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">S<span>.</span></span><span>SUBHAM PATRA</span></a><p>Designed with intent. Built with curiosity.</p><div><a href="https://github.com/Subhampatra989" target="_blank" rel="noreferrer">GITHUB <Arrow /></a><a href="#home">BACK TO TOP ↑</a></div><small>© {new Date().getFullYear()} SUBHAM PATRA</small></footer>
    </main>
  );
}
export default App;
