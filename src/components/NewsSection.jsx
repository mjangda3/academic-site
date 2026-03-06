import { motion } from "motion/react";
import { SectionHeader } from "./SectionHeader";
import { news } from "../data/news";
import { iconMap } from "./icons/SectionIcons";
import styles from "./NewsSection.module.css";

export function NewsSection() {
  return (
    <section id="news" className={styles.section}>
      <SectionHeader delay={0.1} number="02">News & Highlights</SectionHeader>
      <ul className={styles.list}>
        {news.map((item, i) => {
          const Icon = item.icon ? iconMap[item.icon] : null;
          return (
            <motion.li
              key={i}
              className={styles.item}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.08, ease: "easeOut" }}
            >
              {Icon && <span className={styles.icon}><Icon size={14} /></span>}
              <span className={styles.date}>{item.date}</span>
              <span className={styles.text}>{item.text}</span>
            </motion.li>
          );
        })}
      </ul>
    </section>
  );
}
