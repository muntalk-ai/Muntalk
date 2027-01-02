import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "눈치 영어로 — \"Eye Sense\"가 아니라 \"Reading the Room\"입니다",
  description: "눈치에 딱 맞는 영어 한 단어는 없습니다. 분위기를 읽는다는 뜻의 reading the room이 가장 가깝고, nunchi를 그대로 쓰기도 합니다.",
  alternates: { canonical: '/learn/nunchi-reading-the-room-not-eye-sense' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"\"Eye Sense\"가 아니라 \"Reading the Room\"입니다"}
      practice={"She's good at reading the room."}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"\"He has no eye sense.\" / \"She has fast eye sense.\" — 눈치가 없다, 눈치가 빠르다는 뜻으로 직역해 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"눈치를 글자 그대로 옮기면 eye sense가 되지만, 영어권에서는 무슨 말인지 알 수 없습니다. 눈치는 말로 하지 않은 분위기와 상대의 기분을 읽어 행동을 맞추는 능력이라, 영어로 옮길 때는 상황에 따라 나눠 말하는 편이 정확합니다. 가장 가까운 표현은 reading the room(방 안 분위기를 읽다)입니다. \"She's good at reading the room.\"이라고 하면 눈치가 빠르다는 뜻이 됩니다. 눈치가 없다는 말은 \"He can't read the room.\"이나 \"He's oblivious.\"(주변을 전혀 못 알아채요.)라고 합니다. 상대 기분을 살피는 눈치 보기에 가까우면 \"She's very perceptive.\"(눈치가 빠르고 섬세해요.)처럼 perceptive를 쓸 수도 있습니다. 요즘은 영어권에서도 nunchi라는 말을 그대로 쓰는 경우가 늘고 있어서, 먼저 nunchi라고 말하고 reading the room으로 풀어 설명하면 한국 문화를 설명할 때 오히려 정확합니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"\"She's good at reading the room.\""}</strong></Quote>
        <BulletList
          items={[
            <>{"She's good at reading the room. (그녀는 눈치가 빨라요.)"}</>,
            <>{"He can't read the room at all. (그는 눈치가 전혀 없어요.)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"Nunchi is the ability to read the room and sense what others are feeling. (눈치는 분위기를 읽고 다른 사람 기분을 알아채는 능력이에요.)"}</>,
            <>{"Read the room — now is not the time to joke. (눈치 좀 봐요, 지금 농담할 때가 아니에요.)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
