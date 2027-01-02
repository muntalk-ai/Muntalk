import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "사이다 영어로 — \"Cider\"가 아니라 \"Lemon-Lime Soda\"입니다",
  description: "한국 사이다는 영어로 cider가 아니라 lemon-lime soda입니다. 영어 cider는 사과로 만든 음료입니다.",
  alternates: { canonical: '/learn/lemon-lime-soda-not-cider' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"\"Cider\"가 아니라 \"Lemon-Lime Soda\"입니다"}
      practice={"Can I have a lemon-lime soda, please?"}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"\"Can I have a cider, please?\" — 식당에서 \"사이다 주세요\"라는 뜻으로 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"한국어 \"사이다\"는 일본을 거쳐 들어오면서 레몬향 투명 탄산음료를 뜻하게 됐지만, 영어 cider는 원래 사과로 만든 음료입니다. 영국·캐나다 등에서는 알코올이 든 사과주를, 미국에서는 무알코올 사과 음료를 가리키는 경우가 많아, 식당에서 cider를 주문하면 사과 음료가 나옵니다. 스프라이트·세븐업 같은 한국 사이다는 lemon-lime soda라고 해야 합니다. 브랜드명을 그대로 말해 \"a Sprite, please\"처럼 주문해도 자연스럽습니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"\"Can I have a lemon-lime soda, please?\""}</strong></Quote>
        <BulletList
          items={[
            <>{"Can I have a lemon-lime soda, please? (사이다 하나 주세요.)"}</>,
            <>{"Do you have Sprite? (스프라이트 있어요?)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"She ordered a lemon-lime soda with her fried chicken. (그녀는 치킨과 함께 사이다를 주문했어요.)"}</>,
            <>{"In Canada, cider usually means an apple drink. (캐나다에서 cider는 보통 사과 음료를 뜻해요.)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
