import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "베란다 영어로 — 아파트 베란다는 \"Veranda\"가 아니라 \"Balcony\"입니다",
  description: "아파트 베란다는 영어로 balcony입니다. veranda는 보통 단독주택 1층에 지붕이 있는 공간을 가리킵니다.",
  alternates: { canonical: '/learn/balcony-not-veranda' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"아파트 베란다는 \"Veranda\"가 아니라 \"Balcony\"입니다"}
      practice={"Our apartment has a small balcony."}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"\"We grow tomatoes on the veranda.\" — 아파트 베란다에서 토마토를 키운다는 뜻으로 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"veranda도 실제 영어 단어이지만 가리키는 공간이 다릅니다. 영어 veranda(영국·호주식 표기 verandah)는 보통 단독주택 1층, 집 벽을 따라 길게 이어지고 지붕이 있는 야외 공간입니다. 북미에서는 비슷한 공간을 porch라고 부르는 경우가 많습니다. 반면 아파트처럼 위층에서 건물 밖으로 내민 공간은 balcony입니다. 한국 아파트에서 흔히 \"베란다\"라고 부르는 공간은 건축 용어로도 발코니에 해당하므로, 영어로 말할 때는 balcony가 맞습니다. 유리창으로 막아 실내처럼 쓰는 경우에도 enclosed balcony라고 하면 통합니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"\"We grow tomatoes on the balcony.\""}</strong></Quote>
        <BulletList
          items={[
            <>{"We grow tomatoes on the balcony. (우리는 베란다에서 토마토를 키워요.)"}</>,
            <>{"Our apartment has a small balcony. (우리 아파트에는 작은 베란다가 있어요.)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"Please don't smoke on the balcony. (베란다에서 담배 피우지 마세요.)"}</>,
            <>{"The laundry is drying on the balcony. (빨래가 베란다에서 마르고 있어요.)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
