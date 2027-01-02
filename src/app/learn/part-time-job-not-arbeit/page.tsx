import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "아르바이트 영어로 — \"Arbeit\"가 아니라 \"Part-Time Job\"입니다",
  description: "아르바이트는 영어로 part-time job입니다. arbeit라고 하면 영어권에서는 통하지 않습니다. work part-time과 side job의 차이도 정리했습니다.",
  alternates: { canonical: '/learn/part-time-job-not-arbeit' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"\"Arbeit\"가 아니라 \"Part-Time Job\"입니다"}
      practice={"I have a part-time job at a café."}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"\"I have an arbeit at a café.\" — 카페에서 아르바이트를 한다는 뜻으로 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"\"아르바이트\"는 독일어 Arbeit(일·노동)에서 일본을 거쳐 들어온 말이라, 영어 단어로는 통하지 않습니다. 영어에서는 정규직(full-time)이 아닌 짧은 시간 일하는 일을 part-time job이라고 합니다. 한국에서는 \"아르바이트\"와 \"파트\"를 구분해서 말하지만 영어에서는 둘 다 part-time job으로 묶어 말합니다. 일하는 형태를 말할 때는 \"I work part-time at a café.\"처럼 work part-time이라고 하는 것도 자연스럽고, 본업이 따로 있는 사람의 부업은 side job이라고 따로 부릅니다. 아르바이트생(사람)은 part-timer라고 합니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"\"I have a part-time job at a café.\""}</strong></Quote>
        <BulletList
          items={[
            <>{"I have a part-time job at a café. (저는 카페에서 아르바이트를 해요.)"}</>,
            <>{"I'm looking for a part-time job. (저는 아르바이트 자리를 찾고 있어요.)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"I work part-time at a bookstore on weekends. (저는 주말에 서점에서 아르바이트를 해요.)"}</>,
            <>{"She quit her part-time job last month. (그녀는 지난달에 아르바이트를 그만뒀어요.)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
