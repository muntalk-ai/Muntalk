import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "너한테 화났어 영어로 — \"I am angry to you\"가 아니라 \"I am angry with you\"입니다",
  description:
    "\"너한테 화났어\"는 \"I am angry to you\"가 아니라 \"I am angry with you\"입니다. 사람에게는 with, 상황·원인에는 at·about을 씁니다. \"I'm mad at you\"와의 차이까지 정리합니다.",
  alternates: { canonical: '/learn/angry-with-you-not-angry-to-you' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"“I am angry to you”가 아니라 “I am angry with you”입니다"}
      practice={"I am angry with you."}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"“I am angry to you.” — “너한테 화났어”라는 뜻으로 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"한국어 “너한테 화났어”에서 “~한테”를 to로 옮기고 싶어지지만, 사람에게 화가 났을 때는 angry 뒤에 with가 옵니다. “I am angry with you.”(너한테 화났어.)가 정답입니다."}</Body>
        <BulletList
          items={[
            <><strong>{"I am angry with you."}</strong>{" (너한테 화났어. — 사람 + with)"}</>,
            <><strong>{"She was angry with me for being late."}</strong>{" (그녀는 내가 늦어서 나한테 화났어요.)"}</>,
            <><strong>{"I am angry to you."}</strong>{" ✗ (I am angry with you.가 정답)"}</>,
            <><strong>{"I am angry on you."}</strong>{" ✗ (I am angry with you.가 정답)"}</>,
            <><strong>{"I am angry for you."}</strong>{" ✗ (다른 뜻: “너 대신 화났어” — 화난 대상이 아님)"}</>,
          ]}
        />
        <Body>{"헷갈리는 이유는 angry 뒤에 오는 전치사가 대상에 따라 바뀌기 때문입니다. 사람에게는 with, 상황·행동·사물에는 at, 원인·이유에는 about을 씁니다. “I am angry at the situation.”(그 상황이 화가 나요.), “I am angry about what he said.”(그가 한 말이 화가 나요.)처럼 말합니다."}</Body>
        <Body>{"미국식 구어에서는 사람에게도 “I'm mad at you.”(너한테 화났어.)를 자주 씁니다. mad는 at과 짝을 이루고, angry는 with와 짝을 이룬다고 외워두면 됩니다. “I am angry to learn that you lied.”처럼 angry 뒤에 to부정사가 오는 경우도 있지만, 이때 to는 화나게 된 계기를 말하는 것이지 사람을 가리키는 게 아닙니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"“I am angry with you.”"}</strong></Quote>
        <BulletList
          items={[
            <>{"I am angry with you. (너한테 화났어.)"}</>,
            <>{"He is angry with his brother. (그는 자기 형한테 화났어요.)"}</>,
            <>{"I'm mad at you. (너한테 화났어. — 미국식 구어)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"I'm angry with you for being late. (늦어서 너한테 화났어.)"}</>,
            <>{"She is angry about the noisy party. (그녀는 시끄러운 파티 때문에 화가 났어요.)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
