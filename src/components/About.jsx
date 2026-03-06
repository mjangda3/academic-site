import { motion } from "motion/react";
import { SectionHeader } from "./SectionHeader";
import styles from "./About.module.css";

export function About() {
  return (
    <section id="about" className={styles.section}>
      <SectionHeader delay={0.3} number="01">About</SectionHeader>
      <motion.p
        className={styles.text}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.4, ease: "easeOut" }}
      >
        Mateen Jangda is a first-year medical student at the University of
        Miami Miller School of Medicine, with an M.S. in Computational
        Analytics and a B.S. in Industrial Engineering from Georgia Tech. He
        conducts research in the{" "}
        <a
          href="https://aimslab.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          AIMS Lab
        </a>{" "}
        at the Icahn School of Medicine at Mount Sinai under{" "}
        <a
          href="https://profiles.mountsinai.org/girish-nadkarni"
          target="_blank"
          rel="noopener noreferrer"
        >
          Dr.&nbsp;Girish Nadkarni
        </a>{" "}
        and{" "}
        <a
          href="https://profiles.mountsinai.org/ankit-sakhuja"
          target="_blank"
          rel="noopener noreferrer"
        >
          Dr.&nbsp;Ankit Sakhuja
        </a>
        , where his work focuses on developing and deploying deep learning
        systems for clinical decision support in critical care.
      </motion.p>
      <motion.p
        className={styles.text}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.55, ease: "easeOut" }}
      >
        As a Clinical Data Scientist at <strong>Nimbus Health</strong>, he
        built fine-tuned language model systems for clinical call quality
        assessment and causal inference pipelines measuring treatment effects
        in pulmonary care.
      </motion.p>
      <motion.p
        className={styles.text}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.7, ease: "easeOut" }}
      >
        His research interests include transformer architectures for temporal
        EHR prediction, LLM evaluation and safety in clinical settings, and
        bridging the gap between offline model performance and production
        clinical workflows.
      </motion.p>

      <motion.div
        className={styles.advisors}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.85, ease: "easeOut" }}
      >
        <p className={styles.advisorLabel}>Advisors</p>
        <div className={styles.advisorList}>
          <div className={styles.advisor}>
            <span className={styles.advisorName}>Dr. Ankit Sakhuja</span>
            <span className={styles.advisorAff}>
              AIMS Lab, Mount Sinai &middot; Primary Mentor
            </span>
          </div>
          <div className={styles.advisor}>
            <span className={styles.advisorName}>Dr. Girish Nadkarni</span>
            <span className={styles.advisorAff}>
              Mount Sinai &middot; Co-Advisor
            </span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
