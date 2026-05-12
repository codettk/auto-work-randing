import { Fragment } from "react";
import SectionHeader from "@/components/ui/SectionHeader";
import Wrapper from "@/components/ui/Wrapper";
import { PROCESS_STEPS } from "@/lib/constants/process";
import styles from "./Process.module.css";

export default function Process() {
  return (
    <section id="process">
      <Wrapper>
        <SectionHeader
          stamp="진행 방식"
          title={<>의뢰부터 납품까지<br />4단계로 끝납니다.</>}
          description="기획안이 있다면 그 내용대로, 없다면 같이 정리해드려요. 어느 쪽이든 직접 만나거나 화상으로 짧게 이야기 나누는 것부터 시작합니다."
        />

        <div className={styles.grid}>
          {PROCESS_STEPS.map((s, i) => (
            <Fragment key={s.n}>
              <div
                className={styles.card}
                style={{ transform: i % 2 === 0 ? "rotate(-.6deg)" : "rotate(.5deg)" }}
              >
                <div className={styles.num}>{s.n}</div>
                <div className={styles.title}>{s.title}</div>
                <div className={styles.sub}>{s.sub}</div>
                <p className={styles.body}>{s.body}</p>
              </div>
              {i < PROCESS_STEPS.length - 1 && (
                <svg className={styles.arrow} viewBox="0 0 60 100" aria-hidden>
                  <path
                    d="M 4 50 Q 30 20, 56 50"
                    stroke="var(--terra)"
                    strokeWidth="2.5"
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray="2 6"
                  />
                  <path
                    d="M 48 42 L 58 50 L 48 58"
                    stroke="var(--terra)"
                    strokeWidth="2.5"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </Fragment>
          ))}
        </div>
      </Wrapper>
    </section>
  );
}
