import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "목도리 영어로 — \"Muffler\"보다 \"Scarf\"입니다",
  description: "목도리는 영어로 scarf가 가장 흔합니다. muffler는 두꺼운 보온용 목도리를 가리키는 다소 옛 표현이고, 북미에서는 자동차 소음기 뜻이 먼저 떠오릅니다.",
  alternates: { canonical: '/learn/scarf-not-muffler' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"\"Muffler\"보다 \"Scarf\"입니다"}
      practice={"I wrapped a wool scarf around my neck."}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"\"I wrapped a muffler around my neck.\" — 목에 목도리를 둘렀다는 뜻으로 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"한국에서 머플러라고 하니 muffler가 맞을 것 같지만, 영어에서 목에 두르는 천의 가장 흔한 이름은 scarf입니다. muffler가 틀린 단어는 아닙니다. 두껍고 따뜻한 보온용 목도리를 가리키는 말로 사전에 있지만, 다소 옛 표현이라 지금 일상 대화와 쇼핑몰에서는 scarf가 압도적으로 많습니다. 게다가 북미에서 muffler라고 하면 자동차 배기 소음을 줄이는 소음기를 먼저 떠올리는 사람이 많아, 목도리 뜻으로 쓰면 오해가 생길 수 있습니다. scarf는 얇은 장식용부터 두꺼운 겨울용까지 모두 포함해서, wool scarf(울 목도리), knit scarf(니트 목도리)처럼 소재를 붙여 구분합니다. 어깨까지 넓게 덮는 것은 shawl(숄)이라고 따로 부릅니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"\"I wrapped a scarf around my neck.\""}</strong></Quote>
        <BulletList
          items={[
            <>{"I wrapped a wool scarf around my neck. (목에 울 목도리를 둘렀어요.)"}</>,
            <>{"She wore a red scarf with her coat. (그녀는 코트에 빨간 목도리를 둘렀어요.)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"Don't forget your scarf — it's cold outside. (목도리 잊지 마세요, 밖이 추워요.)"}</>,
            <>{"He bought a knit scarf as a gift. (그는 선물로 니트 목도리를 샀어요.)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
