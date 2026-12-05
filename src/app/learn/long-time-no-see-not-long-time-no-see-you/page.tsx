import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "오랜만이에요 영어로 — \"Long time no see you\"가 아니라 \"Long time no see\"입니다",
  description:
    "\"오랜만이에요\"는 \"Long time no see you\"가 아니라 \"Long time no see\"입니다. 고정 표현이라 you를 붙이지 않습니다. \"It's been a while.\"도 함께 정리합니다.",
  alternates: { canonical: '/learn/long-time-no-see-not-long-time-no-see-you' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"“Long time no see you”가 아니라 “Long time no see”입니다"}
      practice={"Long time no see!"}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"“Long time no see you!” — “오랜만이에요!”라는 뜻으로 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"“오랜만이에요”에서 “너를 못 봤어”라는 뜻을 살리려고 you를 붙이고 싶어지지만, “Long time no see”는 고정된 관용 표현이라 you를 붙이지 않습니다."}</Body>
        <BulletList
          items={[
            <><strong>{"Long time no see!"}</strong>{" (오랜만이에요! — 고정 표현, you 없음)"}</>,
            <><strong>{"Long time no see! How have you been?"}</strong>{" (오랜만이에요! 어떻게 지냈어요?)"}</>,
            <><strong>{"Long time no see you!"}</strong>{" ✗ (Long time no see!가 정답)"}</>,
            <><strong>{"Long time not see!"}</strong>{" ✗ (no가 정답 — 고정 표현이라 not이 아님)"}</>,
            <><strong>{"Long time no seeing!"}</strong>{" ✗ (see 원형이 정답)"}</>,
          ]}
        />
        <Body>{"헷갈리는 이유는 “Long time no see” 자체가 문법적으로 완전한 문장이 아니기 때문입니다. 중국어 好久不見(오랫동안 보지 못했어)에서 온 피진 영어 표현이라 문법이 아니라 외워서 쓰는 표현입니다. 그래서 you를 붙이면 틀립니다. “Long time no talk!”(오랜만에 이야기하네요!)도 같은 구조라 talk 뒤에 you를 붙이지 않습니다."}</Body>
        <Body>{"격식 있는 자리에서는 “Long time no see”보다 “It's been a while.”(오랜만이네요.), “It's been a long time.”(오랜만이에요.)이 안전합니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"“Long time no see!”"}</strong></Quote>
        <BulletList
          items={[
            <>{"Long time no see! (오랜만이에요!)"}</>,
            <>{"Long time no see! How have you been? (오랜만이에요! 어떻게 지냈어요?)"}</>,
            <>{"It's been a while. (오랜만이네요. — 격식 있는 자리에서)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"Long time no see! It's great to catch up with you. (오랜만이에요! 다시 만나서 반가워요.)"}</>,
            <>{"Wow, long time no see. I didn't expect to run into you here. (와, 오랜만이에요. 여기서 만날 줄은 몰랐어요.)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
