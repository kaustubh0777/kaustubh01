import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "./globals.css";
import Navbar from "./(components)/Navbar";
import { ThemeProvider } from "./(components)/ThemeProvider";
import { Footer } from "./(components)/PortfolioSections";

export const metadata = {
  title: {
    default: "Kaustubh Pathak | AI Engineer",
    template: "%s | Kaustubh Pathak",
  },
  description: "AI Engineer at Accenture specializing in production AI agents, LLM evaluation, RAG, FastAPI and Google Cloud. Explore enterprise AI work, experience and certifications.",
  openGraph: {
    title: "Kaustubh Pathak | AI Engineer",
    description: "Building production AI agents, evaluation pipelines and scalable Python services.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return <html lang="en" suppressHydrationWarning><body>
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Navbar />
      {children}
      <Footer />
    </ThemeProvider>
  </body></html>;
}
