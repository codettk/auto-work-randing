import Card from "@/components/ui/Card";
import Pill from "@/components/ui/Pill";
import SectionHeader from "@/components/ui/SectionHeader";
import Wrapper from "@/components/ui/Wrapper";
import { PROBLEMS } from "@/lib/constants/problems";
import styles from "./Problem.module.css";

export default function Problem() {
  return (
    <section id="problem" className={styles.section}>
      <Wrapper>
        <SectionHeader
          stamp="왜 자동화?"
          title={<>이런 일에<br />매주 시간 보내고 계신가요?</>}
          description="반복 업무는 단순히 시간만 잡아먹는 게 아니에요. 손으로 옮기다 생기는 실수, 그리고 그걸 다시 찾아 고치는 시간까지 — 모두 비용이에요."
        />

        <div className={styles.grid}>
          {PROBLEMS.map((p, i) => (
            <Card
              key={p.tag}
              className={styles.card}
              style={{ transform: i % 2 === 0 ? "rotate(-.4deg)" : "rotate(.3deg)" }}
            >
              <div className={styles.cardHeader}>
                <Pill className={styles.tag}>#{p.tag}</Pill>
                <span className={styles.time}>-{p.time}</span>
              </div>
              <p className={styles.text}>{p.text}</p>
            </Card>
          ))}
        </div>

        <div className={styles.banner}>
          <Card className={styles.bannerCard}>
            <span className={styles.bannerStar}>✦</span>
            <span className={styles.bannerText}>
              하루 <b style={{ color: "var(--gold)" }}>2시간</b>이 사라지면, 1년이면
              <span className={styles.bannerBig}>520시간</span>
              <span style={{ opacity: 0.8 }}>· 약 <b>3개월</b>치 근무</span>
            </span>
          </Card>
        </div>
      </Wrapper>
    </section>
  );
}
