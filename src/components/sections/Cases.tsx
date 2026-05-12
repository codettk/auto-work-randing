"use client";

import { useState } from "react";
import Card from "@/components/ui/Card";
import SectionHeader from "@/components/ui/SectionHeader";
import Wrapper from "@/components/ui/Wrapper";
import { CASE_CATEGORIES } from "@/lib/constants/cases";
import styles from "./Cases.module.css";

export default function Cases() {
  const [activeKey, setActiveKey] = useState("store");
  const current = CASE_CATEGORIES.find((c) => c.key === activeKey)!;

  return (
    <section id="cases" className={styles.section}>
      <Wrapper>
        <SectionHeader
          stamp="자동화 사례"
          title={<>이런 것들을<br />만들어드렸어요.</>}
          description="대부분의 의뢰가 5~10일 내 납품이에요. 비슷한 작업이 있다면 더 빠르게 진행됩니다."
        />

        <div className={styles.tabs} role="tablist">
          {CASE_CATEGORIES.map((cat) => (
            <button
              key={cat.key}
              role="tab"
              aria-selected={activeKey === cat.key}
              onClick={() => setActiveKey(cat.key)}
              className={[styles.tab, activeKey === cat.key ? styles.tabActive : ""].filter(Boolean).join(" ")}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className={styles.grid}>
          {current.examples.map((ex, i) => (
            <Card
              key={ex.title}
              className={styles.card}
              style={{ transform: i % 2 === 0 ? "rotate(-.3deg)" : "rotate(.4deg)" }}
            >
              <div className={styles.priceBadge}>{ex.price}~</div>
              <div className={styles.saving}>✓ {ex.time}</div>
              <h3 className={styles.title}>{ex.title}</h3>
              <p className={styles.desc}>{ex.desc}</p>
            </Card>
          ))}
        </div>
      </Wrapper>
    </section>
  );
}
