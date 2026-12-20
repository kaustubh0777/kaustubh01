import Link from "next/link";
import { FiArrowUpRight, FiArrowRight, FiGithub, FiLinkedin, FiMail, FiAward } from "react-icons/fi";
import TextToSpeechReader from "./TextToSpeechReader";
import { experience, skills, certifications, profile } from "../profile";

export function Tags({ items }) {
  return <div className="tags">{items.map(item => <span key={item}>{item}</span>)}</div>;
}

export function SectionHeading({ eyebrow, title, children, action }) {
  return <div className="section-heading">
    <div><p className="eyebrow">{eyebrow}</p><h2>{title}</h2>{children && <p className="section-description">{children}</p>}</div>
    {action}
  </div>;
}

export function Experience() {
  return <div className="experience-list">{experience.map(job => <article className="experience-row" key={job.company}>
    <div className="job-meta"><p className="mono">{job.period}</p><h3>{job.company}</h3><p>{job.role}</p><span>{job.location}</span></div>
    <div><ul>{job.points.map(point => <li key={point}>{point}</li>)}</ul><Tags items={job.stack} /></div>
  </article>)}</div>;
}

export function Skills() {
  return <div className="skill-grid">{skills.map(skill => <article className="skill-card" key={skill.title}><h3>{skill.title}</h3><Tags items={skill.items} /></article>)}</div>;
}

export function Certifications() {
  return <div className="cert-grid">{certifications.map(cert => <div className="cert-item" key={cert}><FiAward size={21} /><span>{cert}</span></div>)}</div>;
}

export function SocialLinks() {
  return <div className="social-links">
    <a href={profile.github} target="_blank" rel="noreferrer"><FiGithub /> GitHub <FiArrowUpRight /></a>
    <a href={profile.linkedin} target="_blank" rel="noreferrer"><FiLinkedin /> LinkedIn <FiArrowUpRight /></a>
    <a href={`mailto:${profile.email}`}><FiMail /> Email</a>
  </div>;
}

export function Footer() {
  return <footer className="site-footer shell"><div><strong>Kaustubh Pathak</strong><p>AI Engineer · India</p></div><SocialLinks /><div className="footer-controls"><TextToSpeechReader /><span>© {new Date().getFullYear()}</span></div></footer>;
}

export function ContactCTA() {
  return <section className="contact-cta"><div><p className="eyebrow"><span className="status-dot" /> Open to AI engineering roles</p><h2>Let’s build reliable AI systems.</h2><p>I’m interested in LLM applications, agentic AI and production AI engineering opportunities.</p></div><Link className="primary-button" href="/contact">Get in touch <FiArrowRight /></Link></section>;
}
