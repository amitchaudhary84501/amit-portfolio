import React, {useState,useEffect} from 'react';
import {createRoot} from 'react-dom/client';
import './styles.css';
const PROJECTS = [
 {slug:'hrms',number:'01',name:'Workforce HRMS',kind:'Full-stack · Android',summary:'Employees, leave and payroll.',desc:'A multi-company Human Resource Management System; connecting Android workflows with a C# backend and relational data.',role:'Built Android screens, REST APIs and backend data models, including role-based workflows and local QA.',features:['Multi-company and role-based access','Employee, attendance and leave workflows','Payroll processing and notifications'],stack:['Java','XML','ASP.NET Core','C#','EF Core','SQL Server','JWT'],accent:'cyan',images:[{src:'/images/hrms-admin.png',caption:'Admin dashboard · synthetic QA'},{src:'/images/hrms-modules.png',caption:'Modules screen · synthetic QA'}]},
 {slug:'sikarwarmart',number:'02',name:'SikarwarMart',kind:'Android · E-commerce',summary:'Catalog, cart and checkout.',desc:'A customer-facing native Android shopping app with API-powered catalog, wishlist, cart, checkout and order flows.',role:'Implemented native Java/XML customer screens, integrated the existing REST API and tested the shopping experience.',features:['Categories, search and product detail','Wishlist and cart integration','COD checkout and order tracking'],stack:['Java','XML','Android Studio','REST APIs','RecyclerView','JSON'],accent:'violet',images:[{src:'/images/sikarwarmart-home.png',caption:'Home screen - actual Android emulator'},{src:'/images/sikarwarmart-categories.png',caption:'Categories and shopping navigation - actual Android emulator'}]},
 {slug:'portfolio',number:'03',name:'Personal Developer Portfolio',kind:'Personal · UI/UX',summary:'Responsive developer portfolio.',desc:'An interactive, responsive portfolio designed in Figma and implemented in React to showcase projects, technical strengths and professional experience.',role:'Defined information architecture, designed the responsive Figma prototype and built the React interface. Deployed on Vercel with automatic GitHub updates.',features:['Interactive case-study pages','Responsive desktop and mobile layouts','Qualitative skills and email contact form'],stack:['Figma','React','JavaScript','HTML','CSS'],accent:'blue',images:[{src:'/images/portfolio-home.png',caption:'Desktop home page - actual local preview'}]}
];
const SKILLS=[
 {name:'Frontend',items:[['HTML / CSS / Bootstrap','Hands-on'],['JavaScript / jQuery','Hands-on'],['Responsive UI','Hands-on'],['React','Basic']]},
 {name:'Backend & data',items:[['C# / ASP.NET Core','Project experience'],['EF Core / REST APIs','Project experience'],['SQL Server','Hands-on'],['MySQL','Knowledge']]},
 {name:'Android & architecture',items:[['Java / XML','Hands-on'],['Android Studio','Hands-on'],['JWT / Role-based access','Project experience'],['Figma','Project experience']]}
];
const levels={'Hands-on':4,'Project experience':3,'Knowledge':2,'Basic':1};
const LINKS={linkedin:'https://www.linkedin.com/in/amitchaudhary84501',github:'https://github.com/amitchaudhary84501',email:'amitchaudhary84501@gmail.com'};
const href=(path)=>path===''?'#/':'#/'+path;
function useRoute(){const get=()=>window.location.hash.replace(/^#\/?/,'');const [route,setRoute]=useState(get);useEffect(()=>{const on=()=>{setRoute(get());window.scrollTo({top:0,behavior:'instant'});};window.addEventListener('hashchange',on);return()=>window.removeEventListener('hashchange',on)},[]);return route;}
function Header({route}){return <header><nav className="shell nav" aria-label="Main navigation"><a className="brand" href={href('')}><span className="monogram">AC.</span><span>AMIT CHAUDHARY</span></a><div className="navlinks"><a className={!route?'active':''} href={href('')}>Home</a><a href={href('projects')}>Projects</a><a className={route==='skills'?'active':''} href={href('skills')}>Skills</a><a className={(route==='contact'||route==='contact/sent')?'active':''} href={href('contact')}>Contact</a></div></nav></header>}
function Button({to,children,secondary=false,...props}){return <a className={'button '+(secondary?'secondary':'')} href={to} {...props}>{children}</a>}
function Kicker({children}){return <div className="kicker"><i/>{children}</div>}
function Architecture(){return <div className="architecture" aria-label="System architecture illustration"><div className="orb"/><div className="floating tag dotnet">{'{ C# / .NET }'}</div><div className="glass architecture-card"><Kicker>&lt; SYSTEM ARCHITECTURE /&gt;</Kicker><h2>From idea to<br/>working system.</h2>{['UI · Android / Web','API · ASP.NET Core','Data · SQL Server'].map((x,i)=><div className={'flow flow-'+i} key={x}><i/>0{i+1} {x}</div>)}</div><div className="floating tag java">{'</> JAVA'}</div></div>}
function Mini({project}){return <div className={'preview '+project.accent}><div className="window"><div className="window-dots"><i/><i/><i/></div><div className="window-body"><span className="tiny">{project.kind.toUpperCase()}</span><strong>{project.slug==='hrms'?'People operations':project.slug==='portfolio'?'Build software. Connect systems.':project.name}</strong><div className="mini-bars"><i/><i/><i/></div><span className="tiny muted">Illustrative preview</span></div></div></div>}
function ProjectCards(){return <div className="project-grid">{PROJECTS.map(p=><a key={p.slug} className={'glass project-card '+p.accent} href={href('project/'+p.slug)}><Mini project={p}/><p className="eyebrow">{p.number} / {p.kind.toUpperCase()}</p><h3>{p.name}</h3><p className="muted summary">{p.summary}</p><span className="case-link">View case study <span>↗</span></span></a>)}</div>}
function Home(){return <><section className="hero"><div className="shell hero-inner"><div><span className="availability"><i/>OPEN TO DEVELOPER ROLES</span><p className="eyebrow muted role">FULL-STACK DEVELOPER / INDIA</p><h1>Design the UI.<br/>Build the engine.</h1><h2>Hi, I’m Amit Chaudhary.</h2><p className="intro">Android, ASP.NET Core APIs and SQL — I connect real-world workflows to reliable software.</p><div className="actions"><Button to={href('projects')}>Explore work ↓</Button><Button secondary to={href('contact')}>Contact me ↗</Button></div></div><Architecture/></div></section><section className="shell section"><Kicker>01 / SELECTED WORK</Kicker><h2>Selected work. Real application flows.</h2><p className="muted">Three projects. Open a card to view its case study.</p><ProjectCards/></section></>}
function Projects(){return <section className="shell section page"><Kicker>01 / SELECTED WORK</Kicker><h1>Selected work.</h1><p className="lead">Real application flows, considered interfaces and the systems behind them.</p><ProjectCards/><Button secondary to={href('')}>← Back home</Button></section>}
function ScreenshotGallery({project}){const [unavailable,setUnavailable]=useState({});return project.images.length?<div className="gallery">{project.images.map(x=><figure key={x.src}>{!unavailable[x.src]?<img src={x.src} alt={x.caption} onError={()=>setUnavailable({...unavailable,[x.src]:true})}/>:<div className="asset-placeholder">QA screenshot not yet attached</div>}<figcaption>{x.caption}</figcaption></figure>)}</div>:<><Mini project={project}/><p className="muted">Illustrative UI concept · not an actual project screenshot.</p></>}
function Detail({project}){const next=PROJECTS[PROJECTS.indexOf(project)+1];return <section className="shell section page"><Button secondary to={href('projects')}>← Back to projects</Button><Kicker>{project.number} / CASE STUDY · {project.kind.toUpperCase()}</Kicker><h1>{project.name}</h1><p className="lead">{project.desc}</p><div className="detail-grid"><article className="glass panel preview-panel"><h2>Project preview</h2><ScreenshotGallery project={project}/></article><div className="detail-side"><article className="glass panel"><h2>My contribution</h2><p className="muted">{project.role}</p></article><article className="glass panel"><h2>Key features</h2><ul>{project.features.map(f=><li key={f}>{f}</li>)}</ul></article><article className="glass panel"><h2>Tech stack</h2><div className="chips">{project.stack.map(s=><span key={s}>{s}</span>)}</div></article></div></div><div className="actions spread"><Button secondary to={href('projects')}>← Back to projects</Button><Button to={href(next?'project/'+next.slug:'')}>{next?'Next project →':'Home →'}</Button></div></section>}
function Skills(){return <section className="shell section page"><Kicker>02 / TECHNICAL STACK</Kicker><h1>Skills that build systems.</h1><p className="lead">Qualitative proficiency based on practical and project exposure; not measured percentages.</p><div className="skill-grid">{SKILLS.map((group,i)=><article className="glass panel skill-card" key={group.name}><p className="eyebrow">0{i+1}</p><h2>{group.name}</h2>{group.items.map(([name,level])=><div className="skill-row" key={name}><div className="skill-label"><span>{name}</span><span className={'level level-'+levels[level]}>{level}</span></div><div className="skill-bar" aria-label={name+': '+level}>{[1,2,3,4].map(n=><i key={n} className={n<=levels[level]?'filled level-'+levels[level]:''}/>)}</div></div>)}</article>)}</div><p className="muted">Levels: Hands-on · Project experience · Knowledge · Basic</p><Button secondary to={href('')}>← Back home</Button></section>}
function Contact({sent=false}){
  return <section className="shell section page">
    <Kicker>03 / CONTACT</Kicker>
    <div className="contact-grid">
      <div>
        <h1>Let's build<br/>something useful.</h1>
        <p className="lead">Open to .NET, Android and full-stack development roles.</p>
        <div className="contact-links">
          <a className="glass contact-link" href={'mailto:'+LINKS.email}><span>EMAIL</span>{LINKS.email}</a>
          <a className="glass contact-link" href={LINKS.linkedin} target="_blank" rel="noreferrer"><span>LINKEDIN</span>LinkedIn profile ↗</a>
          <a className="glass contact-link" href={LINKS.github} target="_blank" rel="noreferrer"><span>GITHUB</span>GitHub profile ↗</a>
        </div>
      </div>
      {sent ? <div className="glass panel contact-form" role="status">
        <Kicker>THANK YOU</Kicker><h2>Message submitted.</h2>
        <p className="muted">Thanks for reaching out. I will get back to you as soon as I can.</p>
        <Button to={href('contact')}>Send another message</Button>
      </div> : <form className="glass panel contact-form" action={'https://formsubmit.co/'+LINKS.email} method="POST">
        <h2>Send a message</h2>
        <p className="muted">Send your message directly to my inbox.</p>
        <input type="hidden" name="_subject" value="New portfolio contact message"/>
        <input type="hidden" name="_template" value="table"/>
        <input type="hidden" name="_next" value="https://amit-chaudhary-portfolio.vercel.app/#/contact/sent"/>
        <input type="text" name="_honey" hidden tabIndex={-1} autoComplete="off"/>
        <div className="field-grid">
          <label>Full name<input name="name" placeholder="Your name" autoComplete="name" maxLength={120} required/></label>
          <label>Email<input name="email" type="email" placeholder="you@example.com" autoComplete="email" maxLength={254} required/></label>
        </div>
        <label>Subject<input name="subject" placeholder="Opportunity / project" maxLength={160} required/></label>
        <label>Message<textarea name="message" rows="5" placeholder="Tell me what you have in mind." maxLength={5000} required/></label>
        <p className="muted" style={{fontSize:12}}>Messages are processed by <a href="https://formsubmit.co/" target="_blank" rel="noreferrer" style={{textDecoration:'underline'}}>FormSubmit</a> and forwarded to my inbox. Please do not include sensitive information.</p>
        <button className="button" type="submit">Send message →</button>
      </form>}
    </div>
    <Button secondary to={href('')}>← Back home</Button>
  </section>
}
function Footer(){return <footer><div className="shell footer-inner"><div><h2>Amit Chaudhary</h2><p>Full Stack Developer · Sikarwar Tech · BCA · Mathura, India</p><div className="actions"><Button secondary to={href('skills')}>View skills ↗</Button><Button secondary to={href('contact')}>Contact ↗</Button></div></div><div className="footer-links"><a href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a><a href={LINKS.github} target="_blank" rel="noreferrer">GitHub ↗</a></div></div></footer>}
function App(){const route=useRoute();let p=PROJECTS.find(x=>route==='project/'+x.slug);let body=route==='skills'?<Skills/>:(route==='contact'||route==='contact/sent')?<Contact sent={route==='contact/sent'}/>:route==='projects'?<Projects/>:p?<Detail project={p}/>:<Home/>;return <><Header route={route}/><main key={route} className="route">{body}</main><Footer/></>}
createRoot(document.getElementById('root')).render(<App/>);