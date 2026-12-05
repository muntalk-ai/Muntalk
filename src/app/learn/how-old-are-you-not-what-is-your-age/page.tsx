import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "몇 살이에요? 영어로 — \"What is your age?\"보다 \"How old are you?\"입니다",
  description:
    "\"몇 살이에요?\"는 \"What is your age?\"가 아니라 \"How old are you?\"라고 묻습니다. What is your age?는 문법적으로 맞지만 격식체라 일상 대화에서는 거의 안 씁니다. \"I am 25 years old\"와의 차이까지 정리합니다.",
  alternates: { canonical: '/learn/how-old-are-you-not-what-is-your-age' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"“What is your age?”는 딱딱합니다 — 나이는 “How old are you?”로 묻습니다"}
      practice={"How old are you? I am 25 years old."}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"“What is your age?” — “몇 살이에요?”라는 뜻으로 일상 대화에서 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"한국어 “몇 살이에요?”를 직역하면 “What is your age?”가 되지만, 영어에서 나이를 물을 때의 표준 질문은 “How old are you?”입니다. “What is your age?”는 문법적으로 틀린 문장이 아니라, 서류·병원 접수·공식 면접 같은 격식 있는 자리에서나 쓰는 표현입니다. 친구·동료와의 일상 대화에서 쓰면 딱딱하고 어색하게 들립니다."}</Body>
        <BulletList
          items={[
            <><strong>{"How old are you?"}</strong>{" (몇 살이에요? — 일상 대화의 표준)"}</>,
            <><strong>{"I am 25 years old."}</strong>{" (저는 스물다섯 살이에요. — 답은 be + 숫자 + years old)"}</>,
            <><strong>{"I am 25."}</strong>{" (저는 스물다섯이에요. — 대화에서는 years old를 생략해도 됩니다)"}</>,
            <><strong>{"What is your age?"}</strong>{" (문법적으로 맞지만 격식체 — 서류·행정 자리에서나 씁니다)"}</>,
            <><strong>{"I have 25 years old."}</strong>{" ✗ (have가 아니라 be를 씁니다)"}</>,
            <><strong>{"How much old are you?"}</strong>{" ✗ (old는 형용사라 how much가 아니라 how만 씁니다)"}</>,
          ]}
        />
        <Body>{"헷갈리는 이유는 한국어에서는 “나이”가 명사라 “무엇 + 나이”가 자연스럽기 때문입니다. 영어에서는 나이를 “얼마나 늙었는지(how old)”로 묻습니다. 같은 패턴이 키·몸무게에도 있습니다. “How tall are you?”(키가 얼마예요?), “How much do you weigh?”(몸무게가 얼마예요?)처럼 말합니다."}</Body>
        <Body>{"나이를 직접 묻는 건 실례가 될 수 있으니, 정중하게 묻고 싶으면 “May I ask how old you are?”(나이를 여쭤봐도 될까요?)처럼 말합니다. “How old is this building?”(이 건물은 몇 년 됐어요?)처럼 사물·건물에도 쓸 수 있습니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"“How old are you?”"}</strong></Quote>
        <BulletList
          items={[
            <>{"How old are you? (몇 살이에요?)"}</>,
            <>{"I am 25 years old. (저는 스물다섯 살이에요.)"}</>,
            <>{"May I ask how old you are? (나이를 여쭤봐도 될까요? — 정중한 표현)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"How old are you? I am 25 years old. (몇 살이에요? 저는 스물다섯 살이에요.)"}</>,
            <>{"How old is your daughter? She is ten years old. (따님은 몇 살이에요? 열 살이에요.)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
