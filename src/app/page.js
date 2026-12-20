import Link from "next/link";
import { FiArrowRight, FiArrowUpRight, FiDownload, FiCpu, FiDatabase, FiCloud, FiCheckCircle } from "react-icons/fi";
import { profile, focusAreas, experience } from "./profile";
import { Skills, Certifications, SectionHeading, SocialLinks, ContactCTA } from "./(components)/PortfolioSections";
import AIProjects from "./(components)/AIProjects";
import NeuralArtwork from "./(components)/NeuralArtwork";

const focusIcons = { agent: FiCpu, retrieval: FiDatabase, eval: FiCheckCircle, cloud: FiCloud };

function EngineeringFocus() {
  return (
    <section className="focus-strip" aria-label="AI engineering specializations">
      {focusAreas.map(area => {
        const Icon = focusIcons[area.icon];
        return (
          <article className="focus-item" key={area.title}>
            <span className="focus-icon"><Icon size={21} /></span>
            <div><h2>{area.title}</h2><p>{area.description}</p></div>
          </article>
        );
      })}
    </section>
  );
}

export default function Home() {
  return (
    <main id="main-content" className="shell">
      <section className="hero">
        <div className="hero-content">
          <div className="availability"><span className="status-dot" /> Open to AI engineering roles</div>
          <p className="hero-name">Hi, I’m Kaustubh Pathak.</p>
          <h1>AI Engineer.<br /><span>Building intelligent<br className="hero-line-break" /> systems.</span></h1>
          <p className="hero-description">I build intelligent agents, LLM-powered applications and reliable AI infrastructure. From experimentation to production, I bring 2+ years of engineering experience.</p>
          <div className="hero-actions">
            <Link className="primary-button" href="#work">Explore my projects <FiArrowRight /></Link>
            <a className="secondary-button" href={profile.resume} download><FiDownload /> Resume</a>
          </div>
          <SocialLinks />
        </div>
        <NeuralArtwork />
      </section>
      <EngineeringFocus />
      <section id="experience" className="portfolio-section">
        <SectionHeading eyebrow="Career" title="Professional experience" action={<Link className="text-link" href="/about">More about my experience <FiArrowUpRight /></Link>} />
        <div className="career-grid">
          {experience.map(job => (
            <article className="career-card" key={job.company}>
              <div className="career-mark" aria-hidden="true">{job.company.charAt(0)}</div>
              <div className="career-detail">
                <p className="mono">{job.period}</p>
                <h3>{job.company}</h3>
                <p>{job.role}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section id="work" className="portfolio-section">
        <SectionHeading eyebrow="Personal projects" title="Applied AI projects" action={<Link className="text-link" href="/projects">View projects <FiArrowUpRight /></Link>} />
        <AIProjects />
      </section>
      <section id="skills" className="portfolio-section">
        <SectionHeading eyebrow="Technical expertise" title="My engineering toolkit" />
        <Skills />
      </section>
      <section className="portfolio-section">
        <SectionHeading eyebrow="Credentials" title="Certifications & recognition">Visionary Award, Tech Week Star and recognized among Accenture’s top 500 Claude Architect Certified professionals.</SectionHeading>
        <Certifications />
      </section>
      <ContactCTA />
    </main>
  );
}
