import { motion } from "motion/react";
import styles from "./Footer.module.css";

const links = [
  { label: "Email", href: "mailto:mxj1049@med.miami.edu" },
  {
    label: "Google Scholar",
    href: "https://scholar.google.com/citations?hl=en&user=7dnZGioAAAAJ",
  },
  { label: "LinkedIn", href: "https://linkedin.com/in/mateenjangda" },
];

export function Footer() {
  return (
    <motion.footer
      className={styles.footer}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <svg className={styles.footerBg} viewBox="0 0 800 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {Array.from({ length: 40 }).map((_, i) => {
          const x = 20 + (i % 10) * 80;
          const y = 15 + Math.floor(i / 10) * 28;
          return (
            <circle key={i} cx={x} cy={y} r={1.5} fill="var(--gray-light)" opacity={0.6} />
          );
        })}
        {Array.from({ length: 12 }).map((_, i) => {
          const x1 = 60 + (i % 6) * 120;
          const y1 = 20 + Math.floor(i / 6) * 50;
          const x2 = x1 + 60 + (i % 3) * 20;
          const y2 = y1 + 15 - (i % 2) * 30;
          return (
            <line key={`l${i}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--gray-light)" strokeWidth={0.5} opacity={0.35} />
          );
        })}
      </svg>
      <div className={styles.footerContent}>
      <p className={styles.cta}>
        Interested in collaborating?{" "}
        <a href="mailto:mxj1049@med.miami.edu" className={styles.ctaLink}>
          Get in touch
        </a>
      </p>
      <nav className={styles.links}>
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target={link.href.startsWith("mailto") ? undefined : "_blank"}
            rel={
              link.href.startsWith("mailto")
                ? undefined
                : "noopener noreferrer"
            }
            className={styles.linkBtn}
          >
            {link.label}
          </a>
        ))}
      </nav>
      <p className={styles.copyright}>
        &copy; {new Date().getFullYear()} Mateen Jangda
      </p>
      </div>
    </motion.footer>
  );
}
