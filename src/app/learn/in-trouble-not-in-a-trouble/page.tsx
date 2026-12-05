import type { Metadata } from 'next';
import ArticleShell, { Card, SectionTitle, Body, Quote, BulletList } from '../article-shell';

export const metadata: Metadata = {
  title: "곤란해요 영어로 — \"I am in a trouble\"이 아니라 \"I am in trouble\"입니다",
  description:
    "\"곤란해요\"는 \"I am in a trouble\"이 아니라 \"I am in trouble\"입니다. trouble은 셀 수 없는 명사라 관사 a가 붙지 않습니다. \"in a lot of trouble\"처럼 a가 들어가는 올바른 표현과의 차이까지 정리합니다.",
  alternates: { canonical: '/learn/in-trouble-not-in-a-trouble' },
};

export default function Page() {
  return (
    <ArticleShell
      lang="ko"
      kicker="✚ 콩글리시 응급실"
      title={"“I am in a trouble”이 아니라 “I am in trouble”입니다"}
      practice={"I am in trouble with my boss."}
    >
      <Card>
        <SectionTitle>{"틀린 표현"}</SectionTitle>
        <Quote>{"“I am in a trouble.” — “곤란해요”라는 뜻으로 쓰는 경우"}</Quote>
      </Card>

      <Card>
        <SectionTitle>{"왜 틀릴까"}</SectionTitle>
        <Body>{"한국어 “곤란”은 셀 수 있는 것처럼 느껴져 “a trouble”이라고 쓰고 싶어지지만, trouble은 “어려움·곤란”이라는 뜻일 때 셀 수 없는 명사라 관사 a가 붙지 않습니다. “I am in trouble.”(곤란해요.)이 정답입니다."}</Body>
        <BulletList
          items={[
            <><strong>{"I am in trouble."}</strong>{" (곤란해요. — trouble 앞에는 a가 없습니다)"}</>,
            <><strong>{"I am in big trouble."}</strong>{" (크게 곤란해요. — big 앞에도 a가 없습니다)"}</>,
            <><strong>{"I am in a lot of trouble."}</strong>{" (많이 곤란해요. — a는 lot에 붙은 것)"}</>,
            <><strong>{"I am in a trouble."}</strong>{" ✗ (trouble은 셀 수 없는 명사라 a가 오지 않습니다)"}</>,
            <><strong>{"I have trouble with math."}</strong>{" (수학이 어려워요. — have trouble with ~)"}</>,
          ]}
        />
        <Body>{"“in trouble with + 사람”은 “그 사람에게 혼날 처지”라는 뜻입니다. “I am in trouble with my boss.”(상사 때문에 곤란해요.)처럼 말합니다. “a lot of trouble”·“a world of trouble”·“a bit of trouble”처럼 a가 들어가는 표현도 있는데, 이때 a는 lot·world·bit에 붙은 것이지 trouble에 붙은 것이 아닙니다."}</Body>
        <Body>{"복수형 troubles는 “걱정거리·문제들”이라는 뜻으로 셀 수 있게 씁니다(money troubles). “I have trouble sleeping.”(잠들기가 어려워요.), “get into trouble”(곤란에 처하다), “stay out of trouble”(말썽을 피하다)도 자주 쓰는 표현입니다. news·advice·information처럼 셀 수 없는 명사 앞에도 a가 오지 않습니다."}</Body>
      </Card>

      <Card>
        <SectionTitle>{"맞는 표현"}</SectionTitle>
        <Quote><strong>{"“I am in trouble.”"}</strong></Quote>
        <BulletList
          items={[
            <>{"I am in trouble. (곤란해요.)"}</>,
            <>{"I am in big trouble. (크게 곤란해요.)"}</>,
            <>{"I have trouble with math. (수학이 어려워요.)"}</>,
          ]}
        />
      </Card>

      <Card>
        <SectionTitle>{"예문"}</SectionTitle>
        <BulletList
          items={[
            <>{"I am in trouble with my boss for missing the deadline. (마감일을 놓쳐서 상사 때문에 곤란해요.)"}</>,
            <>{"He got in trouble at school yesterday. (그는 어제 학교에서 혼났어요.)"}</>,
          ]}
        />
      </Card>

      <p style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>
        이 글은 muntalk 개발자가 직접 작성했습니다. 네이티브 검수 없음.
      </p>
    </ArticleShell>
  );
}
