import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "반바지 영어로 — \"Short Pants\"보다 \"Shorts\"입니다",
  description: "반바지는 영어로 shorts입니다. short pants는 옛 미국식 표현이라 지금 일상에서는 거의 쓰지 않습니다.",
  alternates: { canonical: '/learn/shorts-not-short-pants' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"\"Short Pants\"보다 \"Shorts\"입니다"}
      practice={"I am wearing shorts today because it's hot."}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"\"I am wearing short pants today.\" — 오늘 반바지를 입었다는 뜻으로 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"짧은 바지이니 short pants라고 하기 쉽지만, 지금 영어에서 반바지의 표준 이름은 shorts입니다. short pants가 완전히 틀린 말은 아닙니다. 옛 미국 영어에서 반바지를 가리키던 표현이라 사전에도 남아 있지만, 지금 일상 대화에서는 거의 쓰지 않아 어색하고 오래된 느낌을 줍니다. shorts는 한 벌이어도 복수 형태라서 \"These shorts are comfortable.\"처럼 are를 쓰고, 한 벌을 셀 때는 a pair of shorts라고 합니다. 종류를 나눌 때는 denim shorts(청반바지), athletic shorts(운동 반바지)처럼 앞에 말을 붙입니다. 영국에서는 짧은 정장 바지를 short trousers라고 하기도 하지만, 일상 반바지는 영국에서도 shorts면 충분합니다. 참고로 pants는 미국에서는 긴 바지, 영국에서는 속옷을 가리킬 수 있어 반바지에는 쓰지 않는 편이 안전합니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"\"I am wearing shorts today.\""}</strong></Quote>
        <BulletList
          items={[
            <>{"I am wearing shorts today because it's hot. (오늘 더워서 반바지를 입었어요.)"}</>,
            <>{"He bought a pair of denim shorts. (그는 청반바지 한 벌을 샀어요.)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"These shorts are very comfortable. (이 반바지는 아주 편해요.)"}</>,
            <>{"She packed two pairs of shorts for the trip. (그녀는 여행용으로 반바지 두 벌을 챙겼어요.)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
