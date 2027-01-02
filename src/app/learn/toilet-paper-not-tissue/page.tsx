import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "휴지 영어로 — 화장실 휴지는 \"Tissue\"가 아니라 \"Toilet Paper\"입니다",
  description: "두루마리 화장실 휴지는 영어로 toilet paper입니다. tissue는 코 푸는 각티슈를 뜻합니다. napkin·paper towel과의 차이도 정리했습니다.",
  alternates: { canonical: '/learn/toilet-paper-not-tissue' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"화장실 휴지는 \"Tissue\"가 아니라 \"Toilet Paper\"입니다"}
      practice={"We're out of toilet paper in the bathroom."}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"\"We're out of tissue in the bathroom.\" — 화장실 휴지가 떨어졌다는 뜻으로 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"한국어 \"휴지\"는 여러 종이를 두루 가리키지만, 영어에서는 용도마다 단어가 다릅니다. 화장실에서 쓰는 두루마리 휴지는 toilet paper이고, 영국에서는 toilet roll이나 loo roll이라고도 합니다. tissue는 상자에 든 각티슈, 즉 코를 풀거나 얼굴을 닦는 얇은 종이를 뜻합니다. 그래서 호텔에 tissue를 달라고 하면 각티슈를 가져다주고, 화장지 롤이 필요하면 toilet paper라고 해야 합니다. 식탁에서 입·손을 닦는 것은 napkin, 주방에서 물기를 닦는 두꺼운 종이는 paper towel이라고 따로 부릅니다. 한 롤은 a roll of toilet paper라고 셉니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"\"We're out of toilet paper in the bathroom.\""}</strong></Quote>
        <BulletList
          items={[
            <>{"We're out of toilet paper in the bathroom. (화장실 휴지가 떨어졌어요.)"}</>,
            <>{"Could we get some more toilet paper, please? (화장지를 좀 더 주실 수 있나요?)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"Could you pass me a tissue? (티슈 한 장 건네줄래요? — 코 푸는 각티슈)"}</>,
            <>{"We need more paper towels for the kitchen. (주방용 키친타월이 더 필요해요.)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
