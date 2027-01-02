import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "매니큐어 영어로 — 병에 든 제품은 \"Manicure\"가 아니라 \"Nail Polish\"입니다",
  description: "손톱에 바르는 매니큐어 제품은 영어로 nail polish입니다. manicure는 손·손톱을 손질하는 시술을 뜻합니다.",
  alternates: { canonical: '/learn/nail-polish-not-manicure' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"병에 든 제품은 \"Manicure\"가 아니라 \"Nail Polish\"입니다"}
      practice={"I bought red nail polish."}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"\"I bought a red manicure.\" — 빨간 매니큐어(병 제품)를 샀다는 뜻으로 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"한국에서 \"매니큐어\"는 손톱에 바르는 에나멜 제품을 가리키는 말로 굳어졌습니다. 하지만 영어 manicure는 손과 손톱을 다듬고 관리하는 시술·손질 자체를 뜻합니다. 그래서 \"a red manicure\"라고 하면 빨간색 시술을 샀다는 어색한 말이 됩니다. 병에 든 색상 제품은 nail polish라고 합니다(nail lacquer라고도 합니다). 반대로 네일샵에서 손질을 받는 것은 \"get a manicure\"가 맞는 표현이고, 발 손질은 pedicure입니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"\"I bought red nail polish.\""}</strong></Quote>
        <BulletList
          items={[
            <>{"I bought red nail polish. (저는 빨간 매니큐어를 샀어요.)"}</>,
            <>{"She is applying nail polish. (그녀는 매니큐어를 바르고 있어요.)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"I need nail polish remover. (저는 매니큐어 리무버가 필요해요.)"}</>,
            <>{"I got a manicure yesterday. (저는 어제 네일샵에서 손톱 손질을 받았어요. — 시술)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
