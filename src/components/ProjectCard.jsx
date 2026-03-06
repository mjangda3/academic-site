import React from "react";
import { motion } from "motion/react";
import { publications } from "../data/publications";
import styles from "./ProjectCard.module.css";

function PipelineDiagram({ steps }) {
  if (!steps || steps.length === 0) return null;
  return (
    <div className={styles.pipeline}>
      {steps.map((step, i) => (
        <React.Fragment key={i}>
          <span
            className={`${styles.pipelineBox} ${i === steps.length - 1 ? styles.pipelineBoxFinal : ""}`}
          >
            {step}
          </span>
          {i < steps.length - 1 && (
            <svg
              className={styles.pipelineArrow}
              width="20"
              height="12"
              viewBox="0 0 20 12"
              fill="none"
            >
              <path
                d="M0 6h16M13 2l4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

function scrollToPublication(pubId) {
  const el = document.getElementById(`pub-${pubId}`);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "center" });
  el.classList.add("highlight-pulse");
  setTimeout(() => el.classList.remove("highlight-pulse"), 2000);
}

export function ProjectCard({ project, index }) {
  const linkedPubs = project.linkedPublicationIds.map((id) => publications[id - 1]);
  const baseDelay = index * 0.08;

  return (
    <motion.article
      className={styles.card}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: baseDelay, ease: "easeOut" }}
    >
      <div className={styles.cardHeader}>
        <div>
          <motion.span
            className={styles.number}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 + baseDelay }}
          >
            {project.number}
          </motion.span>
          <motion.h3
            className={styles.title}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.18 + baseDelay, ease: "easeOut" }}
          >
            {project.title}
          </motion.h3>
          <p className={styles.tagline}>{project.tagline}</p>
          {project.lab && <p className={styles.lab}>{project.lab}</p>}
        </div>
        <div className={styles.tags}>
          {project.tags.map((tag) => (
            <span key={tag} className={styles.tag}>
              {tag}
            </span>
          ))}
        </div>
      </div>

      {project.diagram && (
        <motion.div
          className={styles.diagramWrap}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 + baseDelay }}
        >
          <p className={styles.diagramLabel}>Architecture</p>
          <PipelineDiagram steps={project.diagram} />
        </motion.div>
      )}

      <div className={styles.body}>
        <motion.div
          className={styles.narrative}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.26 + baseDelay, duration: 0.5 }}
        >
          <p className={styles.narrativeLabel}>The Problem</p>
          <p className={styles.narrativeText}>{project.problem}</p>
          <p className={styles.narrativeLabel}>The Approach</p>
          <p className={styles.narrativeText}>{project.approach}</p>
        </motion.div>

        <motion.div
          className={styles.metricsBox}
          initial={{ opacity: 0, x: 10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.34 + baseDelay, ease: "easeOut" }}
        >
          {project.metrics.map((m) => (
            <div key={m.label} className={styles.metric}>
              <p className={styles.metricLabel}>{m.label}</p>
              <p className={styles.metricValue}>{m.value}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {project.techStack && project.techStack.length > 0 && (
        <div className={styles.techStack}>
          <p className={styles.techStackLabel}>Tech Stack</p>
          <div className={styles.techTags}>
            {project.techStack.map((tech) => (
              <motion.span
                key={tech}
                className={styles.techTag}
                whileHover={{ scale: 1.05, borderColor: "var(--accent)" }}
                transition={{ duration: 0.15 }}
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </div>
      )}

      {linkedPubs.length > 0 ? (
        <div
          className={styles.linkedPub}
          onClick={() => scrollToPublication(linkedPubs[0].id)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter") scrollToPublication(linkedPubs[0].id);
          }}
        >
          <div>
            <p className={styles.linkedPubLabel}>{linkedPubs[0].note || "Published In"}</p>
            {linkedPubs[0].venue && <p className={styles.linkedPubTitle}>{linkedPubs[0].venue}</p>}
          </div>
          <span className={styles.arrow}>&rarr;</span>
        </div>
      ) : project.status ? (
        <div className={styles.statusBar}>
          <p className={styles.linkedPubLabel}>{project.status}</p>
        </div>
      ) : null}
    </motion.article>
  );
}
