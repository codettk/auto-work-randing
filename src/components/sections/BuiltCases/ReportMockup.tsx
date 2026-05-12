const KPI = [
  { l: "월매출", v: "₩ 24,180,000", d: "+12%", c: "var(--sage-2)" },
  { l: "주문 건수", v: "1,247건", d: "+8%", c: "var(--sage-2)" },
  { l: "객단가", v: "₩ 19,390", d: "-2%", c: "var(--terra)" },
];

const TOP_PRODUCTS = ["아메리카노", "라떼", "드립백 세트", "원두 250g", "텀블러"];

const CHART_DATA = [18, 25, 22, 30, 38, 42, 35, 28, 32, 45, 48, 52, 40, 38, 50, 55, 60, 52, 45, 58, 62, 50, 48, 55, 60, 65, 58, 50, 55, 62, 58];

export default function ReportMockup() {
  const points = CHART_DATA.map((v, i, arr) => `${(i / (arr.length - 1)) * 280},${70 - v * 0.9}`).join(" ");

  return (
    <div style={{ background: "var(--paper)", borderRadius: 8, padding: 24, minHeight: 360, position: "relative", border: "1px solid var(--line)", boxShadow: "0 6px 0 -2px var(--cream-2), 0 12px 0 -4px var(--cream-2)", fontFamily: "var(--font-sans)" }}>
      <div style={{ borderBottom: "2px solid var(--ink)", paddingBottom: 12, marginBottom: 16, display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div>
          <div style={{ fontSize: 10.5, color: "var(--muted)", letterSpacing: ".1em", textTransform: "uppercase" }}>Monthly Report</div>
          <div style={{ fontFamily: "var(--font-serif)", fontSize: 22, fontWeight: 700, marginTop: 2 }}>2025년 10월 매출 리포트</div>
        </div>
        <div style={{ fontSize: 10, color: "var(--muted)" }}>자동 생성<br />11/01 06:00</div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 16 }}>
        {KPI.map((k, i) => (
          <div key={i} style={{ background: "var(--cream-2)", padding: 10, borderRadius: 6 }}>
            <div style={{ fontSize: 10, color: "var(--muted)" }}>{k.l}</div>
            <div style={{ fontFamily: "var(--font-serif)", fontSize: 16, fontWeight: 700, marginTop: 2 }}>{k.v}</div>
            <div style={{ fontSize: 10, color: k.c, fontWeight: 700, marginTop: 2 }}>{k.d}</div>
          </div>
        ))}
      </div>

      <div style={{ background: "var(--cream)", borderRadius: 6, padding: 12, marginBottom: 14 }}>
        <div style={{ fontSize: 10.5, color: "var(--muted)", marginBottom: 8 }}>일별 매출 추이</div>
        <svg viewBox="0 0 280 70" width="100%" height="70" style={{ display: "block" }}>
          <polyline fill="none" stroke="var(--terra)" strokeWidth="1.5" points={points} />
          <polyline fill="rgba(200,79,27,.12)" stroke="none" points={`0,70 ${points} 280,70`} />
        </svg>
      </div>

      <div>
        <div style={{ fontSize: 10.5, color: "var(--muted)", marginBottom: 6 }}>인기 상품 TOP 5</div>
        {TOP_PRODUCTS.map((p, i) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "5px 0", borderBottom: i < 4 ? "1px dotted var(--line)" : "none", fontSize: 11 }}>
            <span><b style={{ color: "var(--terra)", marginRight: 8 }}>{i + 1}</b>{p}</span>
            <span style={{ fontVariantNumeric: "tabular-nums", color: "var(--muted)" }}>₩{(8240 - i * 1100).toLocaleString()},000</span>
          </div>
        ))}
      </div>
    </div>
  );
}
