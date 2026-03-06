import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SectionHeader } from "./SectionHeader";
import { education } from "../data/education";
import styles from "./JourneyTimeline.module.css";

const logoMap = {
  md: "/logo-um.png",
  ms: "/logo-gt.png",
  bs: "/logo-gt.png",
};

function ChevronIcon({ isOpen }) {
  return (
    <motion.svg
      width="16"
      height="16"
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

export function JourneyTimeline() {
  const [expandedId, setExpandedId] = useState(null);

  const toggleExpand = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="education" className={styles.section}>
      <SectionHeader number="03">Education</SectionHeader>

      <div className={styles.timeline}>
        <motion.div
          className={styles.line}
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />

        {education.map((edu, i) => {
          const isCurrent = i === 0;
          const logo = logoMap[edu.id];
          const isOpen = expandedId === edu.id;
          const hasDetails = edu.details && edu.details.length > 0;

          return (
            <div key={edu.id} className={styles.entry}>
              <motion.div
                className={`${styles.dot} ${isCurrent ? styles.dotFilled : styles.dotHollow}`}
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  type: "spring",
                  stiffness: 400,
                  damping: 20,
                  delay: i * 0.08,
                }}
              />

              <motion.div
                className={`${styles.card} ${isOpen ? styles.cardOpen : ""}`}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.08,
                  ease: "easeOut",
                }}
                onClick={() => hasDetails && toggleExpand(edu.id)}
                style={{ cursor: hasDetails ? "pointer" : "default" }}
                role={hasDetails ? "button" : undefined}
                tabIndex={hasDetails ? 0 : undefined}
                onKeyDown={(e) => {
                  if (hasDetails && e.key === "Enter") toggleExpand(edu.id);
                }}
              >
                <div className={styles.cardHeader}>
                  <div className={styles.cardHeaderLeft}>
                    {logo && (
                      <img
                        src={logo}
                        alt={edu.institution}
                        className={styles.logo}
                      />
                    )}
                    <div>
                      <div className={styles.years}>{edu.years}</div>
                      <h3 className={styles.degree}>{edu.degree}</h3>
                      <p className={styles.institution}>{edu.institution}</p>
                    </div>
                  </div>
                  {hasDetails && <ChevronIcon isOpen={isOpen} />}
                </div>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      style={{ overflow: "hidden" }}
                    >
                      <div className={styles.detailsInner}>
                        {edu.details.map((d) => (
                          <div key={d.label} className={styles.detailRow}>
                            <span className={styles.detailLabel}>
                              {d.label}
                            </span>
                            <span className={styles.detailValue}>
                              {d.value}
                            </span>
                          </div>
                        ))}
                        {edu.coursework && edu.coursework.length > 0 && (
                          <div className={styles.coursework}>
                            <span className={styles.courseworkLabel}>
                              Key Coursework
                            </span>
                            <div className={styles.courseworkTags}>
                              {edu.coursework.map((c) => (
                                <span key={c} className={styles.courseworkTag}>
                                  {c}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
