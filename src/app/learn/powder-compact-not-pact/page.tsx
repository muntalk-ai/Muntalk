import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "팩트 영어로 — 화장품 \"팩트\"는 \"Pact\"가 아니라 \"Powder Compact\"입니다",
  description: "거울 달린 파우더 팩트는 영어로 powder compact입니다. pact는 협정이라는 뜻이라 가게에서 말하면 못 알아듣습니다. 쿠션 팩트와의 차이도 정리했습니다.",
  alternates: { canonical: '/learn/powder-compact-not-pact' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"화장품 \"팩트\"는 \"Pact\"가 아니라 \"Powder Compact\"입니다"}
      practice={"I'm looking for a powder compact."}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"\"I'm looking for a pact.\" — 가게에서 팩트를 찾는다는 뜻으로 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"한국에서 \"팩트\"는 거울과 퍼프가 든 납작한 파우더 케이스를 가리키지만, 영어 pact는 화장품이 아니라 나라·사람 사이의 \"협정, 약속\"을 뜻합니다. 그래서 가게에서 pact를 찾으면 직원이 못 알아듣습니다. 이 제품은 powder compact라고 하고, 안에 든 가루 자체는 pressed powder라고 합니다. 케이스만 가리킬 때는 그냥 compact라고 해도 통합니다. 주의할 점은 한국에서 흔한 쿠션 팩트입니다. 스펀지에 파운데이션이 적셔진 그 제품은 영어권에서 cushion foundation이라고 따로 부르니, powder compact와 구분해서 말해야 원하는 제품을 찾을 수 있습니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"\"I'm looking for a powder compact.\""}</strong></Quote>
        <BulletList
          items={[
            <>{"I'm looking for a powder compact. (팩트를 찾고 있어요.)"}</>,
            <>{"She took a powder compact out of her bag. (그녀는 가방에서 팩트를 꺼냈어요.)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"This pressed powder is good for oily skin. (이 팩트 파우더는 지성 피부에 좋아요.)"}</>,
            <>{"I use a cushion foundation instead of powder. (저는 파우더 대신 쿠션 팩트를 써요.)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
