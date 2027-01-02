import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "호치키스 영어로 — \"Hotchkiss\"가 아니라 \"Stapler\"입니다",
  description: "호치키스는 영어로 stapler, 호치키스 알은 staple, 찍는 동작도 staple이라고 합니다.",
  alternates: { canonical: '/learn/stapler-not-hotchkiss' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"\"Hotchkiss\"가 아니라 \"Stapler\"입니다"}
      practice={"Can I borrow your stapler?"}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"\"Can I borrow your hotchkiss?\" — \"호치키스 좀 빌려도 될까요?\"라는 뜻으로 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"\"호치키스\"는 영어 일반 명칭이 아니라 회사 이름에서 온 말입니다. 1900년대 초 일본에 수입된 미국 E.H. Hotchkiss사의 스테이플러 몸체에 새겨진 이름이 일본에서 물건 이름으로 굳었고, 한국에도 그 영향으로 퍼졌습니다. 영어권에서 이 도구는 stapler라고 합니다. 호치키스 알(심)은 staple, \"호치키스로 찍다\"는 동사도 staple을 씁니다. 심을 빼는 도구는 staple remover, 공사 현장에서 쓰는 큰 것은 staple gun이라고 구분합니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"\"Can I borrow your stapler?\""}</strong></Quote>
        <BulletList
          items={[
            <>{"Can I borrow your stapler? (호치키스 좀 빌려도 될까요?)"}</>,
            <>{"Please staple these pages together. (이 페이지들을 호치키스로 찍어 주세요.)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"The stapler is out of staples. (호치키스에 알이 떨어졌어요.)"}</>,
            <>{"I need to buy more staples for the stapler. (호치키스 알을 더 사야 해요.)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
