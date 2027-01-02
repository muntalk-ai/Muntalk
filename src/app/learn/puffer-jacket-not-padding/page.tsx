import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "패딩 영어로 — \"Padding\"이 아니라 \"Puffer Jacket\"입니다",
  description: "패딩 점퍼는 영어로 padding이 아니라 puffer jacket입니다. padding은 옷 속에 넣는 솜을 뜻합니다.",
  alternates: { canonical: '/learn/puffer-jacket-not-padding' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"\"Padding\"이 아니라 \"Puffer Jacket\"입니다"}
      practice={"I'm looking for a short black puffer jacket with a hood."}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"\"I'm looking for a black padding.\" — 매장에서 \"검은 패딩 찾고 있어요\"라는 뜻으로 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"영어 padding은 옷 자체가 아니라 속에 넣는 솜·완충재를 뜻합니다. 그래서 \"a black padding\"이라고 하면 옷을 찾는 말로 들리지 않습니다. 칸칸이 솜이 들어 부풀어 오른 겨울 점퍼는 puffer jacket입니다. 길이가 긴 롱패딩은 puffer coat, 오리털이 든 것은 down jacket이라고도 합니다. 영국에서는 padded jacket이라는 말도 씁니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"\"I'm looking for a black puffer jacket.\""}</strong></Quote>
        <BulletList
          items={[
            <>{"I'm looking for a black puffer jacket. (검은 패딩 찾고 있어요.)"}</>,
            <>{"It's cold, so wear your puffer coat. (추우니까 롱패딩 입어.)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"He was wearing a silver puffer jacket. (그는 은색 패딩을 입고 있었어요.)"}</>,
            <>{"This down jacket is warm but very light. (이 오리털 패딩은 따뜻한데 아주 가벼워요.)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
