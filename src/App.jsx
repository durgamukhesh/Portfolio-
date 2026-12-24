import { useEffect, useState } from 'react'
import {
  FaGithub, FaLinkedinIn, FaEnvelope, FaPhoneAlt, FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs,
  FaPython, FaGitAlt, FaFileExcel, FaGraduationCap, FaLayerGroup, FaBriefcase, FaCode, FaDownload,
  FaArrowRight, FaTimes, FaCertificate, FaMapMarkerAlt, FaExternalLinkAlt, FaBars,
} from 'react-icons/fa'
import { SiExpress, SiC, SiMysql } from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'

/* ====== EDIT YOUR CONTENT HERE ====== */
const ME = {
  name: 'Durga Mukhesh Chennuboina',
  role: 'Full Stack Developer',
  email: 'durgamukeshch@gmail.com',
  phone: '8885482949',
  github: 'https://github.com/durgamukhesh',
  linkedin: 'https://www.linkedin.com/in/durga-mukhesh-chennuboina-57ab38293/',
  resume: 'Durgamukhesh_Chennuboina_Resume.pdf',
  photo: 'photo.jpg',
}
const PAGES = [['home', 'Home'], ['about', 'About'], ['skills', 'Skills'], ['projects', 'Projects'], ['contact', 'Contact']]

const SKILLS = {
  Frontend: [['HTML', 95, FaHtml5], ['CSS', 95, FaCss3Alt], ['JavaScript ES6', 95, FaJs], ['React.js', 90, FaReact]],
  Backend: [['Node.js', 90, FaNodeJs], ['Express.js', 85, SiExpress]],
  'Programming Languages': [['Python', 95, FaPython], ['C', 90, SiC]],
  'Database Technologies': [['MySQL', 95, SiMysql]],
}
const TOOLS = [['Git', FaGitAlt], ['GitHub', FaGithub], ['Visual Studio Code', VscVscode], ['Microsoft Excel', FaFileExcel]]

const CERTS = [
  ['Full Stack Development', 'Simplilearn SkillUp'], ['SQL', 'Simplilearn'], ['Database Management System', 'NPTEL'],
  ['Data Analysis & AI', 'Udemy'], ['Python for Data Science', 'NPTEL'],
]

const PROJECTS = [
  {
    title: 'ITC – Institute Transfer Certificate Verification System', cat: 'Full Stack Web Application',
    short: 'A certificate platform that stops fake transfer certificates. Institutions issue digital certificates and anyone can verify them.',
    overview: 'Developed a full-stack certificate verification platform designed to prevent fraudulent educational transfer certificates. The system allows institutions to manage student records, issue digital certificates, and enables students and public users to verify certificate authenticity.',
    features: ['Multi-role authentication for administrators, colleges, and students', 'College registration and administrator approval workflow', 'Student management and certificate generation', 'QR code-based certificate verification', 'SHA-256 hash-based integrity and tampering detection', 'PDF certificate generation and downloading', 'Public verification through ID, QR code, or file upload', 'Admin dashboard with verification statistics and history', 'Secure file uploads and role-based access control'],
    tech: ['Python', 'Flask', 'MySQL', 'Flask-SQLAlchemy', 'HTML5', 'CSS3', 'JavaScript', 'Bootstrap 5', 'ReportLab', 'QR Code'],
  },
  {
    title: 'M³ Luxury Restaurant Website', cat: 'Interactive Restaurant Web Application', live: 'https://m3-restaurant-website.vercel.app/',
    short: 'A luxury restaurant site with an online menu, cart, table booking, loyalty points and printable invoices.',
    overview: 'Designed and developed a luxury restaurant website that provides customers with an interactive online dining experience. The application includes menu browsing, food ordering, table reservations, customer profiles, loyalty rewards, and invoice generation.',
    features: ['Luxury-themed responsive website interface', 'Interactive food menu with categories and search', 'Food descriptions, prices, and dietary information', 'Add-to-cart and order management', 'Table reservation with date and time validation', 'Printable invoices with PDF saving through browser print', 'Customer profile and order history', 'Loyalty reward points and discount coupons', 'Special food offers and combo meal packages', 'Customer feedback and theme selection'],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Browser LocalStorage'],
  },
  {
    title: 'Amigos Hospital Management Website', cat: 'Healthcare Web Application', live: 'https://amigoshospital-management.vercel.app/',
    short: 'A hospital website where visitors can find departments, book appointments and request an ambulance.',
    overview: 'Developed a healthcare website concept for Amigos Hospital to provide visitors with easy access to hospital information, medical departments, appointment booking, and patient-related services.',
    features: ['Responsive hospital website interface', 'Hospital information and service overview', 'Medical department navigation', 'Dynamic doctor and department information display', 'Appointment booking form with input validation', 'Patient report section with patient ID input', 'Emergency ambulance assistance using browser geolocation', 'Hospital contact information and service sections'],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Browser Geolocation API'],
  },
]
/* ===================================== */

const getPage = () => {
  const p = window.location.hash.replace('#/', '')
  return PAGES.some(([k]) => k === p) ? p : 'home'
}

