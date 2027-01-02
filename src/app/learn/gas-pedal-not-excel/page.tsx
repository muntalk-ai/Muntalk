import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "엑셀 영어로 — 자동차 \"엑셀\"은 \"Excel\"이 아니라 \"Gas Pedal\"입니다",
  description: "자동차 엑셀 페달은 영어로 gas pedal(미국) 또는 accelerator입니다. excel은 표 계산 프로그램이나 '뛰어나다'는 뜻이라 운전 상황에서는 통하지 않습니다.",
  alternates: { canonical: '/learn/gas-pedal-not-excel' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"자동차 \"엑셀\"은 \"Excel\"이 아니라 \"Gas Pedal\"입니다"}
      practice={"Step on the gas."}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"\"Step on the excel.\" — 엑셀을 밟으라는 뜻으로 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"한국어 \"엑셀\"은 accelerator를 줄인 말에서 왔지만, 영어에서 excel은 자동차 페달이 아닙니다. excel은 \"뛰어나다, 능가하다\"라는 동사이거나 표 계산 프로그램 이름으로 먼저 들립니다. 속도를 올리는 페달은 미국에서 gas pedal, 영국에서는 주로 accelerator라고 합니다. accelerator는 미국에서도 통하는 말이라 어느 쪽을 써도 됩니다. \"엑셀을 밟다\"는 step on the gas라고 짧게 말하는 경우가 많고, 반대로 발을 떼는 것은 take your foot off the gas라고 합니다. 전기차 시대에도 gas pedal이라는 말은 그대로 쓰이니, 차종과 상관없이 외워 두면 됩니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"\"Step on the gas.\""}</strong></Quote>
        <BulletList
          items={[
            <>{"Step on the gas. (엑셀 밟아요.)"}</>,
            <>{"She pressed the gas pedal and the car sped up. (그녀가 엑셀을 밟자 차 속도가 붙었어요.)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"Don't step on the gas so hard. (엑셀을 그렇게 세게 밟지 마세요.)"}</>,
            <>{"He took his foot off the accelerator. (그는 엑셀에서 발을 뗐어요.)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
