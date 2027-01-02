import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "A/S 영어로 — \"After Service\"가 아니라 \"Warranty\"와 \"After-Sales Service\"입니다",
  description: "한국에서 말하는 A/S는 영어권에서 쓰지 않는 줄임말입니다. 보증 기간은 warranty period, 무상 수리는 under warranty라고 합니다.",
  alternates: { canonical: '/learn/warranty-not-as-after-service' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"\"After Service\"가 아니라 \"Warranty\"와 \"After-Sales Service\"입니다"}
      practice={"Is this still under warranty?"}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"\"Is this covered by A/S?\" / \"How long is the after service?\" — 무상 수리가 되는지, 보증 기간이 얼마인지 묻는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"한국어 \"A/S\"와 \"애프터서비스\"는 일본어식 표현을 거쳐 들어온 말이라 영어권에서는 통하지 않습니다. 정식 영어 표현은 sales가 들어간 after-sales service로, 물건을 산 뒤에 받는 수리·상담 같은 지원을 뜻합니다. 다만 일상 회화에서는 after-sales service보다 warranty(보증)라는 말을 훨씬 자주 씁니다. \"보증 기간이 얼마예요?\"는 How long is the warranty?, \"아직 보증 기간 안이에요\"는 It's still under warranty라고 합니다. 수리를 맡기는 곳은 service center나 repair shop이라고 하면 됩니다. 한국 5화 주제였던 식당의 \"서비스\"(공짜로 주는 것)와는 다른 맥락이니, 보증 수리 이야기에서는 warranty를 쓰면 됩니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"\"Is this still under warranty?\""}</strong></Quote>
        <BulletList
          items={[
            <>{"Is this still under warranty? (이거 아직 무상 수리 기간이에요?)"}</>,
            <>{"The phone comes with a one-year warranty. (이 휴대폰은 1년 보증이 딸려 있어요.)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"The repair was free because it was under warranty. (보증 기간 안이라 수리가 무료였어요.)"}</>,
            <>{"I took my laptop to a repair shop. (노트북을 수리점에 맡겼어요.)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
