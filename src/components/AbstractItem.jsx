import { useState } from "react";
import { motion } from "motion/react";
import { formatAuthors } from "../utils/formatAuthors";
import styles from "./AbstractItem.module.css";

export function AbstractItem({ abs, index }) {
  const [isHovered, setIsHovered] = useState(false);
  const [copied, setCopied] = useState(false);

  const plainText = abs.text.replace(/\*\*/g, "");

  const handleCopy = async (e) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(plainText);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = plainText;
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
      className={styles.item}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, delay: index * 0.08, ease: "easeOut" }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setCopied(false);
      }}
    >
      <span>{formatAuthors(abs.text)}</span>
      {abs.note && <span className={styles.note}>{abs.note}</span>}
      {abs.url && (
        <>
          {" "}
          <a
            href={abs.url}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.doiLink}
          >
            [DOI]
          </a>
        </>
      )}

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
