import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "클락션 영어로 — \"Klaxon\"이 아니라 \"Horn\", 울리는 건 \"Honk\"입니다",
  description: "자동차 클락션은 영어로 horn, 클락션을 울리는 것은 honk the horn입니다. klaxon은 옛 경적 브랜드 이름입니다.",
  alternates: { canonical: '/learn/horn-not-klaxon' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"\"Klaxon\"이 아니라 \"Horn\", 울리는 건 \"Honk\"입니다"}
      practice={"The car behind us is honking."}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"\"Don't use the klaxon so much.\" — \"클락션 좀 그만 울려요\"라는 뜻으로 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"\"클락션\"은 1908년 미국 경적 브랜드 Klaxon에서 온 말로, 지금 영어 klaxon은 주로 공장·배의 경보 사이렌을 가리킵니다. 자동차 경적 자체는 horn이라고 하고, 울리는 동작은 honk라고 합니다. 그래서 \"클락션을 울리다\"는 honk the horn, 짧게는 그냥 honk라고만 해도 됩니다. 뒤차가 울리는 상황은 \"The car behind us is honking.\"이라고 합니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"\"Don't honk the horn so much.\""}</strong></Quote>
        <BulletList
          items={[
            <>{"Don't honk the horn so much. (클락션 좀 그만 울려요.)"}</>,
            <>{"The horn on my car doesn't work. (제 차 클락션이 작동을 안 해요.)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"He honked at the car in front of him. (그는 앞차에 클락션을 울렸어요.)"}</>,
            <>{"Honk if you need help. (도움이 필요하면 클락션을 울리세요.)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
