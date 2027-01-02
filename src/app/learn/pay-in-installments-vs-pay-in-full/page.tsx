import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "할부·일시불 영어로 — \"Pay in Monthly Installments\"와 \"Pay in Full\" 차이",
  description: "3개월 할부는 pay in three monthly installments, 일시불은 pay in full입니다. 무이자 할부(interest-free) 표현까지 정리했습니다.",
  alternates: { canonical: '/learn/pay-in-installments-vs-pay-in-full' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"\"Pay in Monthly Installments\"와 \"Pay in Full\" 차이"}
      practice={"Can I pay in three monthly installments?"}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"\"Can I pay by halbu?\" / \"I'll pay by one-time.\" — 할부·일시불을 직역해 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"한국 카드 결제에서 매일 쓰는 \"할부\"와 \"일시불\"은 영어에 딱 맞는 한 단어가 없어서 문장으로 풀어 말해야 합니다. 할부는 금액을 나눠 내는 것이므로 pay in installments라고 하고, 개월 수까지 말하면 pay in three monthly installments(3개월 할부)처럼 됩니다. installment는 미국식 철자이고 영국식은 instalment로 l이 하나 빠집니다. 반대로 한 번에 다 내는 일시불은 pay in full이라고 합니다. lump sum이라는 말도 있지만 이는 \"목돈을 한꺼번에\"라는 뉘앙스라 카드 결제창의 일시불에는 pay in full이 자연스럽습니다. 무이자 할부는 interest-free installments라고 하면 됩니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"\"Can I pay in three monthly installments?\""}</strong></Quote>
        <BulletList
          items={[
            <>{"Can I pay in three monthly installments? (3개월 할부로 할 수 있어요?)"}</>,
            <>{"I'll just pay in full. (일시불로 할게요.)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"The phone is available in twelve interest-free installments. (그 휴대폰은 12개월 무이자 할부가 돼요.)"}</>,
            <>{"She paid for the car in full. (그녀는 차 값을 일시불로 냈어요.)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
