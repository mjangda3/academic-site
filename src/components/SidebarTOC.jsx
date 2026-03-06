import { useState, useEffect } from "react";
import styles from "./SidebarTOC.module.css";

const sections = [
  { id: "about", label: "About" },
  { id: "news", label: "News" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "leadership", label: "Leadership" },
  { id: "research", label: "Research" },
  { id: "publications", label: "Publications" },
  { id: "abstracts", label: "Abstracts" },
];

export function SidebarTOC() {
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    for (const s of sections) {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <aside className={styles.sidebar}>
      <a href="#" className={styles.brand}>
        Mateen Jangda
      </a>
      <ul className={styles.nav}>
        {sections.map((s) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              className={`${styles.link} ${activeId === s.id ? styles.linkActive : ""}`}
            >
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}
