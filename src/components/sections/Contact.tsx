"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Stamp from "@/components/ui/Stamp";
import Wrapper from "@/components/ui/Wrapper";
import Field from "@/components/form/Field";
import SegRadio from "@/components/form/SegRadio";
import styles from "./Contact.module.css";

const CHANNELS = ["이메일", "카카오톡", "전화"] as const;
const PLAN_OPTIONS = ["있음", "없음 (문제만 정리됨)", "전혀 모름"] as const;

const CONTACT_INFO = [
  { icon: "✉", label: "이메일", value: "hello@jadong-gongbang.kr" },
  { icon: "💬", label: "카카오톡 채널", value: "@자동화공방" },
  { icon: "☎", label: "평일 10–18시", value: "02-1234-5678" },
] as const;

interface FormData {
  name: string;
  contact: string;
  channel: string;
  hasPlan: string;
  problem: string;
}

export default function Contact() {
  const [data, setData] = useState<FormData>({
    name: "", contact: "", channel: "이메일", hasPlan: "있음", problem: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const update = (key: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | string) => {
    const value = typeof e === "string" ? e : e.target.value;
    setData((d) => ({ ...d, [key]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <section id="contact" className={styles.success}>
        <Wrapper>
          <div className={styles.successInner}>
            <div className={styles.successHand}>고맙습니다 ✦</div>
            <h2 className={styles.successTitle}>문의가 잘 도착했어요.</h2>
            <p className={styles.successDesc}>
              영업일 기준 24시간 안에 답장드릴게요.<br />
              바로 진행이 가능한 경우엔 진단 미팅 일정도 함께 보내드립니다.
            </p>
            <Button
              onClick={() => setSubmitted(false)}
              style={{ marginTop: 32, background: "var(--paper)", color: "var(--ink)", borderColor: "var(--paper)", boxShadow: "4px 4px 0 0 var(--terra)" }}
            >
              다른 문의 남기기
            </Button>
          </div>
        </Wrapper>
      </section>
    );
  }

  return (
    <section id="contact">
      <Wrapper>
        <div className={styles.grid}>
          <div className={styles.sticky}>
            <Stamp style={{ marginBottom: 16 }}>업무 진단 신청</Stamp>
            <h2 className={styles.title}>먼저, 가볍게<br />이야기부터 나눠요.</h2>
            <p className={styles.desc}>
              지금 어떤 일이 가장 귀찮은지 짧게 적어주세요.
              가능 여부와 대략적 비용을 <b style={{ color: "var(--ink)" }}>24시간 안에</b> 회신드립니다.
              진단은 무료입니다.
            </p>
            <div className={styles.channels}>
              {CONTACT_INFO.map(({ icon, label, value }) => (
                <Card key={label} className={styles.channelCard}>
                  <div className={styles.channelIcon}>{icon}</div>
                  <div>
                    <div className={styles.channelLabel}>{label}</div>
                    <div className={styles.channelValue}>{value}</div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit}>
          <Card className={styles.form}>
            <Field label="성함 또는 상호" required>
              <input
                className="cs-input"
                value={data.name}
                onChange={update("name")}
                placeholder="예: 김민지 / 들꽃플라워"
                required
              />
            </Field>
            <Field label="연락처" required>
              <input
                className="cs-input"
                value={data.contact}
                onChange={update("contact")}
                placeholder="이메일 또는 휴대폰 번호"
                required
              />
            </Field>
            <Field label="회신 받을 채널">
              <SegRadio options={CHANNELS} value={data.channel} onChange={update("channel")} />
            </Field>
            <Field label="기획안이 있나요?">
              <SegRadio options={PLAN_OPTIONS} value={data.hasPlan} onChange={update("hasPlan")} />
            </Field>
            <Field
              label={data.hasPlan === "있음" ? "기획안 내용 또는 자동화 하고 싶은 작업" : "어떤 작업이 가장 반복적이고 귀찮으신가요?"}
              required
            >
              <textarea
                className="cs-input"
                value={data.problem}
                onChange={update("problem")}
                placeholder="예: 매일 아침 거래처 5곳에 비슷한 메일을 일일이 보내요. 명단은 엑셀에 정리되어 있어요."
                rows={5}
                required
              />
            </Field>

            <Button type="submit" variant="primary" wide className={styles.submitBtn} disabled={loading}>
              {loading ? "전송 중..." : "업무 진단 받기"} <span aria-hidden>→</span>
            </Button>
            <p className={styles.privacy}>
              제출하시면 자동화공방의{" "}
              <a href="#">개인정보 처리방침</a>에 동의하는 것으로 간주됩니다.
            </p>
          </Card>
          </form>
        </div>
      </Wrapper>
    </section>
  );
}
