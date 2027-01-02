import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "회식 영어로 — \"Company Eating\"이 아니라 \"Team Dinner\"입니다",
  description: "회식에 딱 맞는 영어 한 단어는 없습니다. 팀끼리면 team dinner, 회사 전체면 company dinner, 점심이면 team lunch라고 합니다.",
  alternates: { canonical: '/learn/team-dinner-not-company-eating' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"\"Company Eating\"이 아니라 \"Team Dinner\"입니다"}
      practice={"We're having a team dinner tonight."}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"\"I have company tonight.\" / \"We have a company eating tonight.\" — 오늘 회식이 있다는 뜻으로 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"영어권에는 회식과 똑같은 문화가 없어서 딱 맞는 한 단어가 없습니다. 그래서 누구와 먹는 저녁인지를 그대로 말하는 쪽이 가장 잘 전해집니다. 팀이나 부서끼리 모이면 team dinner, 회사 전체가 모이는 큰 자리면 company dinner, 일 얘기가 섞이는 저녁이면 work dinner라고 합니다. 조심할 것은 have company로, 이는 회사가 아니라 집에 손님이 와 있다는 뜻입니다. dinner party도 보통 누군가의 집에 손님을 불러 대접하는 저녁이라 회식과는 그림이 다릅니다. 점심 회식은 team lunch, 연말 회식은 year-end party(미국 회사는 holiday party라고도 함)라고 하면 됩니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"\"We're having a team dinner tonight.\""}</strong></Quote>
        <BulletList
          items={[
            <>{"We're having a team dinner tonight. (오늘 저녁에 팀 회식이 있어요.)"}</>,
            <>{"I can't make it tonight. We have a company dinner. (오늘은 못 가요. 회사 회식이 있어요.)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"Are you coming to the team dinner? (회식에 오세요?)"}</>,
            <>{"Our year-end party is next Friday. (연말 회식은 다음 주 금요일이에요.)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
