import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "와이셔츠 영어로 — \"Y-Shirt\"가 아니라 \"Dress Shirt\"입니다",
  description: "와이셔츠는 영어로 Y-shirt가 아니라 dress shirt입니다. 흰 셔츠를 강조할 때는 white shirt라고 합니다.",
  alternates: { canonical: '/learn/dress-shirt-not-y-shirt' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"\"Y-Shirt\"가 아니라 \"Dress Shirt\"입니다"}
      practice={"I wore a dress shirt and a tie."}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"\"I wore a Y-shirt to the interview.\" — \"면접에 와이셔츠를 입고 갔어요\"라는 뜻으로 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"\"와이셔츠\"는 white shirt를 일본식으로 줄여 부르던 말에서 온 콩글리시라, 영어에는 Y-shirt라는 단어가 없습니다. 정장 안에 입는 칼라·단추 셔츠는 dress shirt입니다. 색이 흰색이라는 점만 말하고 싶으면 white shirt, 앞단추 셔츠 전반은 button-up shirt라고 합니다. 영국에서는 dress shirt가 연회용 셔츠를 가리키기도 하니, 일상에서는 white shirt나 button-up shirt가 더 무난할 때도 있습니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"\"I wore a dress shirt to the interview.\""}</strong></Quote>
        <BulletList
          items={[
            <>{"I wore a dress shirt to the interview. (면접에 와이셔츠를 입고 갔어요.)"}</>,
            <>{"He wore a white shirt and a tie. (그는 흰 셔츠에 넥타이를 맸어요.)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"I need to iron my dress shirt for tomorrow. (내일 입을 와이셔츠를 다려야 해요.)"}</>,
            <>{"She bought a new button-up shirt for work. (그녀는 출근용으로 새 셔츠를 샀어요.)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
