import type { ReactNode } from "react";
import Pill from "@/components/ui/Pill";
import styles from "./CaseStudy.module.css";

interface Result {
  value: string;
  label: string;
}

interface CaseMeta {
  title: string;
  industry: string;
  size: string;
  client: string;
  cost: string;
  period: string;
}

interface CaseStudyProps {
  idx: number;
  total: number;
  mockup: ReactNode;
  sw: string;
  meta: CaseMeta;
  before: string;
  after: string;
  results: Result[];
}

export default function CaseStudy({ idx, total, mockup, sw, meta, before, after, results }: CaseStudyProps) {
  return (
    <div className={styles.row}>
      <div className={styles.mock}>
        <div className={styles.mockFrame}>{mockup}</div>
        <div className={styles.mockTag}>{sw}</div>
      </div>

      <div>
        <div className={styles.meta}>
          <span className={styles.caseNum}>
            CASE {String(idx).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
          <Pill style={{ fontSize: 11.5, background: "var(--cream)", borderColor: "var(--line)" }}>
            {meta.industry} · {meta.size}
          </Pill>
        </div>
        <h3 className={styles.title}>{meta.title}</h3>
        <div className={styles.metaLine}>
          {meta.client} · 의뢰비 <b style={{ color: "var(--ink)" }}>{meta.cost}</b> · 작업기간 {meta.period}
        </div>

        <div className={styles.ba}>
          <div className={styles.baCol}>
            <div className={`${styles.baLabel} ${styles.baLabelBefore}`}>BEFORE</div>
            <p className={styles.baText}>{before}</p>
          </div>
          <div className={styles.baArrow}>→</div>
          <div className={`${styles.baCol} ${styles.baColAfter}`}>
            <div className={`${styles.baLabel} ${styles.baLabelAfter}`}>AFTER</div>
            <p className={styles.baText}>{after}</p>
          </div>
        </div>

        <div className={styles.results}>
          {results.map((r, i) => (
            <div key={i} className={styles.result}>
              <div className={styles.resultValue}>{r.value}</div>
              <div className={styles.resultLabel}>{r.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
