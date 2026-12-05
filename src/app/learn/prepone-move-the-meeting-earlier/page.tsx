import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "prepone meaning — 국제 이메일에서는 \"move the meeting earlier\"라고 쓰세요",
  description:
    "\"prepone\"은 인도 영어에서는 정상적인 표현이지만, 인도 밖 독자에게는 통하지 않습니다. 국제 이메일에서는 \"Can we move the meeting earlier?\"라고 씁니다. postpone과의 차이까지 정리합니다.",
  alternates: { canonical: '/learn/prepone-move-the-meeting-earlier' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"“Can we prepone the meeting?” — 국제 이메일에서는 “Can we move the meeting earlier?”"}
      practice={"Can we move the meeting earlier?"}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"“Can we prepone the meeting?” — 국제 이메일에서 “회의를 앞당길 수 있을까요?”라는 뜻으로 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"prepone은 postpone(미루다)의 반대로 만든 단어입니다. 인도 영어에서는 완전히 자리 잡은 정상적인 표현이고, 틀린 영어가 아닙니다. 문제는 독자가 인도 밖 사람일 때입니다. 영어권 대부분은 prepone을 몰라서 뜻이 통하지 않습니다. 국제 이메일·면접·시험에서는 “Can we move the meeting earlier?”(회의를 앞당길 수 있을까요?)라고 씁니다."}</Body>
        <BulletList
          items={[
            <><strong>{"Can we move the meeting earlier?"}</strong>{" (회의를 앞당길 수 있을까요? — 국제 독자에게 통합니다)"}</>,
            <><strong>{"Can we bring the meeting forward?"}</strong>{" (bring forward도 같은 뜻)"}</>,
            <><strong>{"Can we prepone the meeting?"}</strong>{" (인도 안에서는 정상 — 국제 독자에게는 통하지 않을 수 있음)"}</>,
            <><strong>{"Can we postpone the meeting?"}</strong>{" (회의를 미룰 수 있을까요? — postpone은 전 세계 공통)"}</>,
          ]}
        />
        <Body>{"같은 계열의 인도식 표현이 몇 개 더 있습니다. “Please do the needful.”은 “Please approve the invoice by Friday.”처럼 구체적으로, “I am out of station.”은 “I am out of town.”으로 바꿔 쓰는 게 국제 독자에게 안전합니다. revert(답장하다)도 국제 이메일에서는 reply·get back to를 씁니다."}</Body>
        <Body>{"prepone은 “틀린 표현”이 아니라 “독자에 따라 바꿔 써야 하는 표현”입니다. 인도 동료에게는 prepone을 써도 되고, 국제 클라이언트에게는 move earlier를 씁니다. postpone은 반대 방향(더 늦게)이라 헷갈리지 않게 주의합니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"“Can we move the meeting earlier?”"}</strong></Quote>
        <BulletList
          items={[
            <>{"Can we move the meeting earlier? (회의를 앞당길 수 있을까요?)"}</>,
            <>{"Can we bring the meeting forward to Tuesday? (회의를 화요일로 앞당길 수 있을까요?)"}</>,
            <>{"Let's postpone the meeting to next week. (회의를 다음 주로 미룹시다.)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"Can we move the meeting to Tuesday? (회의를 화요일로 앞당길 수 있을까요?)"}</>,
            <>{"We brought the class forward from Friday to Thursday. (금요일 수업을 목요일로 앞당겼어요.)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
