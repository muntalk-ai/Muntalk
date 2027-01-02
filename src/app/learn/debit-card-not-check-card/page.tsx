import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "체크카드 영어로 — \"Check Card\"가 아니라 \"Debit Card\"입니다",
  description: "통장에서 바로 빠져나가는 체크카드는 영어로 debit card입니다. 신용카드(credit card)와의 차이와 계산대에서 묻는 말까지 정리했습니다.",
  alternates: { canonical: '/learn/debit-card-not-check-card' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"\"Check Card\"가 아니라 \"Debit Card\"입니다"}
      practice={"I'll pay with my debit card."}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"\"I'll pay with my check card.\" — 체크카드로 내겠다는 뜻으로 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"한국어 \"체크카드\"를 그대로 옮긴 check card는 영어권에서 일상적으로 쓰는 말이 아닙니다. 결제 즉시 통장에서 돈이 빠져나가는 카드는 debit card라고 합니다. 반대로 먼저 쓰고 나중에 갚는 신용카드는 credit card입니다. 계산대에서 점원이 \"Debit or credit?\"이라고 묻는 경우가 있는데, 이는 체크카드로 낼지 신용카드로 낼지 묻는 말입니다. debit은 \"인출, 차감\"이라는 뜻이라 발음은 \"데빗\"에 가깝습니다. 캐나다에서는 Interac debit처럼 결제망 이름을 붙여 말하기도 하지만, debit card라고만 해도 어디서나 통합니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"\"I'll pay with my debit card.\""}</strong></Quote>
        <BulletList
          items={[
            <>{"I'll pay with my debit card. (체크카드로 낼게요.)"}</>,
            <>{"Is that a debit card or a credit card? (그거 체크카드예요, 신용카드예요?)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"The money comes straight out of my account with a debit card. (체크카드는 돈이 통장에서 바로 빠져나가요.)"}</>,
            <>{"I left my debit card at home. (체크카드를 집에 두고 왔어요.)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
