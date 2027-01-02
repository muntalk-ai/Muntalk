import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "핫도그 영어로 — 한국 핫도그는 \"Hot Dog\"가 아니라 \"Korean Corn Dog\"입니다",
  description: "한국 핫도그는 영어로 Korean corn dog입니다. hot dog는 빵에 소시지를 끼운 음식이라, 그대로 말하면 다른 음식이 나옵니다.",
  alternates: { canonical: '/learn/korean-corn-dog-not-hot-dog' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"한국 핫도그는 \"Hot Dog\"가 아니라 \"Korean Corn Dog\"입니다"}
      practice={"This Korean corn dog is filled with mozzarella cheese."}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"\"I ate a hot dog at the rest stop.\" — 휴게소에서 한국식 핫도그(막대에 꽂아 튀긴 것)를 먹었다는 뜻으로 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"영어 hot dog는 길쭉한 빵에 소시지를 끼운 음식입니다. 막대에 꽂은 소시지나 치즈에 반죽을 입혀 튀긴 한국 핫도그는 영어권에서 Korean corn dog이라고 부릅니다. 원래 미국 corn dog은 옥수수가루 반죽을 입힌 소시지인데, 한국식은 밀가루·쌀가루 반죽에 치즈나 감자 토핑이 올라가는 경우가 많아 앞에 Korean을 붙여 구분합니다. 한국 안에서는 그냥 핫도그라고 해도 통하지만, 외국 친구에게 설명할 때는 Korean corn dog이라고 해야 그림이 그려집니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"\"I ate a Korean corn dog at the rest stop.\""}</strong></Quote>
        <BulletList
          items={[
            <>{"I ate a Korean corn dog at the rest stop. (저는 휴게소에서 핫도그를 먹었어요.)"}</>,
            <>{"This Korean corn dog is filled with mozzarella cheese. (이 핫도그 안에는 모짜렐라 치즈가 들어 있어요.)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"Do you want sugar on your Korean corn dog? (핫도그에 설탕 묻혀 드릴까요?)"}</>,
            <>{"I ordered a classic hot dog with mustard. (저는 머스터드를 뿌린 클래식 핫도그를 주문했어요. — 빵에 끼운 것)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
