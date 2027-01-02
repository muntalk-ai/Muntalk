import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "카센터 영어로 — \"Car Center\"가 아니라 \"Auto Repair Shop\"입니다",
  description: "자동차 정비소는 영어로 auto repair shop입니다. car center라고 하면 자동차 전시장처럼 들릴 수 있습니다. garage·mechanic·service center의 차이도 정리했습니다.",
  alternates: { canonical: '/learn/auto-repair-shop-not-car-center' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"\"Car Center\"가 아니라 \"Auto Repair Shop\"입니다"}
      practice={"I took my car to the auto repair shop."}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"\"I took my car to the car center.\" — 차를 카센터에 맡겼다는 뜻으로 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"한국의 \"카센터\"는 자동차 정비소를 줄여 부르는 한국식 표현이라, 그대로 car center라고 옮기면 영어권 사람에게는 자동차 전시장이나 자동차 관련 센터처럼 애매하게 들립니다. 차를 고치는 곳은 auto repair shop이라고 하는 것이 가장 일반적이고, 영국에서는 garage라고도 합니다(미국에서 garage는 보통 집 차고를 먼저 떠올립니다). 정비사 개인의 가게는 mechanic's라고 하고, 브랜드 공식 정비소는 service center라고 합니다. 사고로 찌그러진 외관을 고치는 곳은 body shop이라고 따로 부릅니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"\"I took my car to the auto repair shop.\""}</strong></Quote>
        <BulletList
          items={[
            <>{"I took my car to the auto repair shop. (저는 차를 카센터에 맡겼어요.)"}</>,
            <>{"My car is still at the auto repair shop. (제 차는 아직 정비소에 있어요.)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"The mechanic fixed my brakes. (정비사가 제 브레이크를 고쳤어요.)"}</>,
            <>{"I went to the Hyundai service center. (저는 현대 서비스 센터에 다녀왔어요. — 브랜드 공식 정비소)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