function Social({ cls = '' }) {
  return (
    <div className={`socials ${cls}`}>
      <a href={ME.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
      <a href={ME.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedinIn /></a>
      <a href={`mailto:${ME.email}`} aria-label="Email"><FaEnvelope /></a>
    </div>
  )
}

function Laptop() {
  const stats = [
    [FaBriefcase, 'Looking for', 'Internship & Job'],
    [FaGraduationCap, 'Graduation', '2027'],
    [FaLayerGroup, 'Core stack', 'React.js · Node.js · SQL · Python'],
    [FaCode, 'Projects', '3'],
  ]
  return (
    <div className="laptop" aria-label="Photo and quick facts">
      <div className="lid">
        <div className="screen">
          <div className="shot"><img src={ME.photo} alt="Durga Mukhesh Chennuboina" /></div>
          <ul className="stats">
            {stats.map(([I, l, v]) => (
              <li key={l}><span className="ico"><I /></span><span><small>{l}</small><b>{v}</b></span></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="deck" />
    </div>
  )
}

function Home() {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return setN(99)
    const t = setInterval(() => setN((x) => (x >= ME.name.length ? (clearInterval(t), x) : x + 1)), 70)
    return () => clearInterval(t)
  }, [])
  return (
    <section className="hero">
      <div className="hero-text">
        <span className="badge"><i />Final-year CSE student</span>
        <p className="hi">Hi, I'm</p>
        <h1 aria-label={ME.name}><span aria-hidden="true">{ME.name.slice(0, n)}<b className="caret" /></span></h1>
        <h2>{ME.role}</h2>
        <p className="lede">I build responsive, user-focused web apps with React, Node.js and SQL.<br />I'm looking for an internship or full-time role where I can ship real features.</p>
        <div className="cta">
          <a className="btn primary" href="#/projects">View My Work <FaArrowRight /></a>
          <a className="btn ghost" href={ME.resume} download>Download CV <FaDownload /></a>
        </div>
        <Social />
      </div>
      <Laptop />
    </section>
  )
}

const Panel = ({ icon: I, title, children, cls = '' }) => (
  <section className={`panel ${cls}`}><h3><span className="ico"><I /></span>{title}</h3>{children}</section>
)

function About() {
  return (
    <>
      <PageHead title="About me" sub="Who I am, where I studied and what I have done so far." />
      <div className="grid2">
        <Panel icon={FaCode} title="Bio">
          <p>Computer Science Engineering student with project experience in Python, JavaScript, HTML, CSS, and SQL. I have a strong understanding of OOP, DBMS, and Operating Systems, and I manage my projects on GitHub.</p>
          <p>I am seeking a Software Developer opportunity where I can build responsive, user-focused applications, like a student management dashboard and an e-commerce website, and solve real-world problems with technical skills.</p>
          <p className="meta"><FaMapMarkerAlt /> Prakasam, Andhra Pradesh, India</p>
        </Panel>
        <Panel icon={FaGraduationCap} title="Education">
          <ol className="timeline">
            <li><b>B.E. in Computer Science and Engineering</b><span>Prathyusha Engineering College, Tiruvallur, Tamil Nadu</span><em>2023 – Present · CGPA 7.7 / 10</em></li>
            <li><b>Board of Intermediate Education</b><span>Narayana Junior College, Kanuru, Andhra Pradesh</span><em>2021 – 2023 · 89.7%</em></li>
          </ol>
        </Panel>
        <Panel icon={FaBriefcase} title="Internship">
          <b>Web Development Intern</b>
          <span className="sub">idThirdeye Technology Solutions · 06/2026 – 07/2026</span>
          <ul className="ticks">
            <li>Built and improved responsive web interfaces using HTML, CSS, and JavaScript.</li>
            <li>Added interactive components and features that made the application easier to use.</li>
            <li>Implemented assigned features and resolved 15+ coding issues and bugs.</li>
            <li>Used Git and GitHub for source-code management and version control.</li>
          </ul>
        </Panel>
        <Panel icon={FaCertificate} title="Certificates">
          <ul className="certs">{CERTS.map(([t, by]) => <li key={t}><b>{t}</b><span>{by}</span></li>)}</ul>
        </Panel>
      </div>
    </>
  )
}

const PageHead = ({ title, sub }) => (<header className="phead"><h1>{title}</h1><p>{sub}</p></header>)

function Skills() {
  return (
    <>
      <PageHead title="Skills & technologies" sub="The longer the glowing line, the more comfortable I am with it." />
      <div className="skillgrid">
        {Object.entries(SKILLS).map(([g, items], gi) => (
          <section className={`panel g${gi}`} key={g}>
            <h3>{g}</h3>
            {items.map(([n, lv, I], i) => (
              <div className="skill" key={n}>
                <span className="ico"><I /></span>
                <div><b>{n}</b><div className="bar" aria-hidden="true"><i style={{ '--w': `${lv}%`, '--d': `${i * 0.12}s` }} /></div></div>
              </div>
            ))}
          </section>
        ))}
        <section className="panel tools">
          <h3>Tools & Version Control</h3>
          <div className="toolrow">{TOOLS.map(([n, I]) => <span key={n} className="tool" title={n}><I /><small>{n}</small></span>)}</div>
        </section>
      </div>
    </>
  )
}

function Projects() {
  const [open, setOpen] = useState(null)
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && setOpen(null)
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [])
  const p = open !== null ? PROJECTS[open] : null
  return (
    <>
      <PageHead title="Selected projects" sub="Select a project to see what it does and how I built it." />
      <div className="projgrid">
        {PROJECTS.map((x, i) => (
          <button className="card" key={x.title} onClick={() => setOpen(i)}>
            <span className="cat">{x.cat}</span>
            <h3>{x.title}</h3>
            <p>{x.short}</p>
            <span className="chips">{x.tech.slice(0, 4).map((t) => <i key={t}>{t}</i>)}{x.tech.length > 4 && <i>+{x.tech.length - 4}</i>}</span>
            <span className="more">View details <FaArrowRight /></span>
          </button>
        ))}
      </div>
      {p && (
        <div className="modal" onClick={() => setOpen(null)}>
          <div className="dialog" role="dialog" aria-modal="true" aria-label={p.title} onClick={(e) => e.stopPropagation()}>
            <button className="x" onClick={() => setOpen(null)} aria-label="Close"><FaTimes /></button>
            <span className="cat">{p.cat}</span>
            <h2>{p.title}</h2>
            <p>{p.overview}</p>
            <h4>Key features</h4>
            <ul className="ticks two">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
            <h4>Technologies used</h4>
            <span className="chips">{p.tech.map((t) => <i key={t}>{t}</i>)}</span>
            <div className="cta">
              {p.live && <a className="btn primary" href={p.live} target="_blank" rel="noreferrer">Open live site <FaExternalLinkAlt /></a>}
              <a className="btn ghost" href={ME.github} target="_blank" rel="noreferrer">GitHub <FaGithub /></a>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

function Contact() {
  const items = [
    [FaEnvelope, 'Email', ME.email, `mailto:${ME.email}`],
    [FaPhoneAlt, 'Phone', ME.phone, `tel:+91${ME.phone}`],
    [FaLinkedinIn, 'LinkedIn', 'Open my profile', ME.linkedin],
    [FaGithub, 'GitHub', 'See my code', ME.github],
  ]
  return (
    <>
      <PageHead title="Let's talk" sub="I'm open to internships and full-time roles. Pick whichever way suits you." />
      <div className="contactgrid">
        {items.map(([I, l, v, h]) => (
          <a className="ccard" key={l} href={h} {...(h.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}>
            <span className="ico big"><I /></span><small>{l}</small><b>{v}</b>
          </a>
        ))}
      </div>
    </>
  )
}

export default function App() {
  const [page, setPage] = useState(getPage())
  const [menu, setMenu] = useState(false)
  useEffect(() => {
    const h = () => { setPage(getPage()); setMenu(false); window.scrollTo(0, 0) }
    window.addEventListener('hashchange', h)
    return () => window.removeEventListener('hashchange', h)
  }, [])
  useEffect(() => { document.title = `${PAGES.find(([k]) => k === page)[1]} | ${ME.name}` }, [page])
  const View = { home: Home, about: About, skills: Skills, projects: Projects, contact: Contact }[page]
  return (
    <div className="shell">
      <div className="embers" aria-hidden="true">
        {Array.from({ length: 18 }, (_, i) => (
          <span key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i * 0.9) % 9}s`, animationDuration: `${9 + (i % 5) * 2}s`, '--s': `${3 + (i % 4)}px` }} />
        ))}
      </div>
      <div className="frame">
        <header className="nav">
          <a className="logo" href="#/home"><span>DM</span>Durga Mukhesh</a>
          <button className="burger" onClick={() => setMenu(!menu)} aria-label="Menu" aria-expanded={menu}><FaBars /></button>
          <nav className={menu ? 'open' : ''} aria-label="Main">
            {PAGES.map(([k, l]) => <a key={k} href={`#/${k}`} className={page === k ? 'on' : ''} aria-current={page === k ? 'page' : undefined}>{l}</a>)}
          </nav>
          <a className="btn primary sm" href="#/contact">Let's Talk <FaArrowRight /></a>
        </header>
        <main key={page} className="page"><View /></main>
        <footer className="foot">
          <div className="fcta">
            <div><small>Let's build something</small><strong>amazing together 👋</strong></div>
            <p>Open to internships, full-time roles and new project ideas.</p>
            <a className="btn primary sm" href="#/contact">Get in Touch <FaArrowRight /></a>
          </div>
          <div className="fbar">
            <span>© {new Date().getFullYear()} {ME.name}. All rights reserved.</span>
            <nav aria-label="Footer">{PAGES.map(([k, l]) => <a key={k} href={`#/${k}`}>{l}</a>)}</nav>
            <Social cls="mini" />
          </div>
        </footer>
      </div>
    </div>
  )
}
