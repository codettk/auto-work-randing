"use client";

import { useState } from "react";
import Card from "@/components/ui/Card";
import SectionHeader from "@/components/ui/SectionHeader";
import Wrapper from "@/components/ui/Wrapper";
import RangeInput from "@/components/form/RangeInput";
import styles from "./Calculator.module.css";

export default function Calculator() {
  const [hoursPerWeek, setHours] = useState(8);
  const [hourlyWage, setWage] = useState(15000);
  const [people, setPeople] = useState(1);

  const weekly = hoursPerWeek * people;
  const yearlyHours = weekly * 52;
  const yearlyMoney = yearlyHours * hourlyWage;
  const workdays = Math.round(yearlyHours / 8);

  return (
    <section id="calculator">
      <Wrapper>
        <SectionHeader
          stamp="시간 절감 계산기"
          title={<>당신의 1년이<br />얼마나 가벼워질까요?</>}
          description="자동화로 줄어들 시간과 인건비를 직접 계산해보세요. 평균적으로 의뢰 비용은 4~6개월 안에 회수됩니다."
        />

        <div className={styles.grid}>
          <Card className={styles.inputCard}>
            <RangeInput label="반복 업무에 쓰는 시간" unit="시간/주" value={hoursPerWeek} min={1} max={40} step={1} onChange={setHours} />
            <RangeInput label="인당 시급 환산" unit="원/시간" value={hourlyWage} min={10000} max={50000} step={1000} onChange={setWage} format={(v) => v.toLocaleString()} />
            <RangeInput label="이 일을 하는 사람 수" unit="명" value={people} min={1} max={20} step={1} onChange={setPeople} />
            <p className={styles.hint}>
              ※ 평균 자동화 의뢰비는 30~80만원입니다. 보통 <b style={{ color: "var(--ink)" }}>4~6개월</b> 안에 비용이 회수돼요.
            </p>
          </Card>

          <Card className={styles.outputCard}>
            <div className={styles.bgText} aria-hidden>1년</div>
            <div style={{ position: "relative" }}>
              <div className={styles.yearLabel}>1년 동안</div>
              <div className={styles.stats}>
                <div className={styles.stat}>
                  <div className={styles.statLabel}>아낄 수 있는 시간</div>
                  <div className={`${styles.statValue} ${styles.statValueBig}`}>
                    {yearlyHours.toLocaleString()}
                    <span className={`${styles.statUnit} ${styles.statUnitBig}`}>시간</span>
                  </div>
                </div>
                <div className={styles.stat}>
                  <div className={styles.statLabel}>근무일로 환산하면</div>
                  <div className={`${styles.statValue} ${styles.statValueNormal}`}>
                    {workdays.toLocaleString()}
                    <span className={styles.statUnit}>일</span>
                  </div>
                </div>
                <div className={styles.stat}>
                  <div className={styles.statLabel}>인건비 절감 효과</div>
                  <div className={`${styles.statValue} ${styles.statValueHighlight}`}>
                    ₩ {yearlyMoney.toLocaleString()}
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </Wrapper>
    </section>
  );
}
