import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "시간 있어요? 영어로 — \"Do you have a time?\"이 아니라 \"Do you have time?\"입니다",
  description:
    "\"시간 있어요?\"는 \"Do you have a time?\"이 아니라 \"Do you have time?\"입니다. 이 뜻의 time은 셀 수 없는 명사라 a를 붙이지 않습니다. \"Do you have the time?\"과의 차이까지 정리합니다.",
  alternates: { canonical: '/learn/do-you-have-time-not-do-you-have-a-time' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"“Do you have a time?”이 아니라 “Do you have time?”입니다"}
      practice={"Do you have time?"}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"“Do you have a time?” — “시간 있어요?”라는 뜻으로 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"한국어 “시간 있어요?”에서 “시간” 앞에 a를 붙이고 싶어지지만, “여유 시간”이라는 뜻의 time은 셀 수 없는 명사라 관사를 붙이지 않습니다. “Do you have time?”(시간 있어요?)이 정답입니다."}</Body>
        <BulletList
          items={[
            <><strong>{"Do you have time?"}</strong>{" (시간 있어요? — 여유 시간이 있냐는 질문)"}</>,
            <><strong>{"I don't have time."}</strong>{" (시간이 없어요.)"}</>,
            <><strong>{"Do you have time to talk?"}</strong>{" (이야기할 시간 있어요?)"}</>,
            <><strong>{"Do you have a time?"}</strong>{" ✗ (Do you have time?이 정답)"}</>,
            <><strong>{"I don't have a time."}</strong>{" ✗ (I don't have time.이 정답)"}</>,
          ]}
        />
        <Body>{"헷갈리는 이유는 time이 셀 수 있는 명사로 쓰이는 경우도 있기 때문입니다. “I had a good time.”(즐거운 시간을 보냈어요.), “It was a difficult time.”(힘든 시기였어요.)처럼 특정한 시간·시기를 말할 때는 a를 붙입니다. 하지만 “여유 시간”이라는 뜻일 때는 a를 붙이지 않습니다."}</Body>
        <Body>{"“Do you have the time?”은 또 다른 뜻입니다. “Do you have time?”은 “시간(여유)이 있어요?”라는 질문이고, “Do you have the time?”은 “지금 몇 시예요?”라는 질문입니다. 단 “Do you have the time to help me?”처럼 the time 뒤에 to부정사가 오면 “여유 시간”이라는 뜻이 됩니다. “Are you free?”(지금 한가해요?), “Can you spare a moment?”(잠깐 시간 내줄 수 있어요?)처럼 말할 수도 있습니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"“Do you have time?”"}</strong></Quote>
        <BulletList
          items={[
            <>{"Do you have time? (시간 있어요?)"}</>,
            <>{"Do you have time to talk later? (나중에 이야기할 시간 있어요?)"}</>,
            <>{"I don't have time today. (오늘은 시간이 없어요.)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"Do you have time to help me with this project? (이 프로젝트를 도와줄 시간 있어요?)"}</>,
            <>{"Excuse me, do you have the time? (실례합니다, 지금 몇 시예요? — the time은 “지금 시각”)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
