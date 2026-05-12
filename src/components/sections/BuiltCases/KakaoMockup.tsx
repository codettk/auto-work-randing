export default function KakaoMockup() {
  return (
    <div style={{
      background: "#A0C4E2", borderRadius: 14, padding: 16,
      fontFamily: "var(--font-sans)", position: "relative", minHeight: 360,
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12, color: "#1F1A12" }}>
        <div style={{ width: 28, height: 28, borderRadius: "50%", background: "#FBE54D", display: "grid", placeItems: "center", fontSize: 14, fontWeight: 700 }}>🌷</div>
        <div style={{ fontWeight: 700, fontSize: 14 }}>들꽃플라워 알림톡</div>
        <div style={{ marginLeft: "auto", fontSize: 11, opacity: 0.6 }}>오전 9:00</div>
      </div>

      <div style={{ background: "#FFEB3B", borderRadius: 10, padding: 14, fontSize: 12.5, lineHeight: 1.55, color: "#1F1A12", boxShadow: "0 2px 0 rgba(0,0,0,.05)" }}>
        <div style={{ fontWeight: 700, marginBottom: 8 }}>[들꽃플라워] 예약 확인</div>
        <div>안녕하세요, <b>김ㅇㅇ</b>님 🌸<br />내일(11/15) <b>오후 3시</b> 픽업 예약이 있어요.</div>
        <div style={{ marginTop: 10, padding: "8px 10px", background: "rgba(0,0,0,.06)", borderRadius: 6, fontSize: 11.5 }}>
          📍 종로구 들꽃길 12<br />
          💐 가을 코스모스 부케 (1)
        </div>
        <div style={{ display: "flex", gap: 6, marginTop: 12 }}>
          <div style={{ flex: 1, padding: "8px 0", textAlign: "center", background: "var(--ink)", color: "var(--paper)", borderRadius: 6, fontSize: 11.5, fontWeight: 600 }}>방문 확정</div>
          <div style={{ flex: 1, padding: "8px 0", textAlign: "center", background: "var(--paper)", border: "1px solid rgba(0,0,0,.15)", borderRadius: 6, fontSize: 11.5, fontWeight: 600 }}>변경 요청</div>
        </div>
      </div>

      <div style={{ marginTop: 14, padding: "10px 12px", background: "rgba(255,255,255,.7)", borderRadius: 8, fontSize: 11, color: "var(--ink-2)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
          <span style={{ fontWeight: 700 }}>오늘 발송</span>
          <span style={{ color: "var(--sage-2)", fontWeight: 700 }}>● 자동 24건</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span>응답 회신</span>
          <span>22건 (방문 확정)</span>
        </div>
      </div>
    </div>
  );
}
