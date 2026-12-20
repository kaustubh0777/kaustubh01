import AIProjects from "../(components)/AIProjects";
import { SectionHeading, ContactCTA } from "../(components)/PortfolioSections";

export const metadata = {
  title: "AI Projects",
  description: "Explore Kaustubh Pathak’s personal AI projects in LLM applications, computer vision and conversational AI.",
};

export default function ProjectsPage() {
  return (
    <main id="main-content" className="shell">
      <header className="page-heading">
        <p className="eyebrow">Portfolio</p>
        <h1>AI engineering projects.</h1>
        <p>Personal projects in LLM applications, applied machine learning, computer vision and conversational AI.</p>
      </header>
      <section className="portfolio-section">
        <SectionHeading eyebrow="Personal projects" title="Applied AI & ML" />
        <AIProjects />
      </section>
      <ContactCTA />
    </main>
  );
}
