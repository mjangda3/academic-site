import { SectionHeader } from "./SectionHeader";
import { PublicationItem } from "./PublicationItem";
import { publications } from "../data/publications";
import styles from "./PublicationsSection.module.css";

export function PublicationsSection() {
  return (
    <section id="publications" className={styles.section}>
      <SectionHeader number="07">Publications</SectionHeader>
      <ol className={styles.list}>
        {publications.map((pub, i) => (
          <PublicationItem key={pub.id} pub={pub} index={i} />
        ))}
      </ol>
    </section>
  );
}
