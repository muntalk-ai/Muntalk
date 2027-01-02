import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "캐리어 영어로 — 여행가방 \"캐리어\"는 \"Carrier\"가 아니라 \"Suitcase\"입니다",
  description: "바퀴 달린 여행가방 캐리어는 영어로 suitcase입니다. carrier라고 하면 항공사나 반려동물 이동장으로 들립니다. carry-on·checked baggage 차이까지 정리했습니다.",
  alternates: { canonical: '/learn/suitcase-not-carrier' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"여행가방 \"캐리어\"는 \"Carrier\"가 아니라 \"Suitcase\"입니다"}
      practice={"I bought a new suitcase for my trip."}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"\"I bought a new carrier for my trip.\" — 여행용 캐리어를 샀다는 뜻으로 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"한국어 \"캐리어\"는 한국어식 영어라 영어권에서는 여행가방으로 통하지 않습니다. carrier는 물건을 나르는 회사, 즉 항공사나 통신사를 뜻하거나, 반려동물을 넣는 이동장(pet carrier), 아기를 안는 아기띠(baby carrier)를 뜻합니다. 공항 카운터에서 carrier라고 하면 직원은 동물을 데리고 타는지 되물을 수 있습니다. 바퀴 달린 여행가방은 크기와 상관없이 suitcase라고 합니다. 기내에 들고 타는 작은 캐리어는 carry-on, 부치는 짐은 checked baggage라고 구분합니다. 짐 전체를 말하는 luggage와 baggage는 셀 수 없는 명사라 luggages라고 하지 않고, 셀 때는 two bags처럼 말합니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"\"I bought a new suitcase for my trip.\""}</strong></Quote>
        <BulletList
          items={[
            <>{"I bought a new suitcase for my trip. (여행용으로 새 캐리어를 샀어요.)"}</>,
            <>{"My suitcase hasn't arrived yet. (제 캐리어가 아직 안 왔어요.)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"This carry-on fits in the overhead bin. (이 기내 캐리어는 머리 위 선반에 들어가요.)"}</>,
            <>{"She packed her clothes in a large suitcase. (그녀는 큰 캐리어에 옷을 쌌어요.)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
