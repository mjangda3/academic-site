import { motion } from "motion/react";
import styles from "./SectionHeader.module.css";

export function SectionHeader({ children, id, delay, number }) {
  const animProps = delay !== undefined
    ? { initial: { opacity: 0, x: -20 }, animate: { opacity: 1, x: 0 }, transition: { duration: 0.5, delay, ease: "easeOut" } }
    : { initial: { opacity: 0, x: -20 }, whileInView: { opacity: 1, x: 0 }, viewport: { once: true, margin: "-50px" }, transition: { duration: 0.5, ease: "easeOut" } };

  return (
    <div className={styles.wrapper}>
      {number && (
        <span className={styles.number} aria-hidden="true">
          {number}
        </span>
      )}
      <motion.h2 id={id} className={styles.heading} {...animProps}>
        {children}
      </motion.h2>
    </div>
  );
}
