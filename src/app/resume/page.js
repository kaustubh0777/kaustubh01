import { FiDownload, FiArrowUpRight } from "react-icons/fi";
import { profile } from "../profile";
import { Experience, Skills, Certifications, SectionHeading } from "../(components)/PortfolioSections";

export const metadata = { title: "Resume" };

export default function ResumePage() {
  return <main id="main-content" className="shell">
    <header className="page-heading"><p className="eyebrow">Resume</p><h1>AI Engineer résumé</h1><p>Professional experience, certifications and technical expertise in production AI engineering.</p>
      <div className="hero-actions"><a className="primary-button" href={profile.resume} download><FiDownload /> Download PDF</a><a className="secondary-button" href={profile.resume} target="_blank" rel="noreferrer">Open PDF <FiArrowUpRight /></a></div>
    </header>
    <div className="resume-preview"><iframe src={profile.resume} title="Kaustubh Pathak AI Engineer résumé" /></div>
    <section className="portfolio-section"><SectionHeading eyebrow="Career" title="Experience" /><Experience /></section>
    <section className="portfolio-section"><SectionHeading eyebrow="Expertise" title="Technical skills" /><Skills /></section>
    <section className="portfolio-section"><SectionHeading eyebrow="Credentials" title="Certifications" /><Certifications /></section>
  </main>;
}
