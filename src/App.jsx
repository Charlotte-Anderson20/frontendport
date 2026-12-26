import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X,
  Code2, Layers3, Smartphone, Braces, ExternalLink, Sparkles
} from 'lucide-react'

const projects = [
  {
    number: '01', name: 'Weather Wise', type: 'Weather & Outdoor Activity Planner',
    description: 'An intelligent outdoor planning platform that combines real-time weather forecasts, NASA environmental data, and explainable activity suitability scores to help users plan safer hiking, cycling, and outdoor adventures.',
    tags: ['React', 'TypeScript', 'Python', 'FastAPI', 'Open-Meteo', 'NASA API'],
    color: 'mint', mark: 'WW', url: 'https://weatherwise-nu.vercel.app/'
  },
  {
  number: '02', name: 'HireStack – Job Board', type: 'Full-Stack Web Application',
  description: 'A full-stack job board platform where job seekers can discover, search and filter job opportunities, while organizations can create accounts and manage their job listings through secure authentication and role-based access.', 
  tags: ['Next.js', 'Supabase', 'PostgreSQL', 'Supabase Auth', 'Tailwind CSS'],
  color: 'lavender', mark: 'HS',  url: 'https://hirestack-five.vercel.app/'
},
  {
    number: '03', name: 'VisionAssist', type: 'Accessibility prototype',
    description: 'An accessible visual assistant concept with camera-based object recognition, text extraction and browser text-to-speech.',
    tags: ['React', 'TensorFlow.js', 'Tesseract.js', 'Web APIs'],
    color: 'peach', mark: 'VI', url: 'https://visionassistant.vercel.app/'
  },
  {
    number: '04', name: 'SignConnect', type: 'Inclusive learning',
    description: 'An ASL learning prototype with a searchable sign library, speech input and an experimental camera-based handshape lab.',
    tags: ['React', 'MediaPipe', 'Vite', 'CSS'],
    color: 'blue', mark: 'SC', url: 'https://signconnect-nine.vercel.app/'
  },
  {
    number: '05', name: 'TicTac Pro', type: 'Interactive Multiplayer Game',
    description: 'A responsive Tic-Tac-Toe gaming experience featuring local two-player matches and Player vs Computer mode with AI difficulty levels, turn indicators, winning combination highlights, and a live scoreboard tracking wins, losses, and draws.',
    tags: ['React', 'JavaScript', 'HTML5', 'CSS', 'AI Game Logic', 'Supabase'],
    color: 'yellow', mark: 'TT', url: 'https://tictacpro-seven.vercel.app/'
  },
  {
    number: '06', name: 'Real Estate Website Concept', type: 'Frontend design',
    description: 'A modern property discovery interface concept focused on clear listings, visual hierarchy and a smooth browsing experience.',
    tags: ['React','HTML', 'CSS', 'JavaScript', 'Responsive UI'],
    color: 'rose', mark: 'RE', url: 'https://atelier-estates-iota.vercel.app/'
  }
]

