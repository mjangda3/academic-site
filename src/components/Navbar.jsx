import { useState, useEffect } from "react";
import styles from "./Navbar.module.css";

const sections = [
  { id: "about", label: "About" },
  { id: "news", label: "News" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "leadership", label: "Leadership" },
  { id: "research", label: "Research" },
  { id: "publications", label: "Pubs" },
  { id: "abstracts", label: "Abstracts" },
];

export function Navbar() {
  const [visible, setVisible] = useState(false);
  const [activeId, setActiveId] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  // Show navbar after scrolling past hero (~300px)
  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll spy — track which section is in view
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

  const handleClick = () => {
    setMobileOpen(false);
  };

  return (
    <nav className={`${styles.nav} ${visible ? styles.navVisible : ""}`}>
      <div className={styles.inner}>
        <a href="#" className={styles.brand} onClick={handleClick}>
          MJ
        </a>
        <div className={styles.links}>
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className={`${styles.link} ${activeId === s.id ? styles.linkActive : ""}`}
            >
              {s.label}
            </a>
          ))}
        </div>
        <div className={styles.hamburger}>
          <button
            className={styles.themeBtn}
            onClick={() => setMobileOpen((p) => !p)}
            aria-label="Toggle menu"
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              {mobileOpen ? (
                <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              ) : (
                <path d="M2 4h12M2 8h12M2 12h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>
      {mobileOpen && (
        <div className={styles.mobileMenu}>
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className={`${styles.link} ${activeId === s.id ? styles.linkActive : ""}`}
              onClick={handleClick}
            >
              {s.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
