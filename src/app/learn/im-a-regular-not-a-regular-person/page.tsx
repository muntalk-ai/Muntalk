import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "단골 영어로 — \"A Regular Person\"이 아니라 \"I'm a Regular Here\"입니다",
  description: "단골손님은 regular customer, 짧게는 a regular라고 합니다. a regular person은 평범한 사람이라는 전혀 다른 뜻입니다.",
  alternates: { canonical: '/learn/im-a-regular-not-a-regular-person' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"\"A Regular Person\"이 아니라 \"I'm a Regular Here\"입니다"}
      practice={"I'm a regular here."}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"\"I'm a regular person here.\" — 저는 여기 단골이라는 뜻으로 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"regular에는 규칙적인·평범한이라는 뜻이 있어, a regular person이라고 하면 단골이 아니라 평범한 사람, 보통 사람이라는 뜻이 됩니다. 단골손님은 regular customer라고 하고, 카페나 식당에서는 customer를 빼고 a regular라고만 해도 단골이라는 뜻이 됩니다. 그래서 \"I'm a regular here\"라고 하면 저는 여기 단골이라는 말이 됩니다. 가게 쪽에서 말할 때는 \"He's one of our regulars\"(그분은 우리 단골 중 한 분이에요)처럼 regulars로 복수형을 씁니다. 참고로 단골이 늘 시키는 메뉴는 the usual이라고 해서, 점원이 \"The usual?\"이라고 물으면 늘 드시던 걸로 드릴까요라는 뜻입니다. 마케팅 문구에서 보는 loyal customer는 충성 고객이라는 조금 더 격식 있는 표현입니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"\"I'm a regular here.\""}</strong></Quote>
        <BulletList
          items={[
            <>{"I'm a regular here. (저는 여기 단골이에요.)"}</>,
            <>{"She's a regular customer at our cafe. (그녀는 우리 카페 단골손님이에요.)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"The barista knows all the regulars by name. (바리스타는 단골들 이름을 다 알아요.)"}</>,
            <>{"The usual? — Yes, please. (늘 드시던 걸로요? — 네, 부탁해요.)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
