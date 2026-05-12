import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Stamp from "@/components/ui/Stamp";
import { HERO_COPY } from "@/lib/constants/hero";
import HeroDiagram from "./HeroDiagram";
import styles from "./Hero.module.css";

interface Props {
  onPrimary: () => void;
  onSecondary: () => void;
}

export default function HeroFullBleed({ onPrimary, onSecondary }: Props) {
  return (
    <section className={styles.hero} style={{ paddingTop: 32, paddingBottom: 60 }}>
      <div className="wrap">
        <Card className={styles.fullBleedCard}>
          <div className={styles.fullBleedBg} aria-hidden>공방</div>
          <div className={styles.fullBleedDiagram}>
            <HeroDiagram />
          </div>
          <div className={styles.fullBleedContent}>
            <Stamp style={{ marginBottom: 24 }}>{HERO_COPY.eyebrow}</Stamp>
            <h1 className={styles.fullBleedTitle}>
              {HERO_COPY.titleLine1}<br />
              {HERO_COPY.titleLine2}<span className="underline-hand">{HERO_COPY.titleHighlight}</span><br />
              대신 합니다.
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
          </div>
        </Card>
      </div>
    </section>
  );
}
