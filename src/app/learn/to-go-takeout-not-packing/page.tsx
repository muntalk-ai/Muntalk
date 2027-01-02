import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "포장해 주세요 영어로 — \"Packing\"이 아니라 \"Can I Get This To Go?\"입니다",
  description: "식당에서 포장해 달라고 할 때는 Can I get this to go?라고 합니다. 포장 주문은 미국·캐나다에서 takeout, 영국·호주에서는 takeaway입니다.",
  alternates: { canonical: '/learn/to-go-takeout-not-packing' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"\"Packing\"이 아니라 \"Can I Get This To Go?\"입니다"}
      practice={"Can I get this to go?"}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"\"I want packing.\" / \"Please packing.\" — 음식을 포장해 달라는 뜻으로 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"packing은 짐을 싸는 일이나 포장 재료를 뜻하는 말이라, 식당에서 \"I want packing\"이라고 하면 음식을 싸 달라는 뜻으로 바로 전해지지 않습니다. 매장에서 먹지 않고 가져가는 음식은 미국·캐나다에서 to go라고 하고, 포장 주문이나 포장 음식 자체는 takeout이라고 합니다. 영국·호주에서는 takeaway를 씁니다. 점원이 \"For here or to go?\"(여기서 드세요, 포장이세요?)라고 묻는 것도 이 표현입니다. 다만 pack이라는 동사 자체가 틀린 것은 아닙니다. 남은 음식을 싸 달라고 할 때는 \"Could you pack this up?\"이나 \"Could you wrap this up for me?\"라고 할 수 있고, 소스를 따로 담아 달라는 \"Can you pack the sauce separately?\"도 맞는 표현입니다. 선물 포장은 wrapping이라고 따로 말합니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"\"Can I get this to go?\""}</strong></Quote>
        <BulletList
          items={[
            <>{"Can I get this to go? (이거 포장해 주시겠어요?)"}</>,
            <>{"To go, please. (포장이요.)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"For here or to go? — To go, please. (여기서 드세요, 포장이세요? — 포장이요.)"}</>,
            <>{"Could I get a box for the leftovers? (남은 음식 담을 용기 하나 주시겠어요?)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
