"use client";

import { useState } from "react";
import SectionHeader from "@/components/ui/SectionHeader";
import Wrapper from "@/components/ui/Wrapper";
import { FAQS } from "@/lib/constants/faq";
import styles from "./FAQ.module.css";

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className={styles.section}>
      <div className="wrap" style={{ maxWidth: 880, margin: "0 auto", padding: "0 32px" }}>
        <SectionHeader stamp="자주 묻는 질문" title="이런 것이 궁금하셨죠?" />

        <div className={styles.list}>
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={i}
                className={[
                  styles.item,
                  i === 0 ? styles.itemFirst : "",
                  i === FAQS.length - 1 ? styles.itemLast : "",
                ].filter(Boolean).join(" ")}
              >
                <button
                  className={styles.trigger}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                >
                  <span className={styles.triggerLeft}>
                    <span className={styles.qNum}>Q{String(i + 1).padStart(2, "0")}</span>
                    {f.q}
                  </span>
                  <span className={[styles.icon, isOpen ? styles.iconOpen : ""].filter(Boolean).join(" ")}>
                    +
                  </span>
                </button>
                <div
                  className={styles.body}
                  style={{ maxHeight: isOpen ? 400 : 0 }}
                >
                  <p className={styles.bodyText}>{f.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
