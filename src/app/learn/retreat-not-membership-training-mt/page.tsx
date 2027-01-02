import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "MT 영어로 — \"Membership Training\"이 아니라 \"Retreat\"입니다",
  description: "한국에서 말하는 MT는 영어권에서 통하지 않는 콩글리시입니다. 회사 MT는 company retreat, 학과 MT는 department retreat라고 합니다.",
  alternates: { canonical: '/learn/retreat-not-membership-training-mt' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"\"Membership Training\"이 아니라 \"Retreat\"입니다"}
      practice={"Our department is going on a retreat this weekend."}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"\"Our department is going on an MT this weekend.\" / \"We have membership training.\" — 학과 MT를 간다는 뜻으로 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"MT는 membership training의 줄임말이지만, 이 표현은 한국에서만 쓰는 콩글리시라 영어권에서는 무슨 행사인지 알아듣지 못합니다. MT만 말하면 산이나 단위 같은 다른 뜻으로 먼저 들릴 수도 있습니다. 구성원들이 밖에 나가 함께 지내며 친해지는 행사는 retreat이라고 하고, 앞에 누구의 행사인지 붙여 company retreat(회사 MT), department retreat(학과 MT)처럼 말합니다. 숙박 없이 하루 다녀오는 야유회 성격이면 outing이 더 맞고, field trip은 주로 학교에서 배우러 가는 견학을 뜻합니다. 신입생 환영 성격이 강하면 orientation retreat라고 설명을 덧붙이면 됩니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"\"Our department is going on a retreat this weekend.\""}</strong></Quote>
        <BulletList
          items={[
            <>{"Our department is going on a retreat this weekend. (우리 학과는 이번 주말에 MT를 가요.)"}</>,
            <>{"The company retreat is in the mountains this year. (올해 회사 MT는 산에서 해요.)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"We got to know each other better on the retreat. (MT에서 서로 더 친해졌어요.)"}</>,
            <>{"It was just a day outing, not an overnight retreat. (숙박 MT가 아니라 당일 야유회였어요.)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
