import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "목티 영어로 — \"Neck Tee\"가 아니라 \"Turtleneck\"입니다",
  description: "목티는 영어로 neck tee가 아니라 turtleneck입니다. 반목티는 mock turtleneck이라고 합니다.",
  alternates: { canonical: '/learn/turtleneck-not-neck-tee' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"\"Neck Tee\"가 아니라 \"Turtleneck\"입니다"}
      practice={"I'm looking for a black turtleneck sweater."}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"\"I'm looking for a black neck tee.\" — 매장에서 \"검은 목티 찾고 있어요\"라는 뜻으로 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"\"목티\"를 그대로 옮긴 neck tee라는 말은 영어에 없습니다. 목을 감싸는 높은 칼라가 달린 옷은 거북이 목에 빗대 turtleneck이라고 합니다. 목이 길어 접어 입는 형태가 기본 turtleneck이고, 한국에서 흔한 반목티(목 절반 높이, 접지 않음)는 mock turtleneck이라고 구분합니다. 영국에서는 turtleneck 대신 polo neck이라고도 합니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"\"I'm looking for a black turtleneck.\""}</strong></Quote>
        <BulletList
          items={[
            <>{"I'm looking for a black turtleneck. (검은 목티 찾고 있어요.)"}</>,
            <>{"She wore a mock turtleneck under her jacket. (그녀는 재킷 안에 반목티를 입었어요.)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"He always wears a black turtleneck in winter. (그는 겨울이면 늘 검은 목티를 입어요.)"}</>,
            <>{"This mock turtleneck is warm but not too tight. (이 반목티는 따뜻한데 목이 답답하지 않아요.)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
