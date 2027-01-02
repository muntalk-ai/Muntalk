import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "린스 영어로 — \"Rinse\"가 아니라 \"Conditioner\"입니다",
  description: "샴푸 후 쓰는 린스는 영어로 conditioner입니다. rinse는 '헹구다'라는 뜻이라 가게에서 찾으면 입 헹구는 제품으로 오해할 수 있습니다.",
  alternates: { canonical: '/learn/conditioner-not-rinse' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"\"Rinse\"가 아니라 \"Conditioner\"입니다"}
      practice={"I'm looking for conditioner."}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"\"I'm looking for rinse.\" — 가게에서 린스를 찾는다는 뜻으로 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"한국에서 \"린스\"는 샴푸 뒤 머리카락을 부드럽게 하는 제품 이름으로 굳어졌지만, 영어 rinse는 제품이 아니라 \"물로 헹구다\"라는 동작을 뜻합니다. 그래서 가게에서 rinse를 찾으면 직원이 못 알아듣거나, 입을 헹구는 mouth rinse를 찾는 것으로 오해할 수 있습니다. 머리에 쓰는 제품은 conditioner, 정확히는 hair conditioner라고 합니다. 한국에서는 린스와 컨디셔너를 가벼운 것과 진한 것으로 나눠 말하기도 하지만, 영어에서는 둘 다 conditioner 하나로 묶어 말합니다. 더 집중적으로 손상 머리를 관리하는 제품은 hair treatment라고 따로 부릅니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"\"I'm looking for conditioner.\""}</strong></Quote>
        <BulletList
          items={[
            <>{"I'm looking for conditioner. (린스를 찾고 있어요.)"}</>,
            <>{"I use conditioner after shampooing. (저는 샴푸 후에 린스를 써요.)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"Leave the conditioner in for three minutes, then rinse it out. (컨디셔너를 3분 두었다가 헹궈 내세요. — rinse는 여기서 '헹구다' 동작)"}</>,
            <>{"This shampoo and conditioner set is on sale. (이 샴푸·컨디셔너 세트가 세일 중이에요.)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
