import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "크로스백 영어로 — \"Cross Bag\"보다 \"Crossbody Bag\"입니다",
  description: "크로스백은 영어로 crossbody bag입니다. 긴 끈을 한쪽 어깨에서 반대쪽 허리까지 대각선으로 메는 가방을 말합니다.",
  alternates: { canonical: '/learn/crossbody-bag-not-cross-bag' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"\"Cross Bag\"보다 \"Crossbody Bag\"입니다"}
      practice={"I bought a crossbody bag for my trip."}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"\"I bought a cross bag.\" — 크로스백을 샀다는 뜻으로 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"한국어 크로스백을 그대로 옮기면 cross bag이 되지만, 영어 쇼핑몰과 일상 대화에서 표준 이름은 crossbody bag입니다. crossbody는 몸을 가로질러 멘다는 뜻이라, 긴 끈을 한쪽 어깨에 걸고 가방이 반대쪽 허리에 오게 대각선으로 메는 방식을 가리킵니다. cross bag이라는 표기가 아주 없는 것은 아니지만 드물어서, 검색하거나 매장에서 말할 때는 crossbody bag가 훨씬 잘 통합니다. 같은 가방이라도 끈을 짧게 해 한쪽 어깨에만 걸면 shoulder bag(숄더백)이고, 끈을 늘여 몸을 가로질러 메면 crossbody bag가 됩니다. 가슴 앞에 짧게 메는 작은 가방은 sling bag, 허리에 차는 가방을 가슴으로 올려 멘 것은 belt bag이라고 따로 부르기도 합니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"\"I bought a crossbody bag.\""}</strong></Quote>
        <BulletList
          items={[
            <>{"I bought a crossbody bag for my trip. (여행용으로 크로스백을 샀어요.)"}</>,
            <>{"She wears her phone in a small crossbody bag. (그녀는 작은 크로스백에 휴대폰을 넣고 다녀요.)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"A crossbody bag keeps both hands free. (크로스백은 두 손을 자유롭게 해 줘요.)"}</>,
            <>{"This shoulder bag can also be worn as a crossbody bag. (이 숄더백은 크로스백으로도 멜 수 있어요.)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
