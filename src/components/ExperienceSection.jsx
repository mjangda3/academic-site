import { motion } from "motion/react";
import { SectionHeader } from "./SectionHeader";
import { experience } from "../data/experience";
import styles from "./ExperienceSection.module.css";

export function ExperienceSection() {
  return (
    <section id="experience" className={styles.section}>
      <SectionHeader number="04">Work Experience</SectionHeader>
      <div className={styles.list}>
        {experience.map((exp, i) => (
          <motion.div
            key={exp.id}
            className={styles.card}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: i * 0.08, ease: "easeOut" }}
          >
            <div className={styles.header}>
              <h3 className={styles.company}>{exp.company}</h3>
              <span className={styles.years}>{exp.years}</span>
            </div>
            <p className={styles.role}>{exp.role}</p>
            <p className={styles.description}>{exp.description}</p>
            {exp.tech && (
              <div className={styles.techTags}>
                {exp.tech.map((t) => (
                  <span key={t} className={styles.techTag}>
                    {t}
                  </span>
                ))}
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
