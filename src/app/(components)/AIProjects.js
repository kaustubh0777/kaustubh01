import Image from "next/image";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { Tags } from "./PortfolioSections";

const projects = [
  {
    title: "ResumeRank",
    img: "/assets/resumerank-cover.jpg",
    github: "https://github.com/kaustubh0777/ResumeRank-AI-Powered-Resume-Screening-and-Candidate-Ranking",
    demo: "https://resumerank-ai-three.vercel.app",
    type: "Generative AI · LLM Applications",
    description: "AI-powered résumé screening and candidate ranking. Extracts job requirements and evaluates PDF or DOCX résumés using structured LLM responses, highlighting matching skills, skill gaps and candidate scores for human review.",
    stack: ["Python", "FastAPI", "Groq", "GPT-OSS 120B", "Pydantic"],
    featured: true,
  },
  {
    title: "Face Recognition Attendance",
    img: "/assets/vision-cover.jpg",
    github: "https://github.com/kaustubh0777/face_recognition",
    type: "Computer Vision",
    description: "Computer vision project applying face recognition to attendance tracking.",
  },
  {
    title: "Finance Chatbot (Rasa)",
    img: "/assets/conversation-cover.jpg",
    github: "https://github.com/kaustubh0777/rasa_chatbot",
    type: "Conversational AI",
    description: "Conversational NLP application using the Rasa chatbot framework.",
  },
];

export default function AIProjects() {
  return (
    <div className="project-grid">
      {projects.map(project => (
        <article className={`project-card${project.featured ? " project-card-featured" : ""}`} key={project.title}>
          <div className="project-image">
            <Image src={project.img} alt="" fill sizes="(max-width: 760px) 100vw, 50vw" className="object-cover" />
          </div>
          <div className="project-info">
            <p className="mono">{project.type}</p>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            {project.stack && <Tags items={project.stack} />}
            <div className="project-links">
              <a href={project.github} target="_blank" rel="noreferrer"><FiGithub /> Source code</a>
              {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live demo <FiArrowUpRight /></a>}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
