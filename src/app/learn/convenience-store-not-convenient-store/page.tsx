import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "편의점 영어로 — \"Convenient Store\"가 아니라 \"Convenience Store\"입니다",
  description: "편의점은 convenient store가 아니라 convenience store입니다. convenient는 편리하다는 형용사, convenience는 편리함이라는 명사입니다.",
  alternates: { canonical: '/learn/convenience-store-not-convenient-store' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"\"Convenient Store\"가 아니라 \"Convenience Store\"입니다"}
      practice={"I stopped by a convenience store."}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"\"I stopped by a convenient store.\" — 편의점에 들렀다는 뜻으로 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"편리하다는 형용사가 convenient라서 convenient store라고 하기 쉽지만, 영어에서 이 가게의 이름은 convenience store로 굳어 있습니다. convenience는 편리함·편의라는 명사라서, convenience store는 편리함을 파는 가게, 즉 늦게까지 열고 필요한 물건을 가까이서 살 수 있는 가게라는 뜻으로 만들어진 이름입니다. convenient store라고 하면 뜻은 대충 전해져도 원어민에게는 어색하게 들립니다. convenient 자체는 다른 곳에서 잘 씁니다. \"It's convenient to live near a station.\"(역 가까이 사는 게 편리해요.)처럼 장소나 상황이 편리하다고 할 때 씁니다. 동네 모퉁이에 있는 작은 가게는 미국·캐나다에서 corner store라고도 부르고, 뉴욕에서는 bodega라는 말도 씁니다. 다만 한국 편의점처럼 택배·공과금·즉석식품까지 되는 가게를 설명할 때는 convenience store가 가장 안전합니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"\"I stopped by a convenience store.\""}</strong></Quote>
        <BulletList
          items={[
            <>{"I stopped by a convenience store on my way home. (집에 가는 길에 편의점에 들렀어요.)"}</>,
            <>{"There's a convenience store right around the corner. (바로 모퉁이에 편의점이 있어요.)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"The convenience store near my house is open 24 hours. (우리 집 근처 편의점은 24시간 열어요.)"}</>,
            <>{"Living near a station is really convenient. (역 가까이 사는 건 정말 편리해요.)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
