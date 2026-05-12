"use client";

import Button from "@/components/ui/Button";
import SectionHeader from "@/components/ui/SectionHeader";
import Wrapper from "@/components/ui/Wrapper";
import CaseStudy from "./CaseStudy";
import KakaoMockup from "./KakaoMockup";
import DashboardMockup from "./DashboardMockup";
import ReportMockup from "./ReportMockup";

const CASES = [
  {
    mockup: <KakaoMockup />,
    sw: "✎ 카카오 알림톡",
    meta: {
      title: "예약 알림톡, 손님 한 명씩 보내던 일을 끝냈어요.",
      industry: "꽃집", size: "1인 운영",
      client: "들꽃플라워 (서울 종로)",
      cost: "32만원", period: "6일",
    },
    before: "예약이 들어올 때마다 카톡으로 일일이 확인 메시지를 보냈어요. 잊어버리고 못 보낸 날엔 노쇼가 생기고, 사장님이 휴일에도 휴대폰을 놓을 수 없었습니다.",
    after: "구글시트에 예약을 입력해두면, 픽업 전날 오전 9시에 자동으로 알림톡이 발송돼요. \"방문 확정/변경 요청\" 버튼이 달려 있어 응답도 자동으로 정리됩니다.",
    results: [
      { value: "주 5h↓", label: "메시지 작성 시간" },
      { value: "노쇼 -32%", label: "예약 부도율" },
      { value: "100%", label: "발송 누락 0건" },
    ],
  },
  {
    mockup: <DashboardMockup />,
    sw: "✎ 주문 통합",
    meta: {
      title: "흩어진 3개 채널 주문을 한 화면으로 합쳤습니다.",
      industry: "온라인 셀러", size: "2인 팀",
      client: "달큰원두 (커피 D2C)",
      cost: "75만원", period: "12일",
    },
    before: "스마트스토어, 쿠팡, 11번가 관리자에 매일 4번씩 들어가서 새 주문을 엑셀에 옮겨 적고, 각각 운송장 번호를 등록했어요. 매일 2시간이 사라지는 작업이었습니다.",
    after: "10분마다 세 채널을 자동으로 동기화해 한 대시보드에 모아주고, 운송장 번호도 CSV 한 번 올리면 세 채널 모두 자동 등록돼요. 사장님이 보는 화면은 오직 이 하나입니다.",
    results: [
      { value: "주 7h↓", label: "주문 처리 시간" },
      { value: "0건", label: "송장 누락" },
      { value: "10분", label: "동기화 주기" },
    ],
  },
  {
    mockup: <ReportMockup />,
    sw: "✎ 자동 보고서",
    meta: {
      title: "월말 보고서를 매월 1일 새벽 6시에 받아봅니다.",
      industry: "카페 프랜차이즈", size: "본사 4명",
      client: "어반빈즈 (3개 지점)",
      cost: "55만원", period: "9일",
    },
    before: "매월 1일이면 본사 직원 한 명이 세 지점 POS 데이터를 받아 정리하고, 매번 같은 형식의 보고서를 만들었어요. 하루 꼬박이 걸리는 일이 매달 반복됐습니다.",
    after: "각 지점 POS 데이터를 자동으로 끌어와, 정해진 양식대로 PDF 보고서를 자동 생성해 매월 1일 오전 6시에 본사 메일로 발송됩니다. 직원은 그걸 열어 확인만 합니다.",
    results: [
      { value: "월 8h↓", label: "보고서 작성" },
      { value: "06:00", label: "매월 1일 자동 발송" },
      { value: "3지점", label: "통합 집계" },
    ],
  },
];

export default function BuiltCases() {
  return (
    <section id="built">
      <Wrapper>
        <SectionHeader
          stamp="실제 구축 사례"
          title={<>이렇게<br />만들어드렸어요.</>}
          description="지난 1년간 진행한 의뢰 중 의뢰인의 동의를 받아 공개하는 사례입니다. 화면은 실제 납품된 결과물의 일부를 재구성한 것이에요."
        />

        {CASES.map((c, i) => (
          <CaseStudy key={i} idx={i + 1} total={CASES.length} {...c} />
        ))}

        <div style={{ marginTop: 32, paddingTop: 32, borderTop: "1.5px dashed var(--line)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 20 }}>
          <p style={{ margin: 0, fontFamily: "var(--font-serif)", fontSize: 22, lineHeight: 1.4, color: "var(--ink)", maxWidth: 540 }}>
            비슷한 상황이신가요?<br />
            <span style={{ color: "var(--muted)", fontSize: 16, fontFamily: "var(--font-sans)" }}>업종이 달라도 작업 패턴은 비슷한 경우가 많아요.</span>
          </p>
          <Button variant="primary" onClick={() => document.getElementById("contact")?.scrollIntoView({ block: "start" })}>
            우리 일도 가능한지 물어보기 <span aria-hidden>→</span>
          </Button>
        </div>
      </Wrapper>
    </section>
  );
}
