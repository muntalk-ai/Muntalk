import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "깁스 영어로 — \"Gips\"는 독일어, 영어는 \"Cast\"입니다",
  description: "골절 때 하는 깁스는 영어로 cast입니다. 반깁스(splint)와 보호대(brace)와의 차이도 정리했습니다.",
  alternates: { canonical: '/learn/cast-not-gips' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"\"Gips\"는 독일어, 영어는 \"Cast\"입니다"}
      practice={"I have to wear a cast for four weeks."}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"\"I have to wear a gips for four weeks.\" — 4주간 깁스를 해야 한다는 뜻으로 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"\"깁스\"는 영어가 아니라 독일어 Gips에서 온 말이라 영어권에서는 알아듣지 못합니다. 부러진 뼈를 고정하는 단단한 붕대는 cast라고 하고, 재료까지 말하면 plaster cast라고 합니다. 영국에서는 \"in plaster\"라고도 합니다. gypsum은 석고라는 광물·재료 이름이라 몸에 한 깁스를 가리키지 않습니다. 한국에서 말하는 반깁스, 즉 한쪽만 대고 붕대로 감는 것은 splint, 착탈이 되는 보호대는 brace라고 따로 부릅니다. 병원에서 \"깁스해야 하나요?\"라고 물을 때는 cast라는 단어만 알면 됩니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"\"I have to wear a cast for four weeks.\""}</strong></Quote>
        <BulletList
          items={[
            <>{"I have to wear a cast for four weeks. (4주간 깁스를 해야 해요.)"}</>,
            <>{"Do I need a cast? (깁스해야 하나요?)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"Her arm is in a cast. (그녀는 팔에 깁스를 했어요.)"}</>,
            <>{"The doctor put a splint on my wrist. (의사가 제 손목에 반깁스를 댔어요.)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
