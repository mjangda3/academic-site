import { SectionHeader } from "./SectionHeader";
import { AbstractItem } from "./AbstractItem";
import { abstracts } from "../data/abstracts";
import styles from "./AbstractsSection.module.css";

export function AbstractsSection() {
  return (
    <section id="abstracts" className={styles.section}>
      <SectionHeader number="08">Abstracts &amp; Presentations</SectionHeader>
      <ol className={styles.list}>
        {abstracts.map((abs, i) => (
          <AbstractItem key={i} abs={abs} index={i} />
        ))}
      </ol>
    </section>
  );
}
