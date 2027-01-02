import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "수영복 영어로 — \"Swimming Suit\"보다 \"Swimsuit\"입니다",
  description: "수영복은 영어로 swimsuit입니다. 원피스는 one-piece swimsuit, 남성 반바지형은 swim trunks, 전체 범주는 swimwear입니다.",
  alternates: { canonical: '/learn/swimsuit-not-swimming-suit' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"\"Swimming Suit\"보다 \"Swimsuit\"입니다"}
      practice={"Don't forget your swimsuit and towel."}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"\"Don't forget your swimming suit.\" — 수영복 잊지 말라는 뜻으로 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"수영할 때 입는 옷이니 swimming suit라고 하기 쉽고 뜻도 전해지지만, 지금 표준 이름은 한 단어로 붙인 swimsuit입니다. 미국에서는 bathing suit도 같은 뜻으로 흔히 쓰이는데, 조금 옛 느낌이 있고 swimsuit가 쇼핑몰과 일상 대화 모두에서 가장 무난합니다. 종류를 나눌 때는 형태를 앞에 붙입니다. 상하가 붙은 원피스는 one-piece swimsuit, 분리형은 bikini, 남성 반바지형은 swim trunks라고 합니다. 래시가드나 커버업까지 포함한 수영 관련 옷 전체 범주는 swimwear라고 해서, 가게 간판이나 상품 분류에서는 swimwear를 자주 봅니다. 영국에서는 swimming costume이라는 말도 쓰이지만, 여행지에서 말할 때는 swimsuit 하나면 어디서나 통합니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"\"Don't forget your swimsuit.\""}</strong></Quote>
        <BulletList
          items={[
            <>{"Don't forget your swimsuit and towel. (수영복과 수건 잊지 마세요.)"}</>,
            <>{"She bought a new one-piece swimsuit. (그녀는 새 원피스 수영복을 샀어요.)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"He packed his swim trunks for the beach. (그는 해변용으로 수영 반바지를 챙겼어요.)"}</>,
            <>{"The store sells swimwear on the second floor. (그 가게는 2층에서 수영복류를 팔아요.)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
