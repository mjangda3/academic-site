import { useState } from "react";
import { motion } from "motion/react";
import { formatAuthors } from "../utils/formatAuthors";
import styles from "./PublicationItem.module.css";

export function PublicationItem({ pub, index }) {
  const [isHovered, setIsHovered] = useState(false);
  const [copied, setCopied] = useState(false);

  const plainCitation = `${pub.authors.replace(/\*\*/g, "")} ${pub.title} ${pub.venue}${pub.note ? ` ${pub.note}.` : ""}`;

  const handleCopy = async (e) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(plainCitation);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = plainCitation;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.li
      id={`pub-${pub.id}`}
      className={styles.item}
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, delay: index * 0.08, ease: "easeOut" }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setCopied(false);
      }}
    >
      <span className={styles.authors}>{formatAuthors(pub.authors)}</span>{" "}
      <span className={styles.title}>
        {pub.url ? (
          <a
            href={pub.url}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.titleLink}
          >
            {pub.title}
            <svg
              className={styles.externalIcon}
              width="12"
              height="12"
              viewBox="0 0 16 16"
              fill="none"
            >
              <path
                d="M6 3H3v10h10v-3M9 2h5v5M14 2L7 9"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        ) : (
          pub.title
        )}
      </span>{" "}
      <span className={styles.venue}>{pub.venue}</span>
      {pub.note && <span className={styles.note}>{pub.note}</span>}

      <button
        className={`${styles.copyBtn} ${isHovered ? styles.copyBtnVisible : ""}`}
        onClick={handleCopy}
        aria-label="Copy citation"
        tabIndex={0}
      >
        {copied ? (
          <>
            <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
              <path
                d="M3 8L7 12L13 4"
                stroke="var(--accent)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Copied!
          </>
        ) : (
          <>
            <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
              <rect
                x="5"
                y="5"
                width="8"
                height="8"
                rx="1"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M3 11V3h8"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
            Copy
          </>
        )}
      </button>
    </motion.li>
  );
}