const skills = [
  { icon: Code2, title: 'Frontend development', text: 'React, JavaScript, HTML5, CSS3, responsive layouts and reusable components.' },
  { icon: Layers3, title: 'UI implementation', text: 'Turning design ideas into clean interfaces with thoughtful spacing, hierarchy and interaction.' },
  { icon: Braces, title: 'App integration', text: 'Working with APIs, Supabase, authentication flows and database-driven interfaces.' },
  { icon: Smartphone, title: 'Responsive & accessible', text: 'Mobile-first layouts, semantic markup, keyboard-friendly controls and accessible states.' }
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return <div className="site-shell">
    <header className="nav-wrap">
      <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">F.</span><span>PORTFOLIO<span className="brand-dot">/</span></span></a>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
        {[['About','#about'],['Projects','#projects'],['Skills','#skills'],['Contact','#contact']].map(([label,href]) =>
          <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
        <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15}/></a>
      </nav>
    </header>

    <main>
      <section className="hero section" id="home">
        <div className="hero-copy">
          <motion.div initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.5}} className="eyebrow"><span className="status-dot"/> AVAILABLE FOR OPPORTUNITIES</motion.div>
          <motion.h1 initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{duration:.6,delay:.08}}>Building digital<br/><span>experiences</span><br/>that feel right.</motion.h1>
          <motion.p className="hero-lead" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.25}}>I'm a frontend developer who enjoys turning ideas into responsive, useful and visually polished web experiences.</motion.p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
            <a className="text-link" href="#contact">Get in touch <ArrowDownRight size={16}/></a>
          </div>
          <div className="hero-meta"><span>BASED IN THAILAND</span><span className="meta-line"/><span>REACT · JAVASCRIPT · CSS</span></div>
        </div>
        <motion.div className="hero-art" initial={{opacity:0,scale:.92,rotate:2}} animate={{opacity:1,scale:1,rotate:0}} transition={{duration:.7,delay:.15}}>
          <div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/>
          <div className="art-card">
            <div className="art-card-top"><span>DEVELOPER / 001</span><Sparkles size={17}/></div>
            <div className="code-window">
              <div className="window-dots"><i/><i/><i/></div>
              <div className="code-lines">
                <p><b>const</b> developer = {'{'}</p>
                <p className="indent"><em>focus</em>: <strong>'frontend'</strong>,</p>
                <p className="indent"><em>tools</em>: [</p>
                <p className="indent double"><strong>'React'</strong>, <strong>'JS'</strong>,</p>
                <p className="indent double"><strong>'HTML'</strong>, <strong>'CSS'</strong></p>
                <p className="indent">],</p>
                <p className="indent"><em>mindset</em>: <strong>'keep learning'</strong></p>
                <p>{'}'}</p>
              </div>
            </div>
            <div className="art-card-bottom"><span>IDEAS → INTERFACES</span><span>✳ 2026</span></div>
          </div>
          <div className="floating-chip chip-a"> <span className="chip-icon">⚛</span> React</div>
          <div className="floating-chip chip-b"><span className="chip-icon">✳</span> Creative UI</div>
          <div className="art-sticker">LET'S<br/>BUILD<span>↗</span></div>
        </motion.div>
        <a className="scroll-cue" href="#about"><span/> SCROLL TO EXPLORE</a>
      </section>

      <section className="about section" id="about">
        <div className="section-label"><span>01 / ABOUT</span><span className="label-rule"/></div>
        <div className="about-grid">
          <h2>Curious by nature.<br/><span>Developer by choice.</span></h2>
          <div className="about-text"><p className="large-copy">I enjoy creating websites that balance clean design with practical functionality.</p><p>My work includes responsive React interfaces, interactive components and projects that connect frontend experiences with real data. I care about details, usability and writing code that is easy to understand and improve.</p><p>I'm always learning, experimenting and looking for opportunities to contribute to meaningful products.</p><a className="underlined-link" href="#contact">More about working together <ArrowUpRight size={16}/></a></div>
        </div>
      </section>

      <section className="projects section" id="projects">
        <div className="section-label"><span>02 / SELECTED WORK</span><span className="label-rule"/></div>
        <div className="section-heading"><h2>Projects with<br/><span>a purpose.</span></h2><p>A selection of web application concepts and prototypes I've worked on.</p></div>
        <div className="project-grid">
          {projects.map((p,i) => <motion.article className="project-card" key={p.number} initial={{opacity:0,y:22}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{delay:i*.06}}>
            <div className={`project-visual ${p.color}`}><span className="project-number">{p.number} / 06</span><div className="project-monogram">{p.mark}</div><span className="visual-caption">DIGITAL PRODUCT<br/>DESIGN & BUILD</span><div className="visual-cross">✳</div></div>
            <div className="project-info"><div className="project-type">{p.type}</div><div className="project-title-row"><h3>{p.name}</h3><a href={p.url} aria-label={`Discuss ${p.name}`}><ArrowUpRight size={19}/></a></div><p>{p.description}</p><div className="tag-list">{p.tags.map(t=><span key={t}>{t}</span>)}</div></div>
          </motion.article>)}
        </div>
        <p className="project-note">Project descriptions represent portfolio prototypes and development work. Add live demo and repository links when available.</p>
      </section>

      <section className="skills section" id="skills">
        <div className="section-label"><span>03 / WHAT I DO</span><span className="label-rule"/></div>
        <div className="section-heading"><h2>Tools for turning<br/><span>ideas into reality.</span></h2><p>My current toolkit for building modern web experiences.</p></div>
        <div className="skill-grid">{skills.map((s,i)=>{const Icon=s.icon;return <div className="skill-card" key={s.title}><div className="skill-top"><span>0{i+1}</span><Icon size={22}/></div><h3>{s.title}</h3><p>{s.text}</p></div>})}</div>
        <div className="tech-stack"><span>CORE STACK</span>{['React','JavaScript','HTML5','CSS3','Vite','Git & GitHub','Supabase','REST APIs'].map(x=><b key={x}>{x}</b>)}</div>
      </section>

      <section className="contact section" id="contact">
        <div className="section-label"><span>04 / CONTACT</span><span className="label-rule"/></div>
        <div className="contact-inner"><div><div className="eyebrow"><span className="status-dot"/> OPEN TO WORK</div><h2>Have a project<br/>in <span>mind?</span></h2><p>I'm interested in frontend developer opportunities, collaborations and projects where I can keep growing.</p></div><div className="contact-panel"><span className="panel-label">START A CONVERSATION</span><a className="email-link" href="mailto:your.email@example.com">your.email@example.com <ArrowUpRight/></a><div className="social-links"><a href="https://github.com/" target="_blank" rel="noreferrer"><Github size={17}/> GitHub <ExternalLink size={13}/></a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn <ExternalLink size={13}/></a></div><div className="contact-hint"><Mail size={15}/> Replace this email and social links with your own.</div></div></div>
      </section>
    </main>
    <footer><a className="brand" href="#home"><span className="brand-mark">F.</span><span>PORTFOLIO<span className="brand-dot">/</span></span></a><span>DESIGNED & BUILT WITH CARE · 2026</span><a href="#home">BACK TO TOP ↑</a></footer>
  </div>
}

export default App
