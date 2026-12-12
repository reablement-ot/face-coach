// =====================================================================
//  exercises.js  ·  오늘 여러분이 고치는 파일은 이 파일 하나입니다.
//  기획서의 "운동 3가지와 성공 기준"과 "피드백"을 여기에 옮깁니다.
//  글자( " " 안)와 숫자만 바꾸고, 쉼표(,)와 괄호({ } [ ])는 지우지 마세요.
// =====================================================================

// ---------- 1. 앱 전체 설정 (기획서 1번 앱 이름, 6번 피드백) ----------
export const APP = {
  title: "Reablement의 구강안면운동 코치",        // 앱 이름 (기획서 1번)
  fontSize: 36,                              // 27pt = 36px (NFR-01: 모든 글자 27pt 이상)
  successText: "와구",                        // 1회 성공 문구 (NFR-02)
  almostText: "에구",                         // 목표에 닿았다가 3초 전에 내려갔을 때 (FR-10)
  successSound: true,                        // 성공 소리 켬 (NFR-02)
  successColor: "#1E5BD8",                   // 성공 테두리 색: 파란색 (NFR-02)
  encourage: "화이팅~!",                      // 결과 화면 격려 문구 (FR-06)
};

// ---------- 2. 운동 목록 (요구사항 정의서 FR-02 ~ FR-04) ----------
//  target  = 3단계에서 잰 내 최대값 × 목표 강도
//  relax   = 목표의 절반. 이 아래로 내려가야 다음 회를 셉니다 (FR-08)
//  미소 짓기와 입꼬리 옆으로 당기기는 시작 화면에서 고른 환측 쪽 수치만 씁니다 (FR-09).
//  key를 { left: "...", right: "..." } 로 적으면 환측에 따라 골라 씁니다.

export const EXERCISES = [
  {
    name: "입 크게 벌리기",
    guide: "아~ 하고 크게 벌리세요",
    key: "jawOpen",
    target: 0.56,          // 최대값 0.7 × 80%
    relax: 0.28,
    holdSec: 3,
    reps: 3,
  },
  {
    name: "미소 짓기",
    guide: "입꼬리를 올려 웃어 보세요",
    key: { left: "mouthSmileLeft", right: "mouthSmileRight" },  // 환측만 (FR-09)
    target: 0.48,          // 최대값 0.6 × 80%
    relax: 0.24,
    holdSec: 3,
    reps: 3,
  },
  {
    name: "입꼬리 옆으로 당기기",
    guide: "약한 쪽으로 입꼬리를 당기세요",
    key: { left: "mouthLeft", right: "mouthRight" },  // 환측 방향 (FR-09)
    target: 0.28,          // 추측값 (최대값 0.4 가정 × 70%). 폰에서 다시 재서 고칠 것
    relax: 0.14,
    holdSec: 3,
    reps: 3,
  },
];

// ---------- 참고: 운동 메뉴와 표정 수치 이름 ----------
//  입 크게 벌리기       jawOpen
//  미소 짓기            mouthSmileLeft / mouthSmileRight   (한쪽만: 환측 이름 하나만)
//  입술 오므리기         mouthPucker
//  입술 다물어 누르기     mouthPressLeft / mouthPressRight
//  입꼬리 옆으로 당기기   mouthLeft / mouthRight            (Left·Right는 대상자 본인 기준)
//  눈썹 올리기           browInnerUp
//  눈 꼭 감기            eyeBlinkLeft / eyeBlinkRight      (눈을 감으면 화면이 안 보이니 소리를 켜 두세요)
//  볼 부풀리기           cheekPuff                         (인식이 불안정할 수 있음)
//
//  Left / Right는 화면이 아니라 '대상자 본인'의 왼쪽·오른쪽입니다.
