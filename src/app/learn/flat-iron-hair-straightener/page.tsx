import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "고데기 영어로 — \"Flat Iron\"과 \"Hair Straightener\" 차이",
  description: "머리 펴는 고데기는 영어로 flat iron 또는 hair straightener입니다. 봉고데기(curling iron)와의 차이까지 정리했습니다.",
  alternates: { canonical: '/learn/flat-iron-hair-straightener' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"\"Flat Iron\"과 \"Hair Straightener\" 차이"}
      practice={"Can I borrow your flat iron?"}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"\"Can I borrow your hair iron?\" — 고데기를 빌려 달라는 뜻으로 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"한국어 \"고데기\"에 딱 맞는 영어 단어는 하나로 정해져 있지 않고, 모양에 따라 이름이 갈립니다. 두 장의 뜨거운 판으로 머리를 펴는 가장 흔한 고데기는 flat iron이라고 하고, hair straightener라고도 합니다. 일상 회화에서는 두 표현이 거의 같은 기기를 가리키고, 제품 페이지에서도 섞어 씁니다. 다만 hair straightener가 더 넓은 말이라 빗 모양으로 펴는 straightening brush까지 포함할 수 있습니다. 머리를 말아 웨이브를 만드는 봉고데기는 flat iron이 아니라 curling iron, 봉이 원통형이면 curling wand라고 합니다. 그래서 호텔이나 가게에서는 펴는 것인지 마는 것인지까지 말해야 정확합니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"\"Can I borrow your flat iron?\""}</strong></Quote>
        <BulletList
          items={[
            <>{"Can I borrow your flat iron? (고데기 좀 빌려줄래요?)"}</>,
            <>{"I straighten my hair with a flat iron every morning. (저는 매일 아침 고데기로 머리를 펴요.)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"She curled her hair with a curling iron. (그녀는 봉고데기로 머리를 말았어요.)"}</>,
            <>{"This hair straightener heats up in 30 seconds. (이 고데기는 30초 만에 뜨거워져요.)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
