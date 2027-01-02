import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "맨투맨 영어로 — \"Man-to-Man\"이 아니라 \"Sweatshirt\"입니다",
  description: "맨투맨은 영어로 man-to-man이 아니라 sweatshirt입니다. man-to-man은 농구 대인 방어를 떠올리게 합니다.",
  alternates: { canonical: '/learn/sweatshirt-not-man-to-man' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"\"Man-to-Man\"이 아니라 \"Sweatshirt\"입니다"}
      practice={"Where did you get that gray sweatshirt?"}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"\"I bought a new man-to-man.\" — \"새 맨투맨 샀어요\"라는 뜻으로 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"\"맨투맨\"은 한국에서만 쓰는 콩글리시 이름이라, man-to-man이라고 하면 원어민은 옷이 아니라 농구의 대인 방어(man-to-man defense)나 \"남자 대 남자\"를 떠올립니다. 둥근 목에 긴 소매인 두꺼운 면 상의는 sweatshirt입니다. 남자 옷이라는 뜻도 아니라서 여자도 똑같이 sweatshirt라고 합니다. 목 부분이 둥근 형태를 강조하고 싶으면 crewneck sweatshirt라고 합니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"\"I bought a new sweatshirt.\""}</strong></Quote>
        <BulletList
          items={[
            <>{"I bought a new sweatshirt. (새 맨투맨 샀어요.)"}</>,
            <>{"Where did you get that sweatshirt? (그 맨투맨 어디서 샀어요?)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"She wore jeans and a gray sweatshirt. (그녀는 청바지에 회색 맨투맨을 입었어요.)"}</>,
            <>{"I'm looking for a loose crewneck sweatshirt. (넉넉한 둥근 목 맨투맨을 찾고 있어요.)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
