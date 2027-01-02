import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "오토바이 영어로 — \"Auto Bike\"가 아니라 \"Motorcycle\"입니다",
  description: "오토바이는 영어로 motorcycle입니다. auto bike라고 하면 전동 자전거로 들릴 수 있습니다. motorbike·bike·스쿠터와의 차이도 정리했습니다.",
  alternates: { canonical: '/learn/motorcycle-not-auto-bike' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"\"Auto Bike\"가 아니라 \"Motorcycle\"입니다"}
      practice={"I ride a motorcycle to work."}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"\"I ride an auto bike to work.\" — 오토바이로 출근한다는 뜻으로 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"\"오토바이\"는 일본어 オートバイ에서 온 말로, 영어 auto bike를 줄인 형태가 아닙니다. 영어권에서는 엔진 달린 두 바퀴 차량을 motorcycle이라고 하고, 영국에서는 motorbike라고도 합니다. 맥락이 분명하면 bike라고만 줄여 말하기도 하지만, bike는 자전거라는 뜻도 있어 처음 말할 때는 motorcycle이 안전합니다. auto bike(autobike)라는 단어가 아예 없는 것은 아니지만 보통 전동 자전거나 자동변속 자전거를 가리켜서, 오토바이를 뜻한다고 하면 상대가 다른 탈것을 떠올립니다. 발판이 있는 작은 오토바이는 scooter, 페달이 달린 더 작은 것은 moped라고 따로 부릅니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"\"I ride a motorcycle to work.\""}</strong></Quote>
        <BulletList
          items={[
            <>{"I ride a motorcycle to work. (저는 오토바이로 출근해요.)"}</>,
            <>{"He bought a new motorcycle last year. (그는 작년에 새 오토바이를 샀어요.)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"You need a license to ride a motorcycle. (오토바이를 타려면 면허가 필요해요.)"}</>,
            <>{"She rides a scooter around the city. (그녀는 시내에서 스쿠터를 타고 다녀요. — 작은 스쿠터)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
