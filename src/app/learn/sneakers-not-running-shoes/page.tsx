import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "운동화 영어로 — 일상 운동화는 \"Running Shoes\"가 아니라 \"Sneakers\"입니다",
  description: "일상 운동화는 영어로 sneakers입니다. running shoes는 러닝 전용 신발을 가리킵니다.",
  alternates: { canonical: '/learn/sneakers-not-running-shoes' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"일상 운동화는 \"Running Shoes\"가 아니라 \"Sneakers\"입니다"}
      practice={"I bought new white sneakers yesterday."}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"\"I bought new running shoes for school.\" — 학교에 신고 갈 일상 운동화를 샀다는 뜻으로 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"running shoes는 틀린 말이 아니라 러닝 전용 신발을 가리키는 말이라, 일상용 운동화에 쓰면 \"뛰기용 신발을 샀다\"로 들립니다. 평소에 신고 다니는 운동화는 미국에서 sneakers, 영국·캐나다 일부에서는 trainers라고 합니다. sports shoes도 통하는 말이지만 종목용 신발까지 넓게 가리켜서, 일상 운동화를 말할 때는 sneakers가 가장 정확합니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"\"I bought new sneakers for school.\""}</strong></Quote>
        <BulletList
          items={[
            <>{"I bought new sneakers for school. (학교에 신고 갈 운동화를 샀어요.)"}</>,
            <>{"I need real running shoes for the marathon. (마라톤용으로는 진짜 러닝화를 사야 해요.)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"She wears white sneakers with everything. (그녀는 뭐에든 흰 운동화를 신어요.)"}</>,
            <>{"These trainers are comfortable for walking all day. (이 운동화는 하루 종일 걸어도 편해요.)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
