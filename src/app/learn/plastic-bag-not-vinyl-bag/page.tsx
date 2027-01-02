import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "비닐봉지 영어로 — \"Vinyl Bag\"이 아니라 \"Plastic Bag\"입니다",
  description: "비닐봉지는 영어로 plastic bag입니다. vinyl은 레코드판이나 PVC 재질을 떠올리게 해서 마트 봉지라는 뜻이 되지 않습니다.",
  alternates: { canonical: '/learn/plastic-bag-not-vinyl-bag' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"\"Vinyl Bag\"이 아니라 \"Plastic Bag\"입니다"}
      practice={"I don't need a plastic bag, thanks."}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"\"Can I get a vinyl bag?\" — 마트에서 비닐봉지 하나 달라는 뜻으로 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"한국어 \"비닐\"은 얇은 플라스틱 전반을 가리키는 말로 넓어졌지만, 영어 vinyl은 주로 PVC 재질이나 LP 레코드판을 떠올리게 하는 좁은 말입니다. 그래서 vinyl bag이라고 하면 마트에서 주는 얇은 봉지가 아니라, 두껍고 투명한 PVC 파우치 같은 물건을 떠올리기 쉽습니다. 마트·편의점에서 받는 봉지는 plastic bag이라고 하면 됩니다. 가게에서는 그냥 \"a bag\"이라고만 해도 대부분 통합니다. 종이봉투는 paper bag, 장바구니는 reusable bag이라고 구분합니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"\"Can I get a plastic bag?\""}</strong></Quote>
        <BulletList
          items={[
            <>{"Can I get a plastic bag? (비닐봉지 하나 주시겠어요?)"}</>,
            <>{"I don't need a plastic bag, thanks. (비닐봉지는 필요 없어요, 감사합니다.)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"Please put the milk in a separate plastic bag. (우유는 다른 비닐봉지에 넣어 주세요.)"}</>,
            <>{"I brought my own reusable bag. (저는 장바구니를 가져왔어요.)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
