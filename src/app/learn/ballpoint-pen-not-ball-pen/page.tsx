import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "볼펜 영어로 — \"Ball Pen\"이 아니라 \"Ballpoint Pen\"입니다",
  description: "볼펜은 영어로 ballpoint pen입니다. ball pen이라고 하면 어색하게 들립니다. 영국식 biro와 그냥 pen이라고 말하는 경우도 정리했습니다.",
  alternates: { canonical: '/learn/ballpoint-pen-not-ball-pen' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"\"Ball Pen\"이 아니라 \"Ballpoint Pen\"입니다"}
      practice={"Can I borrow a ballpoint pen?"}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"\"Can I borrow a ball pen?\" — 볼펜을 빌려달라는 뜻으로 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"한국어 \"볼펜\"은 일본어 ボールペン을 거쳐 들어온 말이라 ball pen이라고 옮기기 쉽지만, 영어에서는 펜 끝에 작은 공(ball)이 달린 끝(point)이라는 뜻의 ballpoint pen이라고 합니다. 줄여서 ballpoint라고만 해도 볼펜이라는 뜻으로 통하고, 영국에서는 발명가 이름에서 온 biro라고도 부릅니다. 일상 대화에서는 종류를 구분할 필요가 없으면 그냥 pen이라고만 해도 충분합니다. 예를 들어 \"Can I borrow a pen?\"이면 볼펜이든 다른 펜이든 빌려달라는 뜻으로 자연스럽습니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"\"Can I borrow a ballpoint pen?\""}</strong></Quote>
        <BulletList
          items={[
            <>{"Can I borrow a ballpoint pen? (볼펜 하나 빌려주실 수 있나요?)"}</>,
            <>{"Please write with a ballpoint pen. (볼펜으로 써 주세요.)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"This ballpoint pen is out of ink. (이 볼펜은 잉크가 다 됐어요.)"}</>,
            <>{"Sign here with a black pen. (여기에 검은 펜으로 서명해 주세요. — 종류 구분이 필요 없을 때)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
