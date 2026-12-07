'use client';

// MUNTUZ group page (client part) — /muntuz/group.
// The latest single, the Discography grid (all MVs on YouTube
// @muntuz_com), the debut "Say Hi" story and the dorm-episodes gallery live here, on their own page, so
// the main page stays a simple language-exchange landing.
// Photos use the locked official faces; the debut-stage photo is a still
// from the "Say Hi" MV, the episode photos are the house photos + MV stills.

import { useEffect, useState } from 'react';
import { EPISODES, GROUP_DICT, LANGS } from './groupData';
import type { Lang } from './groupData';

const SUNO_SAY_HI = 'https://suno.com/song/3abdeff9-b70e-43b3-afc8-bc59cf8a8ef0';
const SUNO_HELLO_DREAM = 'https://suno.com/song/56b90a18-e982-45d5-ae4b-ed831ebe0969';

// All MVs live on the official MUNTUZ YouTube channel (@muntuz_com).
// To add a song: add ONE line at the top of SONGS (newest first). The
// first entry is shown as the big "Latest single" card; every entry is
// listed in the Discography grid.
type Song = { id: string; title: string; suno?: string };
const SONGS: Song[] = [
  { id: 'bCgD-kEvSIc', title: 'Queen Mode' },
  { id: 'WekbihgKb5k', title: 'Hello, Dream! (v2)', suno: SUNO_HELLO_DREAM },
  { id: '7R1AF-HmFTM', title: 'Say Hi (v3)', suno: SUNO_SAY_HI },
  { id: 'bSjxgdWPqEg', title: 'Tic Tac' },
  { id: 'Hg82LC_l7JY', title: 'Say Hi (v2)', suno: SUNO_SAY_HI },
  { id: '7KA9-fp3vjs', title: 'Starfish' },
  { id: 'rTrMNreTnQw', title: 'Fizz Pop' },
  { id: 'FBbdDG1iSz8', title: 'Hello, Dream!', suno: SUNO_HELLO_DREAM },
  { id: 'sxKD6aYu-Nc', title: 'Say Hi', suno: SUNO_SAY_HI },
];
// Newest "Say Hi" MV version — used by the Say Hi buttons and old ?mv=1 links.
const SAY_HI_ID = '7R1AF-HmFTM';
const ytWatch = (id: string) => `https://www.youtube.com/watch?v=${id}`;
const ytEmbed = (id: string) => `https://www.youtube-nocookie.com/embed/${id}`;
const ytThumb = (id: string) => `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
const ytThumbFallback = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
const YT_SAY_HI = ytWatch(SAY_HI_ID);

// MUNTUZ Story — short story episodes on YouTube Shorts (@muntuz_com).
// To add an episode: add ONE line at the top of STORIES (newest first)
// and its title/text keys (storyNTitle / storyNText) to GROUP_DICT en
// and ko (other languages fall back to English). Optional `thumb`: a sharp
// 9:16 still in /public/muntuz (YouTube's Shorts thumbnail is blurred
// letterbox); falls back to the YouTube thumbnail when omitted.
type Story = { id: string; titleKey: string; textKey: string; thumb?: string };
const STORIES: Story[] = [
  { id: 'dNBGdaKK9v0', titleKey: 'story2Title', textKey: 'story2Text', thumb: '/muntuz/story-ep02-thumb.webp' },
  { id: 'zs1NdlhD69k', titleKey: 'story1Title', textKey: 'story1Text', thumb: '/muntuz/story-ep01-thumb.webp' },
];
const ytShort = (id: string) => `https://www.youtube.com/shorts/${id}`;

function Thumb({ song, className }: { song: Song; className: string }) {
  return (
    <img
      src={ytThumb(song.id)}
      onError={(e) => {
        const img = e.currentTarget;
        if (img.src !== ytThumbFallback(song.id)) img.src = ytThumbFallback(song.id);
      }}
      alt={`MUNTUZ — “${song.title}” music video`}
      loading="lazy"
      className={className}
    />
  );
}

