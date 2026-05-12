import Wrapper from "@/components/ui/Wrapper";

export default function Footer() {
  return (
    <footer style={{ padding: "40px 0 60px", borderTop: "1px solid var(--line)", color: "var(--muted)", fontSize: 13 }}>
      <Wrapper style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 16, alignItems: "center" }}>
        <div style={{ fontFamily: "var(--font-serif)", color: "var(--ink)", fontWeight: 700, fontSize: 18 }}>
          자동화공방
        </div>
        <div>© 2026 자동화공방 · 사업자등록번호 000-00-00000 · hello@jadong-gongbang.kr</div>
      </Wrapper>
    </footer>
  );
}
