import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "수영할 줄 알아요 영어로 — \"I know to swim\"이 아니라 \"I know how to swim\"입니다",
  description:
    "\"수영할 줄 알아요\"는 \"I know to swim\"이 아니라 \"I know how to swim\"입니다. 능력을 말할 때는 know 뒤에 how to가 붙습니다. \"I know swimming\"과의 차이까지 정리합니다.",
  alternates: { canonical: '/learn/know-how-to-swim-not-know-to-swim' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"“I know to swim”이 아니라 “I know how to swim”입니다"}
      practice={"I know how to swim."}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"“I know to swim.” — “수영할 줄 알아요”라는 뜻으로 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"한국어 “수영할 줄 알아요”에서 “알다”를 know, “수영하다”를 to swim으로 그대로 옮기면 “I know to swim”이 됩니다. 하지만 영어에서 능력을 말할 때는 know 뒤에 how to가 붙습니다. “I know how to swim.”(수영할 줄 알아요.)이 정답입니다."}</Body>
        <BulletList
          items={[
            <><strong>{"I know how to swim."}</strong>{" (수영할 줄 알아요. — know + how to + 동사원형)"}</>,
            <><strong>{"She knows how to drive."}</strong>{" (그녀는 운전할 줄 알아요.)"}</>,
            <><strong>{"I know to swim."}</strong>{" ✗ (I know how to swim.이 정답)"}</>,
            <><strong>{"Do you know to play the piano?"}</strong>{" ✗ (Do you know how to play the piano?가 정답)"}</>,
          ]}
        />
        <Body>{"헷갈리는 이유는 know 뒤에 to부정사가 오는 경우가 있기 때문입니다. “I know what to do.”(뭘 해야 할지 알아요.), “I know where to go.”(어디로 가야 할지 알아요.)처럼 의문사(what·where·when·how)가 붙으면 to부정사가 옵니다. 하지만 의문사 없이 동사만 올 때는 how를 빼면 안 됩니다."}</Body>
        <Body>{"“I know swimming.”도 틀립니다. “Do you know swimming?”은 “수영이라는 것을 아세요?”라는 뜻이 되어 버립니다. 반대로 “I know English.”(영어를 알아요.)는 맞습니다. 이때는 지식이라 how가 필요 없고, “I know how to speak English.”(영어로 말할 줄 알아요.)는 말하는 능력을 말할 때 씁니다. 둘 다 맞지만 뜻이 다릅니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"“I know how to swim.”"}</strong></Quote>
        <BulletList
          items={[
            <>{"I know how to swim. (수영할 줄 알아요.)"}</>,
            <>{"She knows how to drive. (그녀는 운전할 줄 알아요.)"}</>,
            <>{"He knows how to cook. (그는 요리할 줄 알아요.)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"I don't know how to swim, but I want to learn. (수영할 줄 모르지만 배우고 싶어요.)"}</>,
            <>{"Do you know how to play the piano? (피아노 칠 줄 아세요?)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
