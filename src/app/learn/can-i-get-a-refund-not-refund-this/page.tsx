import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "환불 영어로 — \"Refund This\"가 아니라 \"Can I Get a Refund?\"입니다",
  description: "환불은 refund, 반품은 return, 교환은 exchange입니다. 매장에서는 Can I get a refund? 또는 I'd like to return this라고 합니다.",
  alternates: { canonical: '/learn/can-i-get-a-refund-not-refund-this' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"\"Refund This\"가 아니라 \"Can I Get a Refund?\"입니다"}
      practice={"Can I get a refund?"}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"\"Please refund this shirt.\" / \"I want to refund this.\" — 이 셔츠를 환불해 달라는 뜻으로 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"refund는 돈을 돌려주는 일을 가리키는 말이라, 목적어에는 물건이 아니라 돈이나 결제 금액이 옵니다. 가게 쪽에서는 \"We can refund your payment.\"(결제 금액을 환불해 드릴 수 있어요.)라고 할 수 있지만, 손님이 물건을 들고 가서 \"refund this shirt\"라고 하면 셔츠 자체를 돌려준다는 어색한 말이 됩니다. 손님 입장에서는 명사로 쓰는 편이 자연스럽습니다. \"Can I get a refund?\"(환불받을 수 있나요?)라고 하고, a를 빼지 않습니다. 세 단어를 나눠 외우면 쉽습니다. return은 산 물건을 가게에 돌려주는 행동, refund는 돈을 돌려받는 결과, exchange는 다른 사이즈나 다른 물건으로 바꾸는 것입니다. 그래서 \"I'd like to return this and get a refund.\"(이거 반품하고 환불받고 싶어요.)처럼 이어서 말하면 뜻이 분명해집니다. 교환이면 \"Can I exchange this for a smaller size?\"(더 작은 사이즈로 교환할 수 있나요?)라고 합니다. 환불 대신 가게에서만 쓸 수 있는 적립금으로 주면 store credit이라고 합니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"\"Can I get a refund?\""}</strong></Quote>
        <BulletList
          items={[
            <>{"Can I get a refund? (환불받을 수 있나요?)"}</>,
            <>{"I'd like to return this. Here's my receipt. (이거 반품하고 싶어요. 영수증 여기 있어요.)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"Can I exchange this for a larger size? (더 큰 사이즈로 교환할 수 있나요?)"}</>,
            <>{"We can give you store credit instead of a refund. (환불 대신 매장 적립금으로 드릴 수 있어요.)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
