import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SectionHeader } from "./SectionHeader";
import { leadership } from "../data/leadership";
import styles from "./LeadershipSection.module.css";

function ChevronIcon({ isOpen }) {
  return (
    <motion.svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      className={styles.chevron}
      animate={{ rotate: isOpen ? 180 : 0 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
    >
      <path
        d="M4 6L8 10L12 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </motion.svg>
  );
}

export function LeadershipSection() {
  const [expandedId, setExpandedId] = useState(null);

  const toggle = (id) => setExpandedId((prev) => (prev === id ? null : id));

  return (
    <section id="leadership" className={styles.section}>
      <SectionHeader number="05">Leadership &amp; Involvement</SectionHeader>
      <div className={styles.grid}>
        {leadership.map((item, i) => {
          const isOpen = expandedId === item.id;
          const hasExpanded = item.expandedDetails != null;
          return (
            <motion.div
              key={item.id}
              className={`${styles.card} ${isOpen ? styles.cardOpen : ""}`}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.08, ease: "easeOut" }}
              onClick={() => hasExpanded && toggle(item.id)}
              style={{ cursor: hasExpanded ? "pointer" : "default" }}
              role={hasExpanded ? "button" : undefined}
              tabIndex={hasExpanded ? 0 : undefined}
              onKeyDown={(e) => {
                if (hasExpanded && e.key === "Enter") toggle(item.id);
              }}
            >
              <div className={styles.header}>
                <div>
                  <h3 className={styles.org}>{item.organization}</h3>
                  {item.tagline && (
                    <p className={styles.tagline}>{item.tagline}</p>
                  )}
                </div>
                <div className={styles.headerRight}>
                  <span className={styles.years}>{item.years}</span>
                  {hasExpanded && <ChevronIcon isOpen={isOpen} />}
                </div>
              </div>
              <p className={styles.role}>{item.role}</p>
              {item.description && (
                <p className={styles.description}>{item.description}</p>
              )}

              <AnimatePresence initial={false}>
                {isOpen && item.expandedDetails && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    style={{ overflow: "hidden" }}
                  >
                    <div className={styles.expandedInner}>
                      {item.expandedDetails.achievements && (
                        <ul className={styles.achievements}>
                          {item.expandedDetails.achievements.map((a, j) => (
                            <li key={j} className={styles.achievementItem}>
                              {a}
                            </li>
                          ))}
                        </ul>
                      )}
                      {item.expandedDetails.tech && (
                        <div className={styles.techTags}>
                          {item.expandedDetails.tech.map((t) => (
                            <span key={t} className={styles.techTag}>
                              {t}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
