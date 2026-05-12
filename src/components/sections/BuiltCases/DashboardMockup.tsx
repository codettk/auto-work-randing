const ORDERS = [
  { o: "#20251115-001", c: "스마트", p: "한정판 텀블러", a: "32,000", s: "발송완료", done: true },
  { o: "#20251115-002", c: "쿠팡", p: "원두 250g x 2", a: "28,400", s: "발송완료", done: true },
  { o: "#20251115-003", c: "쿠팡", p: "드립백 30개입", a: "19,800", s: "포장중", done: false },
  { o: "#20251115-004", c: "11번가", p: "텀블러+드립백 세트", a: "45,000", s: "포장중", done: false },
  { o: "#20251115-005", c: "스마트", p: "원두 1kg", a: "52,000", s: "결제확인", done: false },
];

export default function DashboardMockup() {
  return (
    <div style={{ background: "#1F1A12", borderRadius: 14, overflow: "hidden", fontFamily: "var(--font-sans)", minHeight: 360, color: "var(--paper)" }}>
      <div style={{ padding: "12px 16px", display: "flex", alignItems: "center", gap: 8, borderBottom: "1px solid rgba(251,247,238,.1)" }}>
        <div style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--terra)" }} />
        <div style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--gold)" }} />
        <div style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--sage)" }} />
        <div style={{ marginLeft: 12, fontSize: 11, opacity: 0.6 }}>주문 통합 대시보드 — 11/15 09:42</div>
      </div>

      <div style={{ display: "flex", gap: 4, padding: "12px 16px 0" }}>
        {[{ l: "전체", n: 47, on: true }, { l: "스마트스토어", n: 18 }, { l: "쿠팡", n: 21 }, { l: "11번가", n: 8 }].map((t, i) => (
          <div key={i} style={{ padding: "6px 10px", borderRadius: 6, fontSize: 11, background: t.on ? "var(--terra)" : "transparent", color: t.on ? "var(--paper)" : "rgba(251,247,238,.6)", display: "flex", gap: 6 }}>
            {t.l} <span style={{ opacity: 0.7 }}>{t.n}</span>
          </div>
        ))}
      </div>

      <div style={{ padding: "12px 16px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr 1fr 0.8fr 0.8fr", gap: 8, fontSize: 10, color: "rgba(251,247,238,.45)", padding: "6px 0", borderBottom: "1px solid rgba(251,247,238,.08)" }}>
          <div>주문</div><div>채널</div><div>상품</div><div>금액</div><div>상태</div>
        </div>
        {ORDERS.map((r, i) => (
          <div key={i} style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr 1fr 0.8fr 0.8fr", gap: 8, fontSize: 11, padding: "10px 0", borderBottom: "1px solid rgba(251,247,238,.05)", color: "rgba(251,247,238,.85)" }}>
            <div style={{ fontFamily: "ui-monospace, monospace", fontSize: 10.5 }}>{r.o}</div>
            <div>{r.c}</div>
            <div style={{ overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis" }}>{r.p}</div>
            <div style={{ fontVariantNumeric: "tabular-nums" }}>₩{r.a}</div>
            <div>
              <span style={{ fontSize: 10, padding: "2px 6px", borderRadius: 4, background: r.done ? "rgba(95,124,66,.3)" : r.s === "포장중" ? "rgba(226,178,60,.3)" : "rgba(200,79,27,.3)", color: r.done ? "var(--sage-soft)" : r.s === "포장중" ? "var(--gold-soft)" : "var(--terra-soft)" }}>
                {r.s}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div style={{ padding: "10px 16px", display: "flex", justifyContent: "space-between", fontSize: 11, background: "rgba(251,247,238,.04)", color: "rgba(251,247,238,.55)" }}>
        <span>운송장 자동 등록 <b style={{ color: "var(--sage-soft)" }}>● 활성</b></span>
        <span>다음 동기화: 10분 후</span>
      </div>
    </div>
  );
}
