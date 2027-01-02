import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "개그맨 영어로 — \"Gagman\"이 아니라 \"Comedian\"입니다",
  description: "개그맨은 영어로 comedian입니다. gagman은 사전에 있는 옛 표현이라 지금은 거의 쓰지 않습니다.",
  alternates: { canonical: '/learn/comedian-not-gagman' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"\"Gagman\"이 아니라 \"Comedian\"입니다"}
      practice={"She is my favorite stand-up comedian."}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"\"He is a famous gagman in Korea.\" — \"그는 한국에서 유명한 개그맨이에요\"라는 뜻으로 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"gagman이 완전히 없는 단어는 아닙니다. 1920년대 미국에서 \"농담을 쓰는 사람·코미디언\"이라는 뜻으로 쓰인 기록이 사전에 남아 있습니다. 다만 지금 영어권 일상에서는 사실상 쓰이지 않는 옛 표현이라, 원어민에게는 어색하게 들립니다. gag에는 \"농담\"이라는 뜻도 있지만 \"재갈을 물리다\"라는 뜻도 있어서, 문맥 없이 gagman만 들으면 엉뚱하게 해석될 여지도 있습니다. 웃기는 일을 직업으로 하는 사람은 남녀 구분 없이 comedian이라고 하면 됩니다. 혼자 무대에 서서 이야기로 웃기는 사람은 stand-up comedian이라고 구분합니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"\"He is a famous comedian in Korea.\""}</strong></Quote>
        <BulletList
          items={[
            <>{"He is a famous comedian in Korea. (그는 한국에서 유명한 개그맨이에요.)"}</>,
            <>{"She is my favorite stand-up comedian. (그녀는 제가 가장 좋아하는 스탠드업 코미디언이에요.)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"The comedian made everyone laugh. (그 개그맨이 모두를 웃겼어요.)"}</>,
            <>{"I want to become a comedian someday. (저는 언젠가 개그맨이 되고 싶어요.)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
