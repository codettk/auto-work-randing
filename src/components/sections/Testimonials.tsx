import Pill from "@/components/ui/Pill";
import SectionHeader from "@/components/ui/SectionHeader";
import Wrapper from "@/components/ui/Wrapper";
import { TESTIMONIALS } from "@/lib/constants/testimonials";
import styles from "./Testimonials.module.css";

export default function Testimonials() {
  return (
    <section className={styles.section}>
      <Wrapper>
        <SectionHeader
          stamp="고객 후기"
          title={<>이미 손이 가벼워진<br />분들의 이야기.</>}
          description="대단한 일이 일어나는 건 아닙니다. 매일 30분, 매주 5시간이 그냥 사라져요."
        />

        <div className={styles.grid}>
          {TESTIMONIALS.map((t, i) => (
            <figure
              key={t.name}
              className={styles.figure}
              style={{ transform: `rotate(${i === 1 ? 0.6 : -0.4}deg)` }}
            >
              <div className={styles.quote}>&ldquo;</div>
              <blockquote className={styles.blockquote}>{t.text}</blockquote>
              <figcaption className={styles.figcaption}>
                <div className={styles.avatar} style={{ background: t.color }}>
                  {t.name[0]}
                </div>
                <div>
                  <div className={styles.name}>{t.name}</div>
                  <div className={styles.role}>{t.role}</div>
                </div>
                <Pill className={styles.tag} style={{ background: t.color }}>
                  {t.tag}
                </Pill>
              </figcaption>
            </figure>
          ))}
        </div>
      </Wrapper>
    </section>
  );
}
