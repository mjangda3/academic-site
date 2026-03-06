import { motion } from "motion/react";
import { awards } from "../data/awards";
import { SectionHeader } from "./SectionHeader";
import { iconMap } from "./icons/SectionIcons";
import styles from "./AwardsSection.module.css";

export default function AwardsSection() {
  return (
    <section id="awards" className={styles.section}>
      <SectionHeader number="03">Awards &amp; Honors</SectionHeader>
      <ul className={styles.list}>
        {awards.map((a, i) => {
          const Icon = a.icon ? iconMap[a.icon] : null;
          return (
            <motion.li
              key={i}
              className={styles.item}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <span className={styles.year}>{a.year}</span>
              {Icon && <span className={styles.icon}><Icon size={14} /></span>}
              <span>
                <span className={styles.title}>{a.title}</span>
                <span className={styles.org}>, {a.org}</span>
              </span>
            </motion.li>
          );
        })}
      </ul>
    </section>
  );
}
