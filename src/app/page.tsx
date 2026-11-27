import { site, upcomingTools } from "@/lib/site";

import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>Phase 1 · Foundation</p>
        <h1 className={styles.title}>{site.name}</h1>
        <p className={styles.tagline}>{site.tagline}</p>
      </header>

      <section aria-labelledby="coming-soon">
        <h2 id="coming-soon" className={styles.sectionTitle}>
          Coming soon
        </h2>
        <ul className={styles.tools}>
          {upcomingTools.map((tool) => (
            <li key={tool.name} className={styles.tool}>
              <h3 className={styles.toolName}>{tool.name}</h3>
              <p className={styles.toolDescription}>{tool.description}</p>
            </li>
          ))}
        </ul>
      </section>

      <footer className={styles.footer}>
        <a href={site.githubUrl} target="_blank" rel="noopener noreferrer">
          Source on GitHub
        </a>
        <a href={site.linkedinUrl} target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
      </footer>
    </main>
  );
}
