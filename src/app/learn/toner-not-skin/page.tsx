import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "스킨 영어로 — 화장품 \"스킨\"은 \"Skin\"이 아니라 \"Toner\"입니다",
  description: "세안 후 바르는 스킨은 영어로 toner입니다. skin이라고 하면 피부 자체를 뜻해 \"피부를 바른다\"는 이상한 말이 됩니다.",
  alternates: { canonical: '/learn/toner-not-skin' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"화장품 \"스킨\"은 \"Skin\"이 아니라 \"Toner\"입니다"}
      practice={"I apply toner after washing my face."}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"\"I apply skin after washing my face.\" — 세안 후 스킨을 바른다는 뜻으로 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"한국 화장품에서 \"스킨\"은 세안 후 가장 먼저 바르는 물 같은 화장수를 가리키지만, 영어 skin은 제품이 아니라 몸의 피부 그 자체입니다. 그래서 \"apply skin\"이라고 하면 피부를 바른다는 이상한 말이 됩니다. 이 제품은 영어로 toner, 정확히는 skin toner라고 합니다. 한국식 스킨은 수분을 채워 주는 역할이 강해서 hydrating toner라고 하면 더 가깝습니다. 옛날 서양식 toner는 알코올로 유분을 닦아 내는 수렴 화장수 느낌이 강했으니, 제품 설명을 볼 때 이 차이도 알아 두면 좋습니다. 한국 안 K-뷰티 매장에서는 \"skin\" 표기가 통하기도 하지만, 영어권에서 말할 때는 toner가 안전합니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"\"I apply toner after washing my face.\""}</strong></Quote>
        <BulletList
          items={[
            <>{"I apply toner after washing my face. (저는 세안 후 스킨을 발라요.)"}</>,
            <>{"This toner is good for sensitive skin. (이 스킨은 민감한 피부에 좋아요. — skin은 여기서 피부)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"Do you use a cotton pad to apply toner? (스킨 바를 때 화장솜 써요?)"}</>,
            <>{"Always use toner before moisturizer. (보습제 바르기 전에 스킨을 먼저 쓰세요.)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
