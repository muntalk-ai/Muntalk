import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "탤런트 영어로 — \"Talent\"가 아니라 \"Actor\" 또는 \"TV Personality\"입니다",
  description: "탤런트는 영어로 배우면 actor, TV로 알려진 사람이면 TV personality, 유명인이면 celebrity라고 합니다. talent는 재능이라는 뜻입니다.",
  alternates: { canonical: '/learn/tv-personality-not-talent' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"\"Talent\"가 아니라 \"Actor\" 또는 \"TV Personality\"입니다"}
      practice={"He is a well-known TV personality in Korea."}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"\"She is a famous talent.\" — \"그녀는 유명한 탤런트예요\"라는 뜻으로 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"영어 talent의 기본 뜻은 \"재능\"입니다. \"She is a real talent.\"처럼 말하면 \"그녀는 정말 재능 있는 사람이다\"라는 뜻이 되지, TV에 나오는 배우라는 뜻이 되지 않습니다. 한국에서 \"탤런트\"는 원래 방송사 공채 출신 TV 드라마 배우를 가리키던 말이라, 영어로 옮길 때는 활동에 맞춰 나눠 말하는 것이 자연스럽습니다. 드라마·영화 배우는 actor, TV 출연으로 알려진 사람은 TV personality, 직업과 상관없이 널리 알려진 유명인은 celebrity입니다. 참고로 방송 제작 현장에서는 출연자들을 묶어 the talent라고 부르는 업계 용법도 있지만, 일상 대화에서 \"나는 탤런트예요\"라고 소개하는 표현으로는 쓰지 않습니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"\"She is a famous actor.\" / \"She is a well-known TV personality.\""}</strong></Quote>
        <BulletList
          items={[
            <>{"She is a famous actor. (그녀는 유명한 탤런트예요. — 배우인 경우)"}</>,
            <>{"He is a well-known TV personality in Korea. (그는 한국에서 잘 알려진 방송인이에요.)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"Who is your favorite celebrity? (가장 좋아하는 유명인은 누구예요?)"}</>,
            <>{"She has a talent for acting. (그녀는 연기에 재능이 있어요.)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
