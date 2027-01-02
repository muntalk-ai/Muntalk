import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "품절 영어로 — \"It Is Sell Out\"이 아니라 \"It's Sold Out\"입니다",
  description: "다 팔린 품절은 sold out, 일시적으로 재고가 없는 것은 out of stock입니다. 재입고는 back in stock이라고 합니다.",
  alternates: { canonical: '/learn/sold-out-out-of-stock-not-sell-out' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"\"It Is Sell Out\"이 아니라 \"It's Sold Out\"입니다"}
      practice={"It's sold out."}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"\"It is sell out.\" / \"It is out of stocked.\" — 품절됐다는 뜻으로 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"sell out은 팔다라는 동작을 말하는 동사구라서, 다 팔린 상태를 말할 때는 과거분사 sold를 써서 \"It's sold out\"이라고 해야 합니다. 마찬가지로 out of stock의 stock은 재고라는 명사라서 -ed를 붙인 out of stocked는 틀린 표현입니다. 두 표현의 쓰임도 조금 다릅니다. 준비한 수량이 다 팔린 경우, 예를 들어 공연 표나 한정 상품, 오늘 준비한 재료가 떨어진 메뉴는 sold out이 잘 맞습니다. 정식 상품인데 지금 재고가 없어 일시적으로 못 파는 경우는 out of stock이라고 하고, 다시 들어올 수 있다는 느낌이 있습니다. 가게가 주어일 때는 \"We're sold out of the cake\"(케이크는 다 팔렸어요), \"We're out of stock\"(재고가 없어요)처럼 말하고, 재입고됐을 때는 back in stock이라고 합니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"\"It's sold out.\""}</strong></Quote>
        <BulletList
          items={[
            <>{"It's sold out. (품절이에요.)"}</>,
            <>{"Sorry, that size is out of stock. (죄송합니다, 그 사이즈는 재고가 없어요.)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"The tickets sold out in ten minutes. (표가 10분 만에 매진됐어요.)"}</>,
            <>{"It's back in stock now. (지금 재입고됐어요.)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
