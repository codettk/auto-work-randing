import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Stamp from "@/components/ui/Stamp";
import Tape from "@/components/ui/Tape";
import { HERO_COPY } from "@/lib/constants/hero";
import HeroDiagram from "./HeroDiagram";
import styles from "./Hero.module.css";

interface Props {
  onPrimary: () => void;
  onSecondary: () => void;
}

export default function HeroCentered({ onPrimary, onSecondary }: Props) {
  return (
    <section className={styles.hero} style={{ paddingBottom: 60 }}>
      <div className={`wrap ${styles.centeredWrap}`}>
        <Stamp style={{ marginBottom: 24, justifyContent: "center" }}>{HERO_COPY.eyebrow}</Stamp>
        <h1 className={styles.centeredTitle}>
          {HERO_COPY.titleLine1}<br />
          {HERO_COPY.titleLine2}
          <span className="underline-hand">{HERO_COPY.titleHighlight}</span>
          {HERO_COPY.titleLine3}
        </h1>
        <p className={styles.centeredSub}>{HERO_COPY.sub}</p>
        <div className={styles.centeredCtas}>
          <Button variant="primary" onClick={onPrimary}>
            {HERO_COPY.ctaPrimary} <span aria-hidden>→</span>
          </Button>
          <Button variant="ghost" onClick={onSecondary}>
            {HERO_COPY.ctaSecondary}
          </Button>
        </div>
        <div className={styles.centeredDiagram}>
          <Card style={{ padding: 24, transform: "rotate(-.5deg)", position: "relative" }}>
            <Tape style={{ top: -10, left: "50%", transform: "translateX(-50%) rotate(-3deg)" }} />
            <HeroDiagram />
          </Card>
        </div>
      </div>
    </section>
  );
}
