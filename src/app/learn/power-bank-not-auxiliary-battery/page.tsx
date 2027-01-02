import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "보조배터리 영어로 — \"Auxiliary Battery\"가 아니라 \"Power Bank\"입니다",
  description: "보조배터리는 영어로 power bank 또는 portable charger입니다. auxiliary battery라고 직역하면 원어민이 바로 알아듣지 못합니다.",
  alternates: { canonical: '/learn/power-bank-not-auxiliary-battery' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"\"Auxiliary Battery\"가 아니라 \"Power Bank\"입니다"}
      practice={"My phone is dying. Do you have a portable charger?"}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"\"Can I borrow your auxiliary battery?\" — 보조배터리를 빌려달라는 뜻으로 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"\"보조\"를 사전에서 찾은 auxiliary나 sub를 붙여 직역하면 영어권에서 쓰는 제품명이 되지 않습니다. 휴대폰을 충전하려고 들고 다니는 배터리 기기는 power bank라고 하고, portable charger(휴대용 충전기)라고도 합니다. spare battery는 교체해서 끼우는 여분 배터리를 가리키는 경우가 많아, 케이블로 연결해 충전하는 보조배터리와는 그림이 다릅니다. 보조배터리 자체를 충전할 때도 charge를 씁니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"\"Can I borrow your power bank?\""}</strong></Quote>
        <BulletList
          items={[
            <>{"Can I borrow your power bank? (보조배터리 좀 빌려줄 수 있어요?)"}</>,
            <>{"My phone is dying. Do you have a portable charger? (휴대폰 배터리가 거의 다 닳았어요. 보조배터리 있어요?)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"This power bank can charge my phone twice. (이 보조배터리는 제 휴대폰을 두 번 충전할 수 있어요.)"}</>,
            <>{"I forgot to charge my power bank last night. (어젯밤에 보조배터리 충전하는 것을 깜빡했어요.)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
