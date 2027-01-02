import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "츄리닝 영어로 — \"Training\"이 아니라 \"Tracksuit\"입니다",
  description: "츄리닝(운동복 한 벌)은 영어로 tracksuit입니다. training만 말하면 훈련이라는 뜻이 됩니다. 바지만은 sweatpants라고 합니다.",
  alternates: { canonical: '/learn/tracksuit-not-training' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"\"Training\"이 아니라 \"Tracksuit\"입니다"}
      practice={"She changed into a tracksuit after work."}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"\"He is wearing a training.\" — 그는 츄리닝을 입고 있다는 뜻으로 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"\"츄리닝\"은 training을 일본식으로 읽은 말이 한국에 들어온 것으로, 영어 training은 옷이 아니라 훈련·교육을 뜻합니다. 그래서 \"a training\"이라고 하면 옷을 입었다는 말이 되지 않습니다. 상하 한 벌 운동복은 영국식으로는 tracksuit, 미국식으로는 sweatsuit 또는 sweats라고 합니다. 한국에서는 바지만 가리켜 츄리닝이라고 하는 경우도 많은데, 그때는 sweatpants(미국)나 track pants라고 해야 정확합니다. 상의 재킷만은 track jacket입니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"\"He is wearing a tracksuit.\""}</strong></Quote>
        <BulletList
          items={[
            <>{"He is wearing a tracksuit. (그는 츄리닝을 입고 있어요.)"}</>,
            <>{"I usually wear sweatpants at home. (저는 집에서는 보통 츄리닝 바지를 입어요.)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"She changed into a tracksuit after work. (그녀는 퇴근 후 츄리닝으로 갈아입었어요.)"}</>,
            <>{"These sweatpants are really comfortable. (이 츄리닝 바지는 정말 편해요.)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
