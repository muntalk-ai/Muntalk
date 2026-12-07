'use client';

// POLYZ group page (client part) — /polyz (muntuz.com/polyz).
// MUNTUZ's brother group: five-member virtual K-pop boy group of AI
// characters. Modeled on the MUNTUZ group page (/muntuz/group).
// Copy: English + Korean (language toggle); AI-character note always shown.

import { useState } from 'react';
import {
  POLYZ_GROUP_PHOTO,
  POLYZ_MEMBERS,
  POLYZ_ROLES,
  POLYZ_SONGS,
  polyzThumb,
  polyzWatch,
} from './polyzData';
import { PolyzPhoto } from './PolyzPhoto';

type L = 'en' | 'ko';

const DICT: Record<L, Record<string, string>> = {
  en: {
    back: '← Back to Muntuz',
    heroBadge: 'New · MUNTUZ’s brother group',
    heroTitle: 'Hello, we are POLYZ!',
    heroSub:
      'Jiho, Ren, Leo, Kai and Ian are POLYZ — a five-member K-pop boy group of AI characters. The name is Polyglot + Z.',
    membersTitle: 'Members',
    latestLabel: 'Latest single',
    debutLabel: 'Debut single',
    watch: '▶ Watch the “{title}” MV on YouTube',
    discoTitle: 'Discography',
    youtubeLink: 'Watch on YouTube →',
    soon: 'MV coming soon',
    aiNote: 'POLYZ are AI characters, not real people.',
    sisterTitle: 'Meet MUNTUZ too',
    sisterText: 'MUNTUZ — Jiyoung, Emily, Chloe, Sofia and Amara.',
    sisterCta: 'Meet MUNTUZ →',
    talkCta: 'Start talking — free',
  },
  ko: {
    back: '← Muntuz로 돌아가기',
    heroBadge: 'NEW · MUNTUZ의 형제 그룹',
    heroTitle: '안녕하세요, 저희는 POLYZ예요!',
    heroSub:
      '지호, 렌, 레오, 카이, 이안 — 다섯 AI 캐릭터로 이루어진 K팝 보이그룹 POLYZ예요. 그룹명은 Polyglot + Z.',
    membersTitle: '멤버',
    latestLabel: '최신 싱글',
    debutLabel: '데뷔 싱글',
    watch: '▶ 유튜브에서 “{title}” MV 보기',
    discoTitle: '디스코그래피',
    youtubeLink: '유튜브에서 보기 →',
    soon: 'MV 곧 공개',
    aiNote: 'POLYZ는 실제 사람이 아닌 AI 캐릭터예요.',
    sisterTitle: 'MUNTUZ도 만나보세요',
    sisterText: 'MUNTUZ — 지영, 에밀리, 클로이, 소피아, 아마라.',
    sisterCta: 'MUNTUZ 만나기 →',
    talkCta: '무료로 대화 시작하기',
  },
};

