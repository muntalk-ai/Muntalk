import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "가글 영어로 — 제품은 \"Gargle\"이 아니라 \"Mouthwash\"입니다",
  description: "입안을 헹구는 가글 제품은 영어로 mouthwash입니다. gargle은 목을 헹구는 동작을 뜻합니다. mouth rinse와의 차이도 정리했습니다.",
  alternates: { canonical: '/learn/mouthwash-not-gargle' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"제품은 \"Gargle\"이 아니라 \"Mouthwash\"입니다"}
      practice={"I bought a bottle of mouthwash."}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"\"I bought a bottle of gargle.\" — 가글 제품을 샀다는 뜻으로 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"한국에서 \"가글\"은 입안을 헹구는 제품 이름으로 쓰이지만, 영어 gargle은 주로 고개를 젖히고 목 안쪽을 액체로 헹구는 동작을 뜻합니다. 입 냄새 예방·구강 관리용으로 파는 제품은 mouthwash라고 하고, mouth rinse라고도 합니다. gargle이 명사로 아예 안 쓰이는 것은 아닙니다. 목 소독용 약액(가글액)을 가리킬 때는 gargle이나 gargle solution이라고 하기도 합니다. 그래서 일상 구강청결제를 살 때는 mouthwash, 목이 아파서 쓰는 약액을 찾을 때는 medicated gargle처럼 구분하면 정확합니다. 동작을 말할 때는 \"gargle with mouthwash\"처럼 둘을 함께 씁니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"\"I bought a bottle of mouthwash.\""}</strong></Quote>
        <BulletList
          items={[
            <>{"I bought a bottle of mouthwash. (가글 한 병을 샀어요.)"}</>,
            <>{"I use mouthwash every night. (저는 매일 밤 가글을 써요.)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"Gargle with warm salt water if your throat hurts. (목이 아프면 따뜻한 소금물로 가글하세요. — gargle은 동작)"}</>,
            <>{"This mouthwash is alcohol-free. (이 가글은 무알코올이에요.)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
