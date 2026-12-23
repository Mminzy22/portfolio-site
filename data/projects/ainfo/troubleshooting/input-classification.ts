import type { TroubleshootingCase } from "@/types/case-study"

export const inputClassification: TroubleshootingCase = {
  category: "BE",
  title: "사용자 입력 분류의 재현성이 낮음",
  problem: "같은 질문도 분류 결과가 달라지고, 목록이 필요한 질문을 상세 질문으로 봤습니다.",
  steps: [
    {
      label: "증상",
      format: "markdown",
      body: `사용자의 입력을 전반적인 정책을 소개를 요구하는지, 특정 정책들의 상세한 내용을 요구하는지 분류하는 작업에서 LLM이 잘 분류하지 못하고, 같은 입력값에도 분류결과가 달라지는 문제가 있음.

\`\`\`python
질문: 나 집을 사고 싶은데, 30대 1인 남성이 받을 수 있는 주거지원 정책이 있어?

# 분류결과
classification_result >>>>>> {'category': 'detail_policy', 'original_input': '나 집을 사고 싶은데, 30대 1인 남성이 받을 수 있는 주거지원 정책이 있어?', 'is_followup': False, 'keywords': ['주거', '지원', '정책', '30대', '1인']}
\`\`\`

- 사용자가 상세한 정보들을 제공하지만, 문맥상 특정 정책의 상세정보보다는 관련 정책 리스트를 제공해주는 것이 필요한 상황`,
    },
    {
      label: "원인",
      format: "markdown",
      body: `- 프롬프트를 잘못 작성했음.

\`\`\`python
"""

**Classify** the user's input into one of the following categories:
                - "off_topic": General casual conversation or input unrelated to any policy, support, or government services.
                - "gov_policy": Asking about general government or local government policies, programs, or support types.
                - "detail_policy": Asking about specific conditions, eligibility, application process, or requirements for a particular policy or support.
                - "support_related": Indirect or figurative expressions that imply a desire or need for financial aid, housing, employment, or social support.
                - "trend_ask": Asking about recent news, policy changes, or trends relevant to youth, employment, housing, etc.
                - "report_request": Explicitly requesting a written summary, report, or analysis based on search results, chatbot conversation, or retrieved policy data.

"""
\`\`\`

- \`detail_policy\`  을 \`policy_detail\` 로 적었었음..
- 프롬프트를 수정했음에도, LLM이 분류를 잘 못하는 것 같음. (문맥 상 리스트를 반환하는게 맞지만, 사용자가 자세히 적기만하면 \`detail_policy\`로 분류함.`,
    },
    {
      label: "해결 방안",
      format: "markdown",
      body: `- 프롬프트의 잘못된 부분을 수정
- LLM이 1차적으로 분류한 뒤, 사용자 입력에서 특정 키워드가 있으면 가중치 점수를 주면서 계산하는 함수를 적용해 가중치 점수에 따른 분류를 다시 한번 더 적용함 (하이브리드 방식적용)
- 함수로만 분류할 수도 있지만, 1차 분류 LLM에서 분류뿐 아니라 키워드 추출 작업도 있기 때문에 LLM 모델을 거쳐야 함.

\`\`\`python
# from konlpy.tag import Okt
from enum import Enum

class Category(Enum):
    OFF_TOPIC = "off_topic"
    GOV_POLICY = "gov_policy"
    DETAIL_POLICY = "detail_policy"
    REPORT_REQUEST = "report_request"
    SUPPORT_RELATED = "support_related"

KEYWORD_CATEGORY_MAP = {
    Category.GOV_POLICY.value: [
        "정책", "지원", "프로그램", "혜택", "주거지원","청년지원",
        "복지", "정부지원", "대상자", "제도", "정부정책", "복지정책",
        "지원정책", "지원제도", "청년정책", "창업지원", "금융지원", "취업지원",
        "일자리", "공공지원", "청년주택", "임대주택", "국가정책", "지원방안",
        "제도안내"],
    Category.DETAIL_POLICY.value: [
        "대상", "선정기준", "신청방법", "신청사이트", "신청기한", "조건",
        "자격", "신청", "기간", "필요서류", "서류", "싱세", "자세히",
        "디테일", "절차", "증명서", "신청양식", "자세한내용", "서류제출",
        "제출서류", "신청조건", "신청절차", "신청링크", "접수기간", "자격요건",
        "자격조건", "신청가능일", "진행절차", "양식", "신청비용", "인터넷신청",
        "방문신청", "신청주소", "증빙자료", "첨부파일"],
}
POLICY_PATTERNS = [
    "있어?", "있나요?", "알려줘", "뭐가 있어", "어떤 것이 있", "있는지",
    "받을 수 있", "지원받을 수", "혜택 받", "무슨 정책", "정책 알려줘",
    "지원해주는 게", "무슨 혜택", "혜택 종류", "받을 수 있는 정책", "관련된 정책",
    "지원 가능한 게", "추천해줘",
]
DETAIL_PATTERNS = [
    "어떻게 신청", "어디서 신청", "신청 마감", "제출해야 하는", "필수 서류",
    "구체적", "상세 내용", "자세히", "어디서 확인", "언제까지 신청", "어떤 서류",
    "자격 요건", "자세한 정보", "신청하는 법", "신청 절차", "신청 주소", "신청 링크",
    "필요한 서류"]

KEYWORD_SCORE = 1
PATTERN_SCORE = 1.5

def keyword_base_classification(user_message: str) -> str | None:
    scores = {Category.GOV_POLICY.value: 0, Category.DETAIL_POLICY.value: 0}

    for category, keywords in KEYWORD_CATEGORY_MAP.items():
        for keyword in keywords:
            if keyword in user_message:
                scores[category] += KEYWORD_SCORE

    for pattern in POLICY_PATTERNS:
        if pattern in user_message:
            scores[Category.GOV_POLICY.value] += PATTERN_SCORE

    for pattern in DETAIL_PATTERNS:
        if pattern in user_message:
            scores[Category.DETAIL_POLICY.value] += PATTERN_SCORE

    max_score = max(scores.values())

    if max_score == 0 or len(set(scores.values())) == 1:
        return None

    for category, score in scores.items():
        if score == max_score:
            return category

\`\`\``,
    },
  ],
}
