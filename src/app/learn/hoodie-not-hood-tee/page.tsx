import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "후드티 영어로 — \"Hood Tee\"가 아니라 \"Hoodie\"입니다",
  description: "후드티는 영어로 hood tee가 아니라 hoodie입니다. 지퍼 달린 후드티는 zip-up hoodie라고 합니다.",
  alternates: { canonical: '/learn/hoodie-not-hood-tee' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"\"Hood Tee\"가 아니라 \"Hoodie\"입니다"}
      practice={"She wore jeans and a black hoodie."}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"\"I bought a new hood tee.\" — \"새 후드티를 샀어요\"라는 뜻으로 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"한국어 \"후드티\"는 hood와 T-shirt를 합친 콩글리시라, hood tee라고 하면 원어민이 잘 못 알아듣습니다. 모자가 달린 스웨트셔츠는 hoodie(또는 hoody)입니다. 앞에 지퍼가 달린 것은 zip-up hoodie라고 구분합니다. hood 자체는 옷에 달린 모자 부분만을 가리키므로, 옷 전체를 말할 때는 hoodie를 써야 합니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"\"I bought a new hoodie.\""}</strong></Quote>
        <BulletList
          items={[
            <>{"I bought a new hoodie. (새 후드티를 샀어요.)"}</>,
            <>{"She wore jeans and a hoodie. (그녀는 청바지에 후드티를 입었어요.)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"Put your hood up, it's raining. (비 오니까 후드 모자 써.)"}</>,
            <>{"He lives in the same black zip-up hoodie every day. (그는 매일 같은 검은 지퍼 후드티만 입어요.)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
