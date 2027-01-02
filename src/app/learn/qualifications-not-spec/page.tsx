import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "스펙 영어로 — 취업 스펙은 \"Spec\"이 아니라 \"Qualifications\"입니다",
  description: "취업 스펙은 영어로 qualifications나 credentials라고 합니다. spec은 제품 사양이라는 뜻이라 사람에게 쓰면 어색합니다.",
  alternates: { canonical: '/learn/qualifications-not-spec' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"취업 스펙은 \"Spec\"이 아니라 \"Qualifications\"입니다"}
      practice={"What qualifications do I need for this job?"}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"\"I need to improve my spec to get a job.\" — 취업하려고 스펙을 쌓아야 한다는 뜻으로 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"한국에서 \"스펙\"은 학력, 어학 점수, 자격증, 인턴 경험까지 한데 묶은 말이지만, 영어 spec(specification의 줄임말)은 주로 제품이나 기계의 사양을 뜻합니다. \"the specs of this phone\"이라고 하면 휴대폰 사양이라는 뜻이 됩니다. 사람에게 spec을 쓰면 마치 제품 설명서처럼 들립니다. 자격 조건은 qualifications, 자격·경력을 묶은 이력은 credentials, 이력서 자체는 resume라고 나눠 말하는 것이 자연스럽습니다. \"스펙을 쌓다\"는 build up my qualifications나 strengthen my resume라고 하면 됩니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"\"I need to build up my qualifications to get a job.\""}</strong></Quote>
        <BulletList
          items={[
            <>{"I need to build up my qualifications to get a job. (취업하려면 스펙을 쌓아야 해요.)"}</>,
            <>{"She has strong credentials for this position. (그녀는 이 직무에 맞는 좋은 스펙을 갖췄어요.)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"What qualifications do I need for this job? (이 일을 하려면 어떤 스펙이 필요한가요?)"}</>,
            <>{"I'm working on strengthening my resume. (저는 이력서 스펙을 강화하고 있어요.)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
