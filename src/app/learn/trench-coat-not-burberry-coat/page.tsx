import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "바바리코트 영어로 — \"Burberry Coat\"가 아니라 \"Trench Coat\"입니다",
  description: "바바리코트는 영어로 trench coat입니다. Burberry는 브랜드 이름이라, 그 브랜드 제품이 아니면 그렇게 말하면 안 됩니다.",
  alternates: { canonical: '/learn/trench-coat-not-burberry-coat' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"\"Burberry Coat\"가 아니라 \"Trench Coat\"입니다"}
      practice={"I bought a beige trench coat for spring."}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"\"She is wearing a Burberry coat.\" — 브랜드와 상관없이 바바리코트(트렌치코트)를 입었다는 뜻으로 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"\"바바리\"는 영국 브랜드 Burberry(버버리)를 일본식으로 읽은 말이 한국에 들어온 것입니다. 영어에서 Burberry coat라고 하면 실제로 버버리 브랜드의 코트라는 뜻이 됩니다. 벨트가 달린 긴 방수 코트 자체의 일반 명칭은 trench coat입니다. 제1차 세계대전 때 참호(trench)에서 영국 장교들이 입던 코트에서 이름이 왔습니다. 버버리가 이 코트를 유명하게 만든 브랜드인 것은 맞지만, 다른 브랜드 제품까지 Burberry coat라고 부르면 사실과 다른 말이 됩니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"\"She is wearing a trench coat.\""}</strong></Quote>
        <BulletList
          items={[
            <>{"She is wearing a trench coat. (그녀는 바바리코트를 입고 있어요.)"}</>,
            <>{"I bought a beige trench coat for spring. (저는 봄에 입을 베이지색 트렌치코트를 샀어요.)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"This trench coat is water-resistant. (이 트렌치코트는 방수가 돼요.)"}</>,
            <>{"He tied the belt of his trench coat. (그는 트렌치코트 벨트를 묶었어요.)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
