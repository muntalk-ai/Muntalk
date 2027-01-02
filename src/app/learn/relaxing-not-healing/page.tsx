import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "힐링 영어로 — \"Healing Trip\"이 아니라 \"Relaxing Trip\"이 자연스럽습니다",
  description: "영어 healing은 상처·병의 치유나 깊은 회복을 뜻합니다. 일상적인 휴식·위로는 relaxing, soothing이라고 합니다. 힐링 여행·힐링 음악 표현까지 정리했습니다.",
  alternates: { canonical: '/learn/relaxing-not-healing' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"\"Healing Trip\"이 아니라 \"Relaxing Trip\"이 자연스럽습니다"}
      practice={"We went on a relaxing trip."}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"\"We went on a healing trip.\" / \"This music is so healing.\" — 힐링 여행을 다녀왔다, 음악이 힐링된다는 뜻으로 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"한국어 \"힐링\"은 휴식·위로·스트레스 해소를 뭉뚱그려 말하지만, 영어 healing은 상처가 아물거나 병이 낫는 치유, 깊은 마음의 상처에서 회복하는 무거운 뜻입니다. 그래서 카페나 음악 같은 가벼운 일상에서 healing이라고 하면 과장되게 들립니다. 긴장이 풀리고 편해지는 느낌은 relaxing, 소리나 향처럼 감각을 부드럽게 달래는 느낌은 soothing이라고 합니다. \"힐링 여행\"은 a relaxing trip이나 a relaxing getaway, \"힐링 음악\"은 soothing music이 자연스럽습니다. 반대로 \"힐링됐어요\"처럼 내 상태를 말할 때는 I feel relaxed라고 합니다. 깊은 슬픔이나 트라우마에서 회복하는 이야기라면 그때는 healing이 맞는 단어입니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"\"We went on a relaxing trip.\""}</strong></Quote>
        <BulletList
          items={[
            <>{"We went on a relaxing trip. (힐링 여행을 다녀왔어요.)"}</>,
            <>{"This music is so soothing. (이 음악 정말 힐링돼요.)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"I feel relaxed after the massage. (마사지를 받고 나니 힐링됐어요.)"}</>,
            <>{"A walk by the lake is so relaxing. (호숫가 산책은 정말 힐링돼요.)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
