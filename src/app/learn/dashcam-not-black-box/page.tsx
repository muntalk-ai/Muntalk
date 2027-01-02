import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "블랙박스 영어로 — 자동차 블랙박스는 \"Black Box\"가 아니라 \"Dashcam\"입니다",
  description: "자동차 블랙박스는 영어로 dashcam입니다. black box는 비행기 기록 장치를 떠올리게 합니다.",
  alternates: { canonical: '/learn/dashcam-not-black-box' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"자동차 블랙박스는 \"Black Box\"가 아니라 \"Dashcam\"입니다"}
      practice={"The accident was recorded on my dashcam."}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"\"The accident was recorded on my black box.\" — \"사고가 제 블랙박스에 찍혔어요\"라는 뜻으로 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"영어 black box는 주로 비행기 사고 기록 장치(flight recorder)를 가리켜서, 자동차에 쓰면 상대가 헷갈립니다. 차 앞유리·대시보드에 달아 도로를 녹화하는 카메라는 dashboard + camera를 줄인 dashcam(또는 dash cam)입니다. 녹화된 영상은 dashcam footage라고 합니다. 보험·경찰에 제출할 때도 dashcam footage라고 해야 바로 알아듣습니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"\"The accident was recorded on my dashcam.\""}</strong></Quote>
        <BulletList
          items={[
            <>{"The accident was recorded on my dashcam. (사고가 제 블랙박스에 찍혔어요.)"}</>,
            <>{"I sent the dashcam footage to the insurance company. (블랙박스 영상을 보험사에 보냈어요.)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"Does your car have a dashcam? (차에 블랙박스 있어요?)"}</>,
            <>{"The dashcam shows the other car running a red light. (블랙박스에 상대 차가 신호를 위반하는 게 찍혔어요.)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
