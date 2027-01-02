import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "휴학 영어로 — \"Resting From School\"이 아니라 \"Taking a Semester Off\"입니다",
  description: "휴학은 일상에서 I'm taking a semester off, 공식 서류에서는 a leave of absence라고 합니다. 자퇴인 drop out과는 다릅니다.",
  alternates: { canonical: '/learn/taking-a-semester-off-not-resting-from-school' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"\"Resting From School\"이 아니라 \"Taking a Semester Off\"입니다"}
      practice={"I'm taking a semester off."}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"\"I am resting from school this semester.\" / \"I stopped school for a while.\" — 이번 학기 휴학 중이라는 뜻으로 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"휴학을 쉬는 것으로 직역하면 resting from school이 되지만, 영어에서는 학교를 쉰다는 말을 그렇게 하지 않습니다. 일상 대화에서는 한 학기를 쉰다는 뜻으로 \"I'm taking a semester off.\"라고 합니다. off는 일이나 학교에서 떨어져 쉬는 기간을 말할 때 쓰는 말이라, 직장 휴가도 \"I'm taking a week off.\"(일주일 휴가예요.)라고 합니다. 학교에 내는 서류나 공식적인 자리에서는 leave of absence(휴학·휴직 허가)라고 해서, \"I applied for a leave of absence.\"(휴학을 신청했어요.)라고 합니다. 주의할 단어는 drop out입니다. drop out은 학교를 그만두는 자퇴에 가까워서, 돌아올 예정인 휴학과는 뜻이 다릅니다. 반대로 복학은 \"I'm going back to school next semester.\"(다음 학기에 복학해요.)라고 하면 자연스럽습니다. 입학 전 1년을 쉬는 경우는 gap year라고 따로 부릅니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"\"I'm taking a semester off.\""}</strong></Quote>
        <BulletList
          items={[
            <>{"I'm taking a semester off to work and save money. (일해서 돈을 모으려고 한 학기 휴학 중이에요.)"}</>,
            <>{"She applied for a leave of absence for health reasons. (그녀는 건강상의 이유로 휴학을 신청했어요.)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"I'm going back to school next semester. (다음 학기에 복학해요.)"}</>,
            <>{"He dropped out of college and started his own business. (그는 대학을 자퇴하고 자기 사업을 시작했어요.)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
