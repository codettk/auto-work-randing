"use client";

import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import SectionHeader from "@/components/ui/SectionHeader";
import StitchDivider from "@/components/ui/StitchDivider";
import Wrapper from "@/components/ui/Wrapper";
import { PRICING_TIERS } from "@/lib/constants/pricing";
import styles from "./Pricing.module.css";

export default function Pricing() {
  return (
    <section id="pricing">
      <Wrapper>
        <SectionHeader
          stamp="요금"
          title={<>규모에 맞게,<br />딱 필요한 만큼만.</>}
          description="모든 패키지는 무료 진단 후에 구체적 견적을 다시 안내해드려요. 표시된 가격은 지난 1년간 의뢰 평균을 기준으로 한 시작가입니다."
        />

        <div className={styles.grid}>
          {PRICING_TIERS.map((t) => (
            <Card
              key={t.name}
              className={[styles.card, t.best ? styles.cardBest : ""].filter(Boolean).join(" ")}
            >
              {t.best && <div className={styles.bestBadge}>가장 많이 선택</div>}

              <div className={[styles.tier, t.best ? styles.tierBest : styles.tierNormal].join(" ")}>
                {t.name} · {t.label}
              </div>

              <div className={styles.priceRow}>
                <div className={styles.price}>{t.price}</div>
                <div className={[styles.priceFrom, t.best ? styles.priceMutedBest : styles.priceMutedNormal].join(" ")}>
                  {t.priceFrom}
                </div>
              </div>

              <div className={[styles.tag, t.best ? styles.tagBest : styles.tagNormal].join(" ")}>
                {t.tag}
              </div>

              <StitchDivider style={{ margin: "24px 0", borderColor: t.best ? "rgba(251,247,238,.2)" : "var(--line)" }} />

              <ul className={styles.includes}>
                {t.includes.map((item, i) => (
                  <li key={i} className={styles.includeItem}>
                    <span className={[styles.check, t.best ? styles.checkBest : styles.checkNormal].join(" ")}>✓</span>
                    <span className={t.best ? styles.itemTextBest : styles.itemTextNormal}>{item}</span>
                  </li>
                ))}
              </ul>

              <Button
                variant={t.best ? "ghost" : "default"}
                wide
                style={{
                  marginTop: 28,
                  background: t.best ? "var(--gold)" : "var(--ink)",
                  borderColor: t.best ? "var(--gold)" : "var(--ink)",
                  color: t.best ? "var(--ink)" : "var(--paper)",
                  boxShadow: t.best ? "4px 4px 0 0 var(--paper)" : "4px 4px 0 0 var(--terra)",
                }}
                onClick={() => document.getElementById("contact")?.scrollIntoView({ block: "start" })}
              >
                이 패키지로 문의
              </Button>
            </Card>
          ))}
        </div>
      </Wrapper>
    </section>
  );
}
