import { motion } from "motion/react";
import styles from "./Hero.module.css";

const interests = [
  "Critical Care Informatics",
  "Temporal Transformers",
  "LLM Safety",
  "Clinical NLP",
  "EHR Data",
];

const links = [
  { label: "Email", href: "mailto:mxj1049@med.miami.edu" },
  {
    label: "Google Scholar",
    href: "https://scholar.google.com/citations?hl=en&user=7dnZGioAAAAJ",
  },
  { label: "LinkedIn", href: "https://linkedin.com/in/mateenjangda" },
  { label: "ORCID", href: "https://orcid.org/0009-0005-8692-8508" },
];

// Dot grid: positions + which ones connect
const dots = [
  { x: 40, y: 20 }, { x: 95, y: 35 }, { x: 150, y: 15 },
  { x: 210, y: 45 }, { x: 270, y: 25 }, { x: 330, y: 50 },
  { x: 390, y: 18 }, { x: 450, y: 40 }, { x: 510, y: 22 },
  { x: 570, y: 55 }, { x: 630, y: 30 }, { x: 690, y: 48 },
  { x: 60, y: 70 }, { x: 130, y: 85 }, { x: 240, y: 90 },
  { x: 350, y: 80 }, { x: 420, y: 95 }, { x: 530, y: 75 },
  { x: 620, y: 88 }, { x: 710, y: 70 },
];
const lines = [
  [0, 1], [1, 2], [2, 4], [3, 5], [4, 6], [5, 7],
  [6, 8], [8, 10], [9, 11], [0, 12], [12, 13],
  [3, 14], [14, 15], [15, 16], [7, 17], [17, 18], [10, 19],
];
const accentDots = [3, 4, 5]; // teal cluster

export function Hero() {
  return (
    <header className={styles.hero}>
      <svg className={styles.heroBg} viewBox="0 0 750 110" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {lines.map(([a, b], i) => (
          <motion.line
            key={`l${i}`}
            x1={dots[a].x} y1={dots[a].y} x2={dots[b].x} y2={dots[b].y}
            stroke="var(--gray-light)" strokeWidth={0.6}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            transition={{ duration: 0.8, delay: 0.3 + i * 0.04 }}
          />
        ))}
        {dots.map((d, i) => (
          <motion.circle
            key={`d${i}`}
            cx={d.x} cy={d.y} r={1.8}
            fill={accentDots.includes(i) ? "var(--accent)" : "var(--gray-light)"}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: accentDots.includes(i) ? 0.5 : 0.7, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.2 + i * 0.03 }}
            style={{ transformOrigin: `${d.x}px ${d.y}px` }}
          />
        ))}
      </svg>
      <div className={styles.heroInner}>
        <motion.img
          src="/headshot.jpeg"
          alt="Mateen Jangda"
          className={styles.headshot}
          initial={{ scale: 0.96 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
        <div className={styles.heroText}>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            Mateen Jangda
          </motion.h1>
          <motion.p
            className={styles.subtitle}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1, ease: "easeOut" }}
          >
            M.D. Candidate &middot; University of Miami Miller School of
            Medicine
          </motion.p>
          <motion.p
            className={styles.affiliation}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18, ease: "easeOut" }}
          >
            AIMS Lab &middot; Icahn School of Medicine at Mount Sinai
          </motion.p>
          <div className={styles.interests}>
            {interests.map((tag, i) => (
              <motion.span
                key={tag}
                className={styles.interest}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{
                  duration: 0.3,
                  delay: 0.22 + i * 0.05,
                  ease: "easeOut",
                }}
              >
                {tag}
              </motion.span>
            ))}
          </div>
          <nav className={styles.links}>
            {links.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("mailto") ? undefined : "_blank"}
                rel={
                  link.href.startsWith("mailto")
                    ? undefined
                    : "noopener noreferrer"
                }
                className={styles.linkBtn}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.35,
                  delay: 0.26 + i * 0.06,
                  ease: "easeOut",
                }}
              >
                {link.label}
              </motion.a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
