import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "원샷 영어로 — \"One Shot!\"이 아니라 \"Bottoms Up!\"입니다",
  description: "술자리에서 잔을 비우자는 원샷은 영어로 Bottoms up! 또는 Chug it!이라고 합니다.",
  alternates: { canonical: '/learn/bottoms-up-not-one-shot' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"\"One Shot!\"이 아니라 \"Bottoms Up!\"입니다"}
      practice={"No thanks, I'll just sip mine."}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"\"One shot! One shot!\" — 술자리에서 \"원샷! 원샷!\"이라고 외치는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"\"원샷\"은 한국에서만 쓰는 콩글리시라, 영어로 One shot!이라고 외치면 원어민은 한 번의 기회나 커피 한 샷을 떠올립니다. 잔 바닥(bottom)이 위로 올라가도록 비우자는 뜻의 Bottoms up!이 원샷 구호에 가깝고, 단숨에 들이키라는 동사는 chug입니다. 참고로 소주 한 잔·에스프레소 한 샷처럼 양을 셀 때는 a shot of soju, a shot of espresso처럼 shot을 쓰는 것이 맞습니다. 무리해서 마시고 싶지 않을 때는 \"No thanks, I'll just sip mine.\"(괜찮아요, 천천히 마실게요)이라고 하면 됩니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"\"Bottoms up!\""}</strong></Quote>
        <BulletList
          items={[
            <>{"Bottoms up! (원샷!)"}</>,
            <>{"Chug it! Chug it! (마셔라! 마셔라!)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"Everyone raised their glasses and shouted, \"Bottoms up!\" (모두 잔을 들고 \"원샷!\"이라고 외쳤어요.)"}</>,
            <>{"He chugged his beer in five seconds. (그는 맥주를 5초 만에 원샷했어요.)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
