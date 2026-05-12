import Card from "@/components/ui/Card";
import Pill from "@/components/ui/Pill";
import Stamp from "@/components/ui/Stamp";
import Wrapper from "@/components/ui/Wrapper";
import styles from "./Company.module.css";

export default function Company() {
  return (
    <section id="company" style={{ paddingBottom: 48 }}>
      <Wrapper>
        <div className={styles.grid}>
          <Card className={styles.card}>
            <div className={styles.greeting}>안녕하세요,</div>
            <div className={styles.name}>자동화공방<br />입니다.</div>
            <p className={styles.about}>
              대기업의 거창한 시스템 대신,
              동네 가게와 작은 사무실을 위한 작은 자동화 도구를 만들어요.
              과하지 않게, 딱 필요한 만큼.
            </p>
            <div className={styles.pills}>
              <Pill className={styles.pill}>2022 시작</Pill>
              <Pill className={styles.pill}>140+ 의뢰</Pill>
              <Pill className={styles.pill}>1인 운영</Pill>
            </div>
          </Card>

          <div>
            <Stamp style={{ marginBottom: 16 }}>회사 소개</Stamp>
            <h2 className={styles.title}>
              거창하지 않아도 괜찮아요.<br />
              그저 <span className="underline-hand">하루가 가벼워지면</span> 충분합니다.
            </h2>
            <p className={styles.p1}>
              저는 7년 동안 사무직으로 일하며 같은 작업을 매일 반복했어요.
              그러다 직접 자동화 도구들을 만들어 쓰기 시작했고, 지금은 그 경험을
              소상공인과 작은 팀들을 위해 나누고 있습니다.
            </p>
            <p className={styles.p2}>
              기술은 도구일 뿐이에요.{" "}
              <b style={{ color: "var(--ink)" }}>중요한 건 그 도구로 무엇을 안 해도 되느냐</b>죠.
            </p>
          </div>
        </div>
      </Wrapper>
    </section>
  );
}
