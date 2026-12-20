import { Experience, Skills, Certifications, SectionHeading, ContactCTA } from "../(components)/PortfolioSections";

export const metadata = { title: "About" };

export default function AboutPage() {
  return <main id="main-content" className="shell">
    <header className="page-heading"><p className="eyebrow">About me</p><h1>Kaustubh Pathak, AI Engineer.</h1><p>I build production AI agents, LLM evaluation pipelines and Python backends. My background combines applied AI development at Accenture and backend engineering at Tata Steel. I’m interested in reliable agentic AI, retrieval-augmented generation and cloud-native AI applications.</p></header>
    <section className="portfolio-section"><SectionHeading eyebrow="Career" title="Professional experience" /><Experience /></section>
    <section className="portfolio-section"><SectionHeading eyebrow="Expertise" title="Technical skills" /><Skills /></section>
    <section className="portfolio-section"><SectionHeading eyebrow="Education" title="Academic background" /><article className="premium-card"><p className="mono">2019 – 2023 · Indore, India</p><h3 className="text-2xl font-bold mt-3">Medi-Caps University</h3><p className="mt-2 text-[var(--text-secondary)]">B.Tech, Computer Science and Engineering · CGPA 8.49 / 10</p></article></section>
    <section className="portfolio-section"><SectionHeading eyebrow="Credentials" title="Certifications & awards">Accenture Visionary Award, Tech Week Star and recognition among the top 500 Claude Architect Certified professionals at Accenture.</SectionHeading><Certifications /></section>
    <ContactCTA />
  </main>;
}