export default function MuntuzGroupClient() {
  const [lang, setLang] = useState<Lang>('en');
  const [epFilter, setEpFilter] = useState('All');
  const [mvSong, setMvSong] = useState<Song | null>(null);
  const latest = SONGS[0];

  // QA 11-16 Muntuz D12: old links to /muntuz/group?mv=1 used to open the
  // on-site MV dialog. The MV now lives on YouTube, so send them there.
  useEffect(() => {
    try {
      if (new URLSearchParams(window.location.search).get('mv') === '1') window.location.replace(YT_SAY_HI);
    } catch {}
  }, []);

  const t = (key: string) => GROUP_DICT[lang][key] ?? GROUP_DICT.en[key] ?? key;

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  return (
    <main className="min-h-screen bg-[#FAF6EF] text-slate-900">
      {/* Top bar */}
      <div className="sticky top-0 z-40 border-b border-slate-200/70 bg-[#FAF6EF]/95 backdrop-blur">
        <div className="mx-auto flex max-w-md items-center justify-between gap-2 px-5 py-3 sm:max-w-2xl">
          <a href="/muntuz" className="text-lg font-extrabold tracking-tight">
            MUNTUZ
          </a>
          <div className="flex items-center gap-2">
            <a
              href="/muntuz"
              className="rounded-full bg-white px-3 py-2 text-sm font-bold text-slate-700 shadow-sm ring-1 ring-slate-200 hover:bg-violet-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
            >
              {t('groupBack')}
            </a>
            <select
              value={lang}
              onChange={(e) => setLang(e.target.value as Lang)}
              aria-label="Language"
              className="rounded-full bg-white px-3 py-2 text-sm font-bold text-slate-700 shadow-sm ring-1 ring-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
            >
              {LANGS.map(([code, label]) => (
                <option key={code} value={code}>
                  {label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-md px-5 pb-12 pt-8 sm:max-w-2xl">
        {/* Latest single — always SONGS[0]. */}
        <section>
          <p className="mx-auto w-fit rounded-full bg-violet-600 px-4 py-1.5 text-xs font-extrabold text-white">
            ✨ {t('latestBadge').replace('{title}', latest.title)}
          </p>
          <div className="mt-4 rounded-3xl bg-white p-5 shadow-md ring-1 ring-slate-100">
            <button
              type="button"
              onClick={() => setMvSong(latest)}
              aria-label={`Play “${latest.title}” music video`}
              className="relative block w-full overflow-hidden rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
            >
              <Thumb song={latest} className="aspect-video h-auto w-full object-cover" />
              <span className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-black/60 text-xl text-white">▶</span>
              </span>
            </button>
            <p className="mt-4 text-xs font-bold uppercase tracking-wider text-slate-400">{t('latestLabel')}</p>
            <p className="mt-1 text-xl font-extrabold">“{latest.title}”</p>
            <a
              href={ytWatch(latest.id)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block rounded-full bg-amber-400 px-5 py-2.5 text-sm font-bold text-slate-900 hover:bg-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            >
              {t('youtubeLink')}
            </a>
          </div>
        </section>

        {/* MUNTUZ LOG teaser — members' everyday episodes, coming soon. */}
        <section className="mt-8 rounded-3xl bg-violet-50 p-5 text-center ring-1 ring-violet-100">
          <p className="text-lg font-extrabold text-violet-700">🎬 {t('logTitle')}</p>
          <p className="mt-2 text-sm text-slate-600">{t('logBody')}</p>
          <a
            href="https://www.youtube.com/@muntuz_com"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block rounded-full bg-violet-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-violet-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
          >
            {t('logBtn')}
          </a>
        </section>

        {/* MUNTUZ Story — Shorts episodes, newest first. Hidden until a video exists. */}
        {STORIES.length > 0 && (
          <section className="mt-8">
            <p className="text-center text-xs font-bold uppercase tracking-[0.2em] text-violet-600">{t('storyKicker')}</p>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {STORIES.map((story) => (
                <a
                  key={story.id}
                  href={ytShort(story.id)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-100 hover:ring-violet-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
                >
                  <span className="relative block">
                    <img
                      src={story.thumb ?? ytThumbFallback(story.id)}
                      alt={t(story.titleKey)}
                      loading="lazy"
                      className="aspect-[9/16] h-auto w-full object-cover"
                    />
                    <span className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-black/60 text-white">▶</span>
                    </span>
                  </span>
                  <span className="block p-3">
                    <span className="block text-sm font-extrabold">{t(story.titleKey)}</span>
                    <span className="mt-1 block text-xs text-slate-600">{t(story.textKey)}</span>
                    <span className="mt-2 block text-xs font-bold text-violet-700">{t('storyBtn')}</span>
                  </span>
                </a>
              ))}
            </div>
          </section>
        )}

        {/* Debut */}
        <section className="mt-12">
          <p className="text-center text-xs font-bold uppercase tracking-[0.2em] text-violet-600">
            {t('debutKicker')}
          </p>
          <h1 className="mt-2 text-center text-2xl font-extrabold">
            {t('debutGreeting')}
          </h1>
          <p className="mt-2 text-center text-sm leading-relaxed text-slate-600">
            {t('debutSub')}
          </p>
          <p className="mt-3 text-center text-sm font-bold text-violet-700">
            {t('debutLearn')}
          </p>
          <div className="mt-6 rounded-3xl bg-white p-5 shadow-md ring-1 ring-slate-100">
            <img
              src="/muntuz/ep-studio-stage.webp"
              alt="MUNTUZ performing “Say Hi” on the debut stage"
              className="h-auto w-full rounded-2xl object-cover"
            />
            <p className="mt-4 text-xs font-bold uppercase tracking-wider text-slate-400">
              {t('songLabel')}
            </p>
            <p className="mt-1 text-xl font-extrabold">“Say Hi”</p>
            <p className="mt-1 text-sm text-slate-600">{t('songMeta')}</p>
            <a
              href={YT_SAY_HI}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block rounded-full bg-amber-400 px-5 py-2.5 text-sm font-bold text-slate-900 hover:bg-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            >
              {t('watchMvBtn')}
            </a>
            <a
              href={SUNO_SAY_HI}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-3 mt-3 inline-block text-sm font-bold text-violet-700 hover:text-violet-900"
            >
              {t('sunoLink')}
            </a>
            <div className="mt-5 rounded-2xl bg-violet-50 p-4 ring-1 ring-violet-100">
              <p className="text-xs font-bold uppercase tracking-wider text-violet-600">
                {t('hookLabel')}
              </p>
              <p className="mt-2 text-2xl font-extrabold text-violet-900">
                말해봐, 너의 언어로
              </p>
              <p className="mt-2 text-sm text-slate-700">{t('hookMeaning')}</p>
              <p className="mt-1 text-sm text-slate-700">{t('hookPron')}</p>
              <p className="mt-2 text-sm font-semibold text-violet-800">
                {t('hookMission')}
              </p>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-700">
              {t('debutRoles')}
            </p>
            <div className="mt-4 rounded-2xl bg-[#FAF6EF] p-4 ring-1 ring-slate-100">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                {t('fandomLabel')}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-slate-700">
                {t('fandomText')}
              </p>
            </div>
          </div>

        </section>

        {/* Discography — every song, newest first. */}
        <section className="mt-12">
          <h2 className="text-center text-xl font-extrabold">{t('discoTitle')}</h2>
          <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {SONGS.map((song) => (
              <article key={song.id} className="overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-slate-100">
                <button
                  type="button"
                  onClick={() => setMvSong(song)}
                  aria-label={`Play “${song.title}” music video`}
                  className="block w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
                >
                  <Thumb song={song} className="aspect-video h-auto w-full object-cover" />
                </button>
                <div className="p-3">
                  <h3 className="text-sm font-extrabold">“{song.title}”</h3>
                  <a
                    href={ytWatch(song.id)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block text-xs font-bold text-violet-700 hover:text-violet-900"
                  >
                    {t('youtubeLink')}
                  </a>
                  {song.suno && (
                    <a
                      href={song.suno}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 block text-xs font-bold text-violet-700 hover:text-violet-900"
                    >
                      {t('sunoLink')}
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Dorm episodes — stories from living together. */}
        <section className="mt-12">
          <p className="text-center text-xs font-bold uppercase tracking-[0.2em] text-violet-600">
            {t('epKicker')}
          </p>
          <h2 className="mt-2 text-center text-xl font-extrabold">{t('epTitle')}</h2>
          <p className="mt-2 text-center text-sm leading-relaxed text-slate-600">{t('epSub')}</p>
          <div className="mt-4 flex flex-wrap justify-center gap-1.5">
            {['All', 'Jiyoung', 'Emily', 'Chloe', 'Sofia', 'Amara'].map((m) => (
              <button
                key={m}
                onClick={() => setEpFilter(m)}
                aria-pressed={epFilter === m}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 ${epFilter === m ? 'bg-violet-600 text-white shadow-sm' : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50'}`}
              >
                {m === 'All' ? t('epFilterAll') : m}
              </button>
            ))}
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {EPISODES.filter((e) => epFilter === 'All' || e.who === epFilter || e.who === 'All').map((ep) => (
              <article key={ep.id} className="overflow-hidden rounded-3xl bg-white shadow-md ring-1 ring-slate-100">
                <img src={ep.img} alt={t(ep.titleKey)} className="h-52 w-full object-cover sm:h-56" loading="lazy" />
                <div className="p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-violet-600">
                    {ep.who === 'All' ? t('epAllTag') : ep.who}
                  </p>
                  <h3 className="mt-1 font-extrabold">{t(ep.titleKey)}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{t(ep.textKey)}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-4 text-center text-xs text-slate-500">{t('epMoreNote')}</p>
        </section>

        {/* CTA */}
        <section className="mt-12 text-center">
          <a
            href="/exchange"
            className="inline-block rounded-full bg-violet-600 px-8 py-3 text-base font-bold text-white shadow-md hover:bg-violet-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2"
          >
            {t('groupCta')}
          </a>
          <p className="mt-4">
            <a href="/muntuz" className="text-sm font-bold text-violet-700 hover:text-violet-900">
              {t('groupBack')}
            </a>
          </p>
        </section>

        {/* MV modal — YouTube embed for whichever song was tapped;
            YouTube's own player supplies fullscreen. */}
        {mvSong && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
            onClick={() => setMvSong(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`MUNTUZ — ${mvSong.title} music video`}
          >
            <div
              className="w-full max-w-2xl overflow-hidden rounded-2xl bg-black shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-4 py-2">
                <p className="text-sm font-bold text-white">MUNTUZ — “{mvSong.title}”</p>
                <button
                  type="button"
                  onClick={() => setMvSong(null)}
                  aria-label="Close"
                  className="rounded-full bg-white/10 px-3 py-1 text-sm font-bold text-white hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  ✕
                </button>
              </div>
              <iframe
                key={mvSong.id}
                src={ytEmbed(mvSong.id)}
                title={`MUNTUZ — ${mvSong.title} (Official Music Video)`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="aspect-video w-full bg-black"
              />
            </div>
          </div>
        )}

        <footer className="mt-12 border-t border-slate-200 pt-6 text-center">
          <p className="text-xs text-slate-500">{t('groupAiNote')}</p>
          <p className="mt-1 text-xs text-slate-400">© 2026 Muntuz</p>
        </footer>
      </div>
    </main>
  );
}