export default function PolyzClient() {
  const [lang, setLang] = useState<L>('en');
  const t = (k: string) => DICT[lang][k] ?? DICT.en[k] ?? POLYZ_ROLES[lang][k] ?? POLYZ_ROLES.en[k] ?? k;
  const latest = POLYZ_SONGS[0];
  const hasMv = !!latest?.id;
  const groupColors = POLYZ_MEMBERS.map((m) => m.color);

  return (
    <main className="min-h-screen bg-[#0F1424] text-[#EEF2FA]">
      {/* Top bar */}
      <div className="sticky top-0 z-40 border-b border-white/10 bg-[#0F1424]/95 backdrop-blur">
        <div className="mx-auto flex max-w-md items-center justify-between gap-2 px-5 py-3 sm:max-w-2xl">
          <a href="/polyz" className="text-lg font-extrabold tracking-[0.08em]">
            POLYZ
          </a>
          <div className="flex items-center gap-2">
            <a
              href="/muntuz"
              className="rounded-full bg-white/10 px-3 py-2 text-sm font-bold text-white ring-1 ring-white/15 hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              {t('back')}
            </a>
            <button
              type="button"
              onClick={() => setLang(lang === 'en' ? 'ko' : 'en')}
              aria-label="Language"
              className="rounded-full bg-white/10 px-3 py-2 text-sm font-bold text-white ring-1 ring-white/15 hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              {lang === 'en' ? '한국어' : 'English'}
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-md px-5 pb-14 pt-8 sm:max-w-2xl">
        {/* Hero */}
        <section className="text-center">
          <p className="mx-auto w-fit rounded-full bg-[#2453D6] px-4 py-1.5 text-xs font-extrabold text-white">
            {t('heroBadge')}
          </p>
          <h1 className="mt-4 text-[clamp(30px,8vw,44px)] font-extrabold leading-tight">{t('heroTitle')}</h1>
          <p className="mt-3 text-[16.5px] text-[#B9C3D8]">{t('heroSub')}</p>
          <PolyzPhoto
            src={POLYZ_GROUP_PHOTO}
            alt="POLYZ — Ian, Kai, Jiho, Ren and Leo"
            label="POLYZ"
            colors={groupColors}
            className="mt-6 aspect-[4/5] w-full rounded-3xl"
            imgClassName="object-top"
          />
          <p className="mt-2 text-xs text-[#8D98B0]">Ian · Kai · Jiho · Ren · Leo</p>
        </section>

        {/* Members */}
        <section className="mt-10">
          <h2 className="text-2xl font-extrabold">{t('membersTitle')}</h2>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {POLYZ_MEMBERS.map((m) => (
              <figure
                key={m.id}
                className="m-0 overflow-hidden rounded-2xl bg-white/5 ring-1 ring-white/10"
                style={{ borderTop: `4px solid ${m.color}` }}
              >
                <PolyzPhoto
                  src={m.photo}
                  alt={m.name}
                  label={m.name[0]}
                  color={m.color}
                  className="aspect-square w-full"
                  imgClassName="object-[center_25%]"
                />
                <figcaption className="px-3 pb-3 pt-2.5">
                  <span className="block text-lg font-extrabold">
                    {m.name} <span className="text-sm font-bold text-[#8D98B0]">{m.nameKo}</span>
                  </span>
                  <span className="mt-0.5 block text-xs font-bold uppercase tracking-wide" style={{ color: m.color }}>
                    {t(m.roleKey)}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* Latest single */}
        <section className="mt-10 rounded-3xl bg-white/5 p-5 ring-1 ring-white/10">
          {hasMv ? (
            <a
              href={polyzWatch(latest.id)}
              target="_blank"
              rel="noopener noreferrer"
              className="relative block overflow-hidden rounded-2xl"
            >
              <img src={polyzThumb(latest.id)} alt={`POLYZ — “${latest.title}” music video`} className="aspect-video w-full object-cover" />
              <span className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-black/60 text-xl text-white">▶</span>
              </span>
            </a>
          ) : null}
          <p className="mt-4 text-xs font-bold uppercase tracking-wider text-[#8D98B0]">
            {t('latestLabel')}{latest?.debut ? ` · ${t('debutLabel')}` : ''}
          </p>
          <p className="mt-1 text-xl font-extrabold">“{latest.title}”</p>
          {hasMv ? (
            <a
              href={polyzWatch(latest.id)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block rounded-full bg-[#2453D6] px-5 py-2.5 text-sm font-bold text-white hover:brightness-110"
            >
              {t('watch').replace('{title}', latest.title)}
            </a>
          ) : (
            <span
              aria-disabled="true"
              className="mt-3 inline-block cursor-default rounded-full bg-white/10 px-5 py-2.5 text-sm font-bold text-[#B9C3D8]"
            >
              {t('soon')}
            </span>
          )}
        </section>

        {/* Discography — every MV, newest first (POLYZ_SONGS order). */}
        {POLYZ_SONGS.length > 1 ? (
          <section className="mt-10">
            <h2 className="text-center text-xl font-extrabold">{t('discoTitle')}</h2>
            <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {POLYZ_SONGS.map((song) => (
                <a
                  key={song.id}
                  href={polyzWatch(song.id)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block overflow-hidden rounded-2xl bg-white/5 ring-1 ring-white/10 hover:brightness-110"
                >
                  <img
                    src={polyzThumb(song.id)}
                    alt={`POLYZ — “${song.title}” music video`}
                    loading="lazy"
                    className="aspect-video w-full object-cover"
                  />
                  <div className="p-3">
                    <h3 className="text-sm font-extrabold">“{song.title}”</h3>
                    <p className="mt-1 text-xs font-bold text-[#7FC4F5]">{t('youtubeLink')}</p>
                  </div>
                </a>
              ))}
            </div>
          </section>
        ) : null}

        {/* AI note */}
        <p className="mt-6 text-center text-sm font-bold text-[#B9C3D8]">{t('aiNote')}</p>

        {/* Sister group */}
        <section className="mt-8 rounded-3xl bg-[#182420] p-5 text-[#F3EDDC]">
          <h2 className="text-lg font-extrabold">{t('sisterTitle')}</h2>
          <p className="mt-1 text-sm text-[#D8D2BE]">{t('sisterText')}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <a href="/muntuz/group" className="rounded-full bg-[#FFC53D] px-5 py-2.5 text-sm font-extrabold text-[#4A3500]">
              {t('sisterCta')}
            </a>
            <a href="/exchange" className="rounded-full border border-[#71827A] px-5 py-2.5 text-sm font-extrabold">
              {t('talkCta')}
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
