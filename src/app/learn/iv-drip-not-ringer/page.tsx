import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "링거 영어로 — 병원에서 맞는 링거는 \"IV\"입니다",
  description: "수액 링거는 영어로 IV 또는 IV drip입니다. Ringer's solution은 특정 수액 이름이라 일상 회화에서는 쓰지 않습니다.",
  alternates: { canonical: '/learn/iv-drip-not-ringer' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"병원에서 맞는 링거는 \"IV\"입니다"}
      practice={"I got an IV at the hospital."}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"\"I got a ringer at the hospital.\" — 병원에서 링거를 맞았다는 뜻으로 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"\"링거\"는 원래 Ringer's solution이라는 특정 수액의 이름에서 온 말이라, 영어권에서 일상적으로 \"링거를 맞았다\"고 말할 때 쓰는 표현이 아닙니다. 정맥으로 수액이나 약을 천천히 넣는 것은 IV라고 하고, 장치까지 가리킬 때는 IV drip이라고 합니다. IV는 intravenous(정맥 내)의 줄임말로, 알파벳 그대로 \"아이-브이\"라고 읽습니다. 미국에서는 \"on an IV\", 영국에서는 \"on a drip\"이라고 하는 경우가 많습니다. 한국에서 흔한 영양 링거는 vitamin IV drip이라고 하면 알아듣습니다. 병원에서 증상을 설명할 때는 IV라는 단어 하나만 알아도 충분합니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"\"I got an IV at the hospital.\""}</strong></Quote>
        <BulletList
          items={[
            <>{"I got an IV at the hospital. (병원에서 링거를 맞았어요.)"}</>,
            <>{"She was on an IV for two days. (그녀는 이틀 동안 링거를 맞고 있었어요.)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"The doctor put me on an IV drip. (의사가 링거를 놔 줬어요.)"}</>,
            <>{"I felt better after the vitamin IV drip. (영양 링거를 맞고 나서 나아졌어요.)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
