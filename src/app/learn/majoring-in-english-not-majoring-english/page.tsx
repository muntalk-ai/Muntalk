import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "전공 영어로 — \"I am majoring English\"가 아니라 \"I am majoring in English\"입니다",
  description:
    "\"영어를 전공해요\"는 \"I am majoring English\"가 아니라 \"I am majoring in English\"입니다. major는 동사로 쓸 때 뒤에 in이 꼭 붙습니다. \"My major is English\"와의 차이까지 정리합니다.",
  alternates: { canonical: '/learn/majoring-in-english-not-majoring-english' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"“I am majoring English”가 아니라 “I am majoring in English”입니다"}
      practice={"I am majoring in English."}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"“I am majoring English.” — “영어를 전공해요”라는 뜻으로 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"한국어 “영어를 전공해요”에서는 “영어”가 목적어처럼 보이지만, 영어에서 major를 동사로 쓸 때는 뒤에 전치사 in이 꼭 붙습니다. “I am majoring in English.”(영어를 전공해요.)가 정답입니다."}</Body>
        <BulletList
          items={[
            <><strong>{"I am majoring in English."}</strong>{" (영어를 전공해요. — majoring 뒤에 in)"}</>,
            <><strong>{"I majored in English."}</strong>{" (영어를 전공했어요. — 졸업했으면 과거형)"}</>,
            <><strong>{"My major is English."}</strong>{" (제 전공은 영어예요. — major를 명사로 쓸 때)"}</>,
            <><strong>{"I am majoring English."}</strong>{" ✗ (in이 빠졌습니다)"}</>,
            <><strong>{"I am major in English."}</strong>{" ✗ (am + major는 틀린 구조입니다)"}</>,
            <><strong>{"I am majored in English."}</strong>{" ✗ (majored는 수동태가 아니라 과거형입니다)"}</>,
          ]}
        />
        <Body>{"헷갈리는 이유는 한국어 “전공하다”가 목적어를 바로 받는 타동사처럼 보이기 때문입니다. 영어의 major는 “in + 전공”이라는 고정 패턴으로 외워야 합니다. “What did you major in?”(무슨 전공이었어요?)처럼 말합니다. 명사로 쓰면 더 쉽습니다. “What is your major?”(전공이 뭐예요?), “My major is history.”(제 전공은 역사예요.)"}</Body>
        <Body>{"major를 동사로 쓰는 건 주로 미국 영어입니다. 영국 영어에서는 “I study English at university.”처럼 말합니다. 복수 전공은 “I am double majoring in English and History.”, 부전공은 minor로 “My minor is French.”(제 부전공은 프랑스어예요.)라고 말합니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"“I am majoring in English.”"}</strong></Quote>
        <BulletList
          items={[
            <>{"I am majoring in English. (영어를 전공해요.)"}</>,
            <>{"I majored in English. (영어를 전공했어요.)"}</>,
            <>{"My major is English. (제 전공은 영어예요.)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"I am majoring in English at Seoul University. (서울대학교에서 영어를 전공해요.)"}</>,
            <>{"What did you major in? I majored in Computer Science. (무슨 전공이었어요? 컴퓨터과학을 전공했어요.)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
