import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "선크림 영어로 — 미국에서는 \"Sun Cream\"보다 \"Sunscreen\"입니다",
  description: "선크림은 영어로 sunscreen입니다. sun cream은 영국에서는 통하지만 미국 매장·제품 라벨에서는 sunscreen이 일반적입니다.",
  alternates: { canonical: '/learn/sunscreen-not-sun-cream' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"미국에서는 \"Sun Cream\"보다 \"Sunscreen\"입니다"}
      practice={"Don't forget to put on sunscreen."}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"\"I need to buy sun cream.\" — 미국 여행 중 선크림을 사야 한다는 뜻으로 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"완전히 틀린 말은 아닙니다. 영국에서는 sun cream(또는 suncream)이라고 실제로 말합니다. 다만 미국과 글로벌 화장품 시장에서는 제품 라벨과 일상 표현 모두 sunscreen이 압도적으로 일반적입니다. 그래서 미국 매장에서 sun cream을 찾으면 직원이 한 박자 늦게 알아들을 수 있습니다. 제형이 크림이든 스틱이든 스프레이든 자외선 차단제 전체를 sunscreen이라고 부릅니다. sunblock이라는 말도 쓰이지만, 자외선을 완전히 막는다는 인상을 줘서 제품 라벨에서는 sunscreen이 표준입니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"\"I need to buy sunscreen.\""}</strong></Quote>
        <BulletList
          items={[
            <>{"I need to buy sunscreen. (저는 선크림을 사야 해요.)"}</>,
            <>{"Don't forget to put on sunscreen. (선크림 바르는 것 잊지 마세요.)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"I wear sunscreen every day, even when it's cloudy. (저는 흐린 날에도 매일 선크림을 발라요.)"}</>,
            <>{"This sunscreen doesn't leave a white cast. (이 선크림은 백탁이 없어요.)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
