import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "슬리퍼 영어로 — 실내화는 \"Slippers\", 쪼리는 \"Flip-Flops\", 한 줄은 \"Slides\"",
  description: "영어 slippers는 집 안에서 신는 실내화입니다. 발가락 사이에 끈이 있는 쪼리는 flip-flops, 넓은 밴드 한 줄짜리는 slides라고 합니다.",
  alternates: { canonical: '/learn/flip-flops-slides-not-slippers' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"실내화는 \"Slippers\", 쪼리는 \"Flip-Flops\", 한 줄은 \"Slides\""}
      practice={"I wore flip-flops to the beach."}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"\"I wore slippers to the beach.\" — 해변에 슬리퍼를 신고 갔다는 뜻으로 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"한국어 \"슬리퍼\"는 실내외를 가리지 않지만, 영어 slippers는 보통 집 안에서 신는 부드럽고 따뜻한 실내화를 뜻합니다. 그래서 해변에 slippers를 신고 갔다고 하면 실내화를 신고 나온 그림이 떠오릅니다. 엄지와 검지 발가락 사이에 끈이 끼는 쪼리는 flip-flops라고 하고, 발등을 넓은 밴드 하나로 덮는 한 줄 슬리퍼는 slides라고 합니다. 호주에서는 쪼리를 thongs라고도 부르지만, 미국에서 thong은 속옷을 먼저 떠올릴 수 있어 flip-flops가 안전합니다. 호텔 방에 놓인 일회용 실내화는 slippers가 맞는 말입니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"\"I wore flip-flops to the beach.\""}</strong></Quote>
        <BulletList
          items={[
            <>{"I wore flip-flops to the beach. (해변에 쪼리를 신고 갔어요.)"}</>,
            <>{"He wears slides around the house. (그는 집에서 한 줄 슬리퍼를 신어요.)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"Please take off your shoes and put on these slippers. (신발을 벗고 이 실내화를 신어 주세요.)"}</>,
            <>{"My flip-flops broke at the pool. (수영장에서 쪼리가 끊어졌어요.)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
