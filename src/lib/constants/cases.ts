export type CaseExample = {
  title: string;
  desc: string;
  time: string;
  price: string;
};

export type CaseCategory = {
  key: string;
  label: string;
  examples: CaseExample[];
};

export const CASE_CATEGORIES: CaseCategory[] = [
  {
    key: "store",
    label: "매장·서비스업",
    examples: [
      {
        title: "예약 알림톡 자동 발송",
        desc: "구글시트에 예약 입력하면 정해진 시각에 손님께 자동 발송. 노쇼율 30% 감소.",
        time: "주 5시간 절약",
        price: "35만원",
      },
      {
        title: "방문 후기 자동 요청",
        desc: "결제 24시간 뒤 후기 요청 메시지를 자동으로 발송. 후기 수가 2.4배 늘었어요.",
        time: "주 3시간 절약",
        price: "28만원",
      },
      {
        title: "재고 임계치 알림",
        desc: "POS 데이터 기준 재고가 일정 수량 이하면 사장님께 카톡 알림.",
        time: "리스크 관리",
        price: "40만원",
      },
    ],
  },
  {
    key: "office",
    label: "사무·관리",
    examples: [
      {
        title: "월말 보고서 자동 생성",
        desc: "여러 시트의 데이터를 모아 정해진 PPT/PDF 양식으로 자동 출력.",
        time: "월 12시간 절약",
        price: "55만원",
      },
      {
        title: "거래처 메일 일괄 발송",
        desc: "엑셀 명단 기준으로 개인화된 이메일을 한 번에 발송. 수백 건도 5분.",
        time: "건당 0.3초",
        price: "30만원",
      },
      {
        title: "전자세금계산서 정리",
        desc: "발행분을 매월 자동 정리해 회계 양식으로 떨어뜨림.",
        time: "월 6시간 절약",
        price: "45만원",
      },
    ],
  },
  {
    key: "data",
    label: "데이터·수집",
    examples: [
      {
        title: "경쟁사 가격 모니터링",
        desc: "지정한 사이트의 가격을 매일 새벽에 수집해 변동분만 메일로 받기.",
        time: "매일 1시간 절약",
        price: "60만원",
      },
      {
        title: "리뷰 수집·요약",
        desc: "자사 상품 리뷰를 모아 긍정/부정 비율과 핵심 키워드를 주간 리포트로.",
        time: "분석 자동화",
        price: "75만원",
      },
      {
        title: "공공데이터 갱신 자동화",
        desc: "정부/협회 사이트의 자료가 업데이트되면 자동으로 다운로드·정리.",
        time: "수시 절약",
        price: "50만원",
      },
    ],
  },
  {
    key: "commerce",
    label: "온라인 셀러",
    examples: [
      {
        title: "다채널 주문 통합",
        desc: "스마트스토어·쿠팡·11번가 주문을 한 시트로 묶고 운송장까지 일괄 등록.",
        time: "주 7시간 절약",
        price: "70만원",
      },
      {
        title: "CS 자동 응대 초안",
        desc: "자주 들어오는 문의 유형을 자동 분류하고 답변 초안을 만들어둠.",
        time: "건당 5분 절약",
        price: "65만원",
      },
      {
        title: "상품 일괄 등록",
        desc: "엑셀 한 줄 = 한 상품. 여러 채널에 한 번에 올리는 도구.",
        time: "등록 시간 80% ↓",
        price: "80만원",
      },
    ],
  },
];
