import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "원플러스원 영어로 — \"One Plus One\"이 아니라 \"Buy One, Get One Free\"입니다",
  description: "1+1 행사는 영어로 buy one, get one free, 줄여서 BOGO입니다. one plus one이라고 하면 '1 더하기 1'이라는 수학으로만 들립니다.",
  alternates: { canonical: '/learn/buy-one-get-one-free-not-one-plus-one' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"\"One Plus One\"이 아니라 \"Buy One, Get One Free\"입니다"}
      practice={"Is this buy one, get one free?"}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"\"Is this one plus one?\" — 이거 원플러스원이냐고 묻는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"한국 편의점과 마트에서 흔한 \"원플러스원\"은 영어권에서 행사 이름으로 쓰이지 않습니다. one plus one이라고 하면 점원은 할인 행사가 아니라 \"1 더하기 1\"이라는 계산으로 듣습니다. 하나를 사면 하나를 공짜로 주는 행사는 buy one, get one free라고 하고, 간판이나 광고에서는 BOGO라고 줄여 쓰는 경우가 많습니다. BOGO는 buy one, get one의 앞 글자를 딴 말이라, 공짜인지 반값인지는 뒤 문구를 봐야 합니다. \"2+1\"은 같은 방식으로 buy two, get one free, \"하나 사면 하나 반값\"은 buy one, get one half off라고 응용하면 됩니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"\"Is this buy one, get one free?\""}</strong></Quote>
        <BulletList
          items={[
            <>{"Is this buy one, get one free? (이거 원플러스원이에요?)"}</>,
            <>{"These drinks are buy one, get one free today. (오늘 이 음료는 원플러스원이에요.)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"They have a BOGO sale on snacks. (과자 원플러스원 행사 중이에요.)"}</>,
            <>{"The shirts are buy two, get one free. (셔츠는 투플러스원이에요.)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
