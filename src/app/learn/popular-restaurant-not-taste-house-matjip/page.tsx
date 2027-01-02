import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "맛집 영어로 — \"Taste House\"가 아니라 \"A Popular Restaurant Known for Its Food\"입니다",
  description: "맛집에 딱 맞는 영어 한 단어는 없습니다. 잘 알려진 맛집은 a popular restaurant known for its food, 숨은 맛집은 a hidden gem이라고 합니다.",
  alternates: { canonical: '/learn/popular-restaurant-not-taste-house-matjip' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"\"Taste House\"가 아니라 \"A Popular Restaurant Known for Its Food\"입니다"}
      practice={"It's a popular restaurant known for its food."}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"\"This is a taste house.\" / \"This is a delicious house.\" — 여기가 맛집이라는 뜻으로 직역해 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"맛집을 글자 그대로 옮기면 taste house가 되지만, 영어권에서는 무슨 가게인지 알 수 없는 말이 됩니다. 맛집은 단순히 식당이 아니라 음식이 맛있기로 소문난 곳이라는 평판까지 담긴 말이라, 영어로 옮길 때는 어떤 맛집인지 나눠 말하는 편이 정확합니다. 많은 사람이 알고 줄까지 서는 곳은 a popular restaurant known for its food(음식으로 잘 알려진 인기 식당), 아직 아는 사람이 적은 숨은 맛집은 a hidden gem(숨은 보석 같은 곳)이라고 합니다. 작고 허름해 보여도 음식이 맛있는 노포 느낌은 a hole-in-the-wall이라고 하고, 내가 믿고 자주 가는 곳은 my go-to place라고 합니다. famous restaurant라고만 하면 맛 때문이 아니라 다른 이유로 유명하다는 뜻으로 들릴 수도 있어, known for its food를 붙이면 뜻이 분명해집니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"\"It's a popular restaurant known for its food.\""}</strong></Quote>
        <BulletList
          items={[
            <>{"It's a popular restaurant known for its food. (음식으로 잘 알려진 맛집이에요.)"}</>,
            <>{"This place is a hidden gem. (여기는 숨은 맛집이에요.)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"Do you know any good restaurants around here? (이 근처에 맛집 알아요?)"}</>,
            <>{"It's a little hole-in-the-wall, but the noodles are amazing. (작고 허름한 가게지만 국수가 정말 맛있어요.)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
