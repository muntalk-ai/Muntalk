import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "에코백 영어로 — \"Eco Bag\"보다 \"Reusable Bag\"과 \"Tote Bag\"입니다",
  description: "장 볼 때 쓰는 에코백은 영어로 reusable bag입니다. 손잡이 두 개 달린 네모난 모양은 tote bag, 친환경을 강조하면 eco-friendly bag이라고 합니다.",
  alternates: { canonical: '/learn/reusable-bag-tote-bag-not-eco-bag' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"\"Eco Bag\"보다 \"Reusable Bag\"과 \"Tote Bag\"입니다"}
      practice={"I brought a reusable bag."}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"\"I brought my eco bag.\" — 장 보러 갈 때 에코백을 챙겼다는 뜻으로 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"\"eco bag\"만 말하면 영어권에서는 무슨 가방인지 바로 떠오르지 않는 경우가 많습니다. 일회용 봉투 대신 계속 다시 쓰는 장바구니라는 뜻을 살리려면 reusable bag(재사용할 수 있는 가방)이 가장 잘 통하고, 환경에 좋다는 점을 강조하고 싶으면 eco-friendly bag이라고 합니다. 한편 손잡이가 두 개 달리고 위가 벌어진 네모난 모양 자체는 tote bag이라고 부릅니다. 그래서 천으로 된 에코백은 reusable tote bag이라고 하면 모양과 용도가 한 번에 전해집니다. 마트 계산대에서 \"봉투 필요하세요?\"에 답할 때는 가방 이름을 길게 말할 필요 없이 \"I brought my own bag\"이라고 하면 됩니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"\"I brought a reusable bag.\""}</strong></Quote>
        <BulletList
          items={[
            <>{"I brought a reusable bag. (에코백 챙겨 왔어요.)"}</>,
            <>{"I keep a tote bag in my car. (차에 토트백 하나 넣어 다녀요.)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"Do you need a bag? — No, thanks. I brought my own. (봉투 필요하세요? — 아니요, 챙겨 왔어요.)"}</>,
            <>{"She carries her books in a canvas tote bag. (그녀는 캔버스 토트백에 책을 넣어 다녀요.)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
