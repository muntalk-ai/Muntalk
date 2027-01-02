import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "드라이버 영어로 — 공구는 \"Driver\"가 아니라 \"Screwdriver\"입니다",
  description: "나사를 돌리는 드라이버는 영어로 screwdriver입니다. driver만 말하면 운전하는 사람으로 들립니다.",
  alternates: { canonical: '/learn/screwdriver-not-driver' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"공구는 \"Driver\"가 아니라 \"Screwdriver\"입니다"}
      practice={"Can I borrow a Phillips screwdriver?"}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"\"Can I borrow a driver?\" — 공구 드라이버를 빌려 달라는 뜻으로 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"영어 driver는 차를 운전하는 사람이나 골프 드라이버를 가리키는 말이라, 공구를 달라고 하면 상대가 헷갈립니다. 나사(screw)를 돌리는 공구는 screwdriver라고 한 단어로 붙여 씁니다. 십자 드라이버는 Phillips screwdriver, 일자 드라이버는 flathead screwdriver라고 구분합니다. 참고로 보드카와 오렌지 주스를 섞은 칵테일 이름도 screwdriver라서, 술집에서 주문하면 공구가 아니라 술이 나옵니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"\"Can I borrow a screwdriver?\""}</strong></Quote>
        <BulletList
          items={[
            <>{"Can I borrow a screwdriver? (드라이버 좀 빌려도 될까요?)"}</>,
            <>{"I need a Phillips screwdriver for this screw. (이 나사에는 십자 드라이버가 필요해요.)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"Use a flathead screwdriver to open the cover. (커버를 열 때 일자 드라이버를 쓰세요.)"}</>,
            <>{"The screwdriver is in the toolbox. (드라이버는 공구함에 있어요.)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
