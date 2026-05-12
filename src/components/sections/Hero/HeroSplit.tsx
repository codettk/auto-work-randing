import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Pill from "@/components/ui/Pill";
import Stamp from "@/components/ui/Stamp";
import Tape from "@/components/ui/Tape";
import { HERO_COPY } from "@/lib/constants/hero";
import HeroDiagram from "./HeroDiagram";
import styles from "./Hero.module.css";

interface Props {
  onPrimary: () => void;
  onSecondary: () => void;
}

export default function HeroSplit({ onPrimary, onSecondary }: Props) {
  return (
    <section className={styles.hero}>
      <div className={`wrap ${styles.splitGrid}`}>
        <div>
          <Stamp className={styles.eyebrow}>{HERO_COPY.eyebrow}</Stamp>
          <h1 className={styles.title}>
            {HERO_COPY.titleLine1}<br />
            {HERO_COPY.titleLine2}
            <span className="underline-hand">{HERO_COPY.titleHighlight}</span>
            {HERO_COPY.titleLine3}
          </h1>
          <p className={styles.sub}>{HERO_COPY.sub}</p>
          <div className={styles.ctas}>
            <Button variant="primary" onClick={onPrimary}>
              {HERO_COPY.ctaPrimary} <span aria-hidden>→</span>
            </Button>
            <Button variant="ghost" onClick={onSecondary}>
              {HERO_COPY.ctaSecondary}
            </Button>
          </div>
          <div className={styles.stats}>
            <Pill className={styles.badge}>{HERO_COPY.badge}</Pill>
            <span>· 누적 의뢰 <b style={{ color: "var(--ink)" }}>{HERO_COPY.stat1}+</b></span>
            <span>· 평균 만족도 <b style={{ color: "var(--ink)" }}>{HERO_COPY.stat2}</b>/5</span>
          </div>
        </div>

        <div className={styles.diagramWrap}>
          <Card className={styles.diagramCard}>
            <Tape style={{ top: -10, left: 30 }} />
            <Tape style={{ top: -10, right: 30, transform: "rotate(5deg)" }} />
            <HeroDiagram />
          </Card>
        </div>
      </div>
    </section>
  );
}
