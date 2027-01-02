import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "소개팅 영어로 — \"Meeting\"이 아니라 \"Blind Date\"입니다",
  description: "소개팅은 영어로 blind date입니다. meeting이라고 하면 업무 회의로 들립니다.",
  alternates: { canonical: '/learn/blind-date-not-meeting' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"\"Meeting\"이 아니라 \"Blind Date\"입니다"}
      practice={"My friend set me up on a blind date."}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"\"I have a meeting tonight.\" — \"오늘 저녁에 소개팅 있어요\"라는 뜻으로 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"\"소개팅\"은 한국어 \"소개\"에 한국식 영어 \"미팅\"을 붙인 말이라, meeting이라고 하면 원어민은 업무 회의나 공식 모임을 떠올립니다. 서로 모르는 두 사람이 지인의 소개로 연애를 목적으로 만나는 자리는 blind date입니다. blind는 상대가 누군지 모른 채 만난다는 뜻입니다. 소개팅을 주선해 주는 것은 set someone up이라고 하고, 대학생 단체 미팅은 meeting이 아니라 group date 또는 group blind date라고 합니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"\"I have a blind date tonight.\""}</strong></Quote>
        <BulletList
          items={[
            <>{"I have a blind date tonight. (오늘 저녁에 소개팅 있어요.)"}</>,
            <>{"My friend set me up on a blind date. (친구가 소개팅을 잡아 줬어요.)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"How did your blind date go? (소개팅 어땠어요?)"}</>,
            <>{"We met on a blind date two years ago. (우리는 2년 전 소개팅에서 만났어요.)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
