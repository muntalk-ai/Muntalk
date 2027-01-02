import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "드라이기 영어로 — 머리카락 말리는 \"드라이기\"는 \"Hair Dryer\"입니다",
  description: "머리카락 드라이기는 영어로 hair dryer 또는 blow dryer입니다. dryer만 말하면 세탁 건조기로 들립니다. 호텔에서 드라이기를 빌릴 때 쓰는 문장까지 정리했습니다.",
  alternates: { canonical: '/learn/hair-dryer-not-dryer' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"머리카락 말리는 \"드라이기\"는 \"Hair Dryer\"입니다"}
      practice={"Do you have a hair dryer I can borrow?"}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"\"Do you have a dryer?\" — 호텔 프런트에서 드라이기를 빌리려는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"한국어 \"드라이기\"는 dryer를 줄인 말이지만, 영어에서 dryer만 말하면 보통 세탁물을 말리는 건조기(clothes dryer)를 뜻합니다. 머리카락을 말리는 기기는 hair를 붙여 hair dryer라고 해야 하고, 미국에서는 blow dryer라고도 흔히 말합니다. 영국에서는 세탁 건조기를 tumble dryer라고 부르는 경우가 많습니다. 손을 말리는 화장실 기기는 hand dryer입니다. 동사로 \"머리를 드라이하다\"는 blow-dry my hair 또는 dry my hair라고 합니다. 호텔 방에 드라이기가 없을 때는 hair dryer를 붙여 말해야 프런트 직원이 바로 알아듣습니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"\"Do you have a hair dryer I can borrow?\""}</strong></Quote>
        <BulletList
          items={[
            <>{"Do you have a hair dryer I can borrow? (빌릴 수 있는 드라이기가 있나요?)"}</>,
            <>{"I forgot my hair dryer at home. (드라이기를 집에 두고 왔어요.)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"She blow-dries her hair every morning. (그녀는 매일 아침 머리를 드라이해요.)"}</>,
            <>{"The towels are still in the dryer. (수건이 아직 건조기 안에 있어요.)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
