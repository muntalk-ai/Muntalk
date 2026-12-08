// Shared data for POLYZ — MUNTUZ's brother group (5-member virtual K-pop
// boy group, AI characters). Used by the /polyz page and the POLYZ card on
// the Muntuz landing (src/app/muntuz/MuntuzLandingClient.tsx).
//
// PHOTOS: the standard faces v1 are not in the repo yet. Drop the files in
// public/polyz/ with the names below and set POLYZ_PHOTOS_READY = true —
// every card switches from the initial-letter placeholder to the photo.
//
// MV: add ONE line at the top of POLYZ_SONGS (newest first) with the
// YouTube video id. While the id is empty, the MV buttons show a disabled
// "coming soon" state.

export const POLYZ_PHOTOS_READY = true;

export const POLYZ_GROUP_PHOTO = '/polyz/group-fullbody-v1.webp';

export type PolyzMember = {
  id: 'ian' | 'kai' | 'jiho' | 'ren' | 'leo';
  name: string;
  nameKo: string;
  roleKey: string;
  color: string; // signature color
  photo: string;
};

// Group order, left → right: Ian · Kai · Jiho (center) · Ren · Leo.
export const POLYZ_MEMBERS: PolyzMember[] = [
  { id: 'ian', name: 'Ian', nameKo: '이안', roleKey: 'roleIan', color: '#5DB8F0', photo: '/polyz/ian-face-v1.webp' },
  { id: 'kai', name: 'Kai', nameKo: '카이', roleKey: 'roleKai', color: '#D72638', photo: '/polyz/kai-face-v1.webp' },
  { id: 'jiho', name: 'Jiho', nameKo: '지호', roleKey: 'roleJiho', color: '#2453D6', photo: '/polyz/jiho-face-v1.webp' },
  { id: 'ren', name: 'Ren', nameKo: '렌', roleKey: 'roleRen', color: '#E0A526', photo: '/polyz/ren-face-v1.webp' },
  { id: 'leo', name: 'Leo', nameKo: '레오', roleKey: 'roleLeo', color: '#9AA3AD', photo: '/polyz/leo-face-v1.webp' },
];

// Newest first. Empty id = MV not uploaded yet (button disabled).
export type PolyzSong = { id: string; title: string; debut?: boolean };
export const POLYZ_SONGS: PolyzSong[] = [
  { id: 'UZnMkxt572Q', title: '너의 궤도 (Orbit)' },
  { id: 'j1WphYR-8Ds', title: 'BREAK THE WALL' },
  { id: 'Sl10FRVCMd4', title: 'Typhoon' },
  { id: 'zTyapVnTD1I', title: 'Underdog' },
  { id: 'dP-7qEZ7w_E', title: 'Wildcard' },
  { id: 'XaRZN8YAgTo', title: 'Hello, World!', debut: true },
];

export const polyzWatch = (id: string) => `https://www.youtube.com/watch?v=${id}`;
export const polyzThumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

// Role labels (shared by the landing card and /polyz). en + ko; other
// languages fall back to English.
export const POLYZ_ROLES: Record<'en' | 'ko', Record<string, string>> = {
  en: {
    roleJiho: 'Leader · Center',
    roleRen: 'Main vocal',
    roleLeo: 'Rapper',
    roleKai: 'Main dancer',
    roleIan: 'Sub-vocal · Youngest',
  },
  ko: {
    roleJiho: '리더 · 센터',
    roleRen: '메인보컬',
    roleLeo: '래퍼',
    roleKai: '메인댄서',
    roleIan: '서브보컬 · 막내',
  },
};
