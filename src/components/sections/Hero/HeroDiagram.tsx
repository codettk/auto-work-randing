export default function HeroDiagram() {
  return (
    <svg viewBox="0 0 420 360" width="100%" height="100%" style={{ display: "block" }} aria-hidden="true">
      <defs>
        <pattern id="dotpat" x="0" y="0" width="8" height="8" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="rgba(31,26,18,.18)" />
        </pattern>
        <filter id="rough" x="-2%" y="-2%" width="104%" height="104%">
          <feTurbulence type="fractalNoise" baseFrequency="2" numOctaves="2" seed="3" />
          <feDisplacementMap in="SourceGraphic" scale="0.6" />
        </filter>
      </defs>

      {/* 스프레드시트 카드 */}
      <g transform="translate(20,40)" filter="url(#rough)">
        <rect width="160" height="120" rx="8" fill="#FBF7EE" stroke="#1F1A12" strokeWidth="1.5" />
        <rect x="0" y="0" width="160" height="22" rx="8" fill="#1F1A12" />
        <rect x="0" y="14" width="160" height="8" fill="#1F1A12" />
        <circle cx="8" cy="11" r="2.5" fill="#E2B23C" />
        <circle cx="16" cy="11" r="2.5" fill="#5F7C42" />
        <circle cx="24" cy="11" r="2.5" fill="#C84F1B" />
        <text x="80" y="14" fill="#FBF7EE" fontSize="9" textAnchor="middle" fontFamily="Pretendard">매출_2026.xlsx</text>
        {[36, 56, 76, 96].map((y, i) => (
          <line key={i} x1="8" y1={y} x2="152" y2={y} stroke="#D8C9AB" strokeWidth="1" />
        ))}
        {[40, 80, 120].map((x, i) => (
          <line key={i} x1={x} y1="32" x2={x} y2="112" stroke="#D8C9AB" strokeWidth="1" />
        ))}
        <rect x="9" y="33" width="142" height="12" fill="#F2C7A8" opacity=".5" />
        {[42, 62, 82, 102].map((y, i) => (
          <g key={i}>
            <rect x="12" y={y - 6} width="22" height="6" fill="#1F1A12" opacity=".6" />
            <rect x="44" y={y - 6} width="32" height="6" fill="#1F1A12" opacity=".4" />
            <rect x="84" y={y - 6} width="28" height="6" fill="#1F1A12" opacity=".4" />
            <rect x="124" y={y - 6} width="22" height="6" fill="#5F7C42" opacity=".6" />
          </g>
        ))}
      </g>

      {/* 테이프 */}
      <rect x="80" y="30" width="50" height="14" fill="#E2B23C" opacity=".7" transform="rotate(-6 105 37)" />

      {/* 화살표 */}
      <g transform="translate(190,90)">
        <path d="M 0 18 Q 20 0, 40 18" stroke="#C84F1B" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M 32 12 L 42 18 L 34 26" stroke="#C84F1B" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <text x="20" y="42" fill="#6E5F4A" fontSize="10" textAnchor="middle" fontFamily="Gaegu, sans-serif">자동화</text>
      </g>

      {/* 코드 에디터 */}
      <g transform="translate(245,30)" filter="url(#rough)">
        <rect width="155" height="140" rx="14" fill="#1F1A12" />
        <rect x="14" y="14" width="127" height="80" rx="6" fill="#FBF7EE" />
        <rect x="22" y="26" width="40" height="4" rx="2" fill="#5F7C42" />
        <rect x="66" y="26" width="60" height="4" rx="2" fill="#C84F1B" opacity=".6" />
        <rect x="22" y="36" width="80" height="4" rx="2" fill="#1F1A12" opacity=".4" />
        <rect x="22" y="46" width="50" height="4" rx="2" fill="#1F1A12" opacity=".4" />
        <rect x="76" y="46" width="40" height="4" rx="2" fill="#E2B23C" />
        <rect x="22" y="56" width="100" height="4" rx="2" fill="#1F1A12" opacity=".4" />
        <rect x="22" y="66" width="35" height="4" rx="2" fill="#5F7C42" />
        <rect x="61" y="66" width="50" height="4" rx="2" fill="#1F1A12" opacity=".4" />
        <rect x="22" y="76" width="60" height="4" rx="2" fill="#1F1A12" opacity=".4" />
        <circle cx="28" cy="110" r="4" fill="#5F7C42" />
        <circle cx="42" cy="110" r="4" fill="#5F7C42" />
        <circle cx="56" cy="110" r="4" fill="#E2B23C" />
        <text x="80" y="113" fill="#FBF7EE" fontSize="9" fontFamily="Gaegu, sans-serif">실행중...</text>
        <rect x="118" y="104" width="22" height="14" rx="3" fill="#C84F1B" />
        <text x="129" y="114" fill="#FBF7EE" fontSize="8" textAnchor="middle" fontFamily="Pretendard" fontWeight="700">ON</text>
      </g>

      {/* 절약 시간 카드 */}
      <g transform="translate(60,210)" filter="url(#rough)">
        <rect width="150" height="120" rx="10" fill="#CDD9B8" stroke="#1F1A12" strokeWidth="1.5" />
        <text x="75" y="32" fill="#445B2D" fontSize="12" textAnchor="middle" fontFamily="Pretendard" fontWeight="700">절약된 시간</text>
        <text x="75" y="76" fill="#1F1A12" fontSize="40" textAnchor="middle" fontFamily="Gowun Batang" fontWeight="700">12시간</text>
        <text x="75" y="98" fill="#445B2D" fontSize="11" textAnchor="middle" fontFamily="Pretendard">/ 매주</text>
      </g>

      {/* 스티키 노트 */}
      <g transform="translate(240,200) rotate(4)" filter="url(#rough)">
        <rect width="140" height="130" fill="#F6E1A0" />
        <text x="14" y="32" fill="#1F1A12" fontSize="14" fontFamily="Gaegu, sans-serif" fontWeight="700">오늘 할일</text>
        <line x1="14" y1="42" x2="120" y2="42" stroke="#1F1A12" strokeWidth="1" opacity=".3" />
        <g fontFamily="Gaegu, sans-serif" fontSize="13" fill="#1F1A12">
          <text x="14" y="60" textDecoration="line-through" opacity=".45">매출 정리</text>
          <text x="14" y="80" textDecoration="line-through" opacity=".45">알림톡 발송</text>
          <text x="14" y="100" textDecoration="line-through" opacity=".45">재고 체크</text>
          <text x="14" y="120">☕ 커피 한잔</text>
        </g>
        <g stroke="#C84F1B" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 100 56 l 4 4 l 8 -8" />
          <path d="M 100 76 l 4 4 l 8 -8" />
          <path d="M 100 96 l 4 4 l 8 -8" />
        </g>
      </g>
    </svg>
  );
}
