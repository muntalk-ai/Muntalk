'use client';
import { useState, useEffect, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useAuth } from '@/context/AuthContext';
import { useBrand } from '@/lib/useBrand';
import { isMuntuzHost } from '@/lib/brand';
import { updateUserProfile, detectBrowserNativeLang, resolveNativeLang } from '@/lib/userProfile';
import { isLangPromptSnoozed, markLangChosen } from '@/lib/langPrompt';
import { db } from '@/lib/firebase';
import { doc, getDoc } from 'firebase/firestore';
import PushPrimeCard from './PushPrimeCard';
import { PURPOSE_OPTIONS, PURPOSE_LABEL, isLearningPurpose } from '@/lib/purpose';
import type { LearningPurpose } from '@/lib/purpose';
import { CURRICULUM, getCurrentLevel } from '@/data/curriculum';
import { LEARN_LANGUAGES, UI_LANGUAGES } from '@/data/languages';
import { isNonLatinLang } from '@/data/alphabets/types';
import { getSubscription, getHearts, getLocalHearts, isLevelLocked, isAdminEmail, effectivePlanId, PlanId, Hearts } from '@/lib/subscription';
import { FIRST_LESSON_PATH } from '@/lib/returnUrl';
import PaywallModal from '@/components/PaywallModal';
import WowFirstPhrase from '@/components/WowFirstPhrase';
import TrialBanner from '@/components/TrialBanner';
import TrialExpiredModal from '@/components/TrialExpiredModal';
import { getTrialData, isTrialExpired, trialDaysRemaining, addTrialLanguage, TRIAL_MAX_LANGUAGES, TrialData } from '@/lib/trialPolicy';
import { getTestimonials, Testimonial, MIN_TESTIMONIALS } from '@/lib/testimonials';
import { lpGet, lpGetInt, lpGetJson, lpSet } from '@/lib/localProgress';

const MUNTUZ_CARD_URL = 'https://www.muntuz.com/exchange?utm_source=muntalk&utm_medium=dashboard_card';

// 언어코드 → 국가코드 매핑 (flagcdn.com 사용)
const LANG_TO_COUNTRY: Record<string, string> = {
  'en-US':'us','en-GB':'gb','es-ES':'es','es-MX':'mx','fr-FR':'fr',
  'de-DE':'de','it-IT':'it','pt-BR':'br','pt-PT':'pt','ru-RU':'ru',
  'nl-NL':'nl','pl-PL':'pl','sv-SE':'se','da-DK':'dk','nb-NO':'no',
  'fi-FI':'fi','cs-CZ':'cz','sk-SK':'sk','hu-HU':'hu','ro-RO':'ro',
  'el-GR':'gr','tr-TR':'tr','uk-UA':'ua','ca-ES':'es',
  'bg-BG':'bg','hr-HR':'hr','sl-SI':'si','sr-RS':'rs',
  'et-EE':'ee','lv-LV':'lv','lt-LT':'lt',
  'ja-JP':'jp','ko-KR':'kr','zh-CN':'cn','zh-TW':'tw','hi-IN':'in',
  'bn-IN':'bd','ta-IN':'in','te-IN':'in','ml-IN':'in',
  'mr-IN':'in','gu-IN':'in','pa-IN':'in','kn-IN':'in',
  'vi-VN':'vn','th-TH':'th','id-ID':'id','ms-MY':'my','tl-PH':'ph',
  'km-KH':'kh','lo-LA':'la','si-LK':'lk','my-MM':'mm',
  'mn-MN':'mn','yue-HK':'hk',
  'ar-XA':'sa','he-IL':'il','fa-IR':'ir','ur-IN':'pk',
  'sw-KE':'ke','af-ZA':'za','am-ET':'et','zu-ZA':'za',
  'az-AZ':'az','ka-GE':'ge',
  'fr-CA':'ca','en-AU':'au','en-IN':'in',
};

const FlagImg = ({ code, size = 28 }: { code: string; size?: number }) => {
  const country = LANG_TO_COUNTRY[code] || code.split('-')[1]?.toLowerCase() || 'un';
  return (
    <img loading="lazy"
      src={`https://flagcdn.com/w40/${country}.png`}
      width={size}
      height={size * 0.75}
      alt={code}
      style={{ borderRadius: 3, objectFit: 'cover', display: 'block' }}
      onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
    />
  );
};

const XP_BOUNDS: Record<string, [number, number]> = {
  a1: [0, 800], a2: [800, 1400], b1: [1400, 2400], b2: [2400, 4000],
  c1: [4000, 6500], c2: [6500, 9999],
};

// -- 릴스 유입자용 히어로 카피 (PR #110: ?r=1|2|3, 게스트 전용, 메인(/) 100% 영어) --
const REEL_HERO: Record<string, { headline: string; desc: string; cta: string }> = {
  '1': {
    headline: 'Start speaking from your first minute',
    desc: 'Watch how AI tutors get you talking — try it free, no sign-up.',
    cta: '🎤 Try it now — 30 seconds',
  },
  '2': {
    headline: 'See your pronunciation scored in real time',
    desc: 'The correction screen from the video — try it yourself, free.',
    cta: '🎤 Test my pronunciation',
  },
  '3': {
    headline: 'Phone English costs $300. This is $0.',
    desc: 'Unlimited AI conversation — free to try, no sign-up.',
    cta: '🎤 Try free now',
  },
};

export default function LevelHub({ aiPartnerCount }: { aiPartnerCount: number }) {
  const brand = useBrand();
  // Decided after mount so the card never flashes on the muntuz.com host.
  const [onMuntalkHost, setOnMuntalkHost] = useState(false);
  useEffect(() => { setOnMuntalkHost(!isMuntuzHost(window.location.hostname)); }, []);
  const router = useRouter();
  // QA 7A: brand follows the host — Muntuz on muntuz.com, MunTalk elsewhere.
  // (Hero copy is intentionally untouched; only the nav logo, footer and the
  // positioning line below are brand-swapped.)
  const searchParams = useSearchParams();
  // PR #110: 릴스 유입 파라미터 — ?trial=1 (체험 직행), ?r=1|2|3 (릴스별 히어로 매치)
  const trialFirst = searchParams.get('trial') === '1';
  const reelTag = searchParams.get('r');
  const reelHero = reelTag === '1' || reelTag === '2' || reelTag === '3' ? REEL_HERO[reelTag] : null;
  const { user, profile, loading: authLoading, refreshProfile } = useAuth();
  const [xp, setXp] = useState(0);
  const [streak, setStreak] = useState(0);
  const [freezes, setFreezes] = useState(1);
  const [freezeBannerDismissed, setFreezeBannerDismissed] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showMoreMenu, setShowMoreMenu] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [planId, setPlanId] = useState<PlanId>('free');
  // QA S-3/H-12: subscriptions 문서와 AuthContext 프로필(users 문서)의
  // planId가 달라질 수 있어, 어느 한쪽이라도 유료면 유료로 본다.
  // 아래 게이팅은 전부 이 값을 쓴다 (setPlanId는 그대로 subscriptions 값).
  const effPlanId = effectivePlanId(planId, profile?.planId);
  // 무료 사용자: 히어로 paywall 배너 대신 학습 CTA 노출
  const isFreeUser = !isAdmin && effPlanId === 'free';
  const [hearts, setHearts] = useState<Hearts>({ count: 5 });
  const [showPaywall, setShowPaywall] = useState(false);
  const [paywallReason, setPaywallReason] = useState<'level_locked'|'no_hearts'|'chat_limit'|'general'>('general');

  // -- Trial state ------------------------------------------------------------
  const [trialData, setTrialData]       = useState<TrialData | null>(null);
  const [trialExpired, setTrialExpired] = useState(false);
  const [trialDaysLeft, setTrialDaysLeft] = useState(14);
  const [trialBannerDismissed, setTrialBannerDismissed] = useState(false);
  const [langBlockedModal, setLangBlockedModal] = useState(false);

  // Auto-clear toast
  useEffect(() => {
    if (toast) { const t = setTimeout(() => setToast(null), 2500); return () => clearTimeout(t); }
  }, [toast]);

  // 게스트 첫 방문 경로 기록 (PR A 퍼널용): 릴스 유입(?r=)이면 first-touch 'reel'.
  // 게스트만, 한 번만 (이미 있으면 덮지 않음).
  useEffect(() => {
    if (user || !reelTag) return;
    try {
      if (!localStorage.getItem('mt_entry_source')) localStorage.setItem('mt_entry_source', 'reel');
    } catch { /* ignore */ }
  }, [user, reelTag]);

  // -- PR #110: 릴스 유입 체험 직행 (?trial=1) — 게스트 전용 WowFirstPhrase로 스크롤 + 펄스 강조 --
  const trialRef = useRef<HTMLDivElement>(null);
  const [trialHighlight, setTrialHighlight] = useState(false);
  const scrollToTrial = () => {
    trialRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTrialHighlight(true);
    setTimeout(() => setTrialHighlight(false), 2600);
  };
  // -- PR #110: 히어로 CTA 클릭 측정 (기존 /api/client-log 에러 수집 인프라 재사용, 실패 시 조용히 무시) --
  const logReelCta = (ctaId: string) => {
    try {
      const rLog = reelHero && reelTag ? reelTag : 'none';
      fetch('/api/client-log', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kind: 'error',
          message: `[reel_cta_click] r=${rLog} cta=${ctaId}`,
          url: typeof window !== 'undefined' ? window.location.href.slice(0, 200) : '/',
        }),
      }).catch(() => {});
    } catch { /* 측정 실패는 UX에 영향 없음 */ }
  };
  useEffect(() => {
    if (!trialFirst || authLoading || user) return;
    const t1 = setTimeout(() => {
      trialRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTrialHighlight(true);
    }, 700);
    const t2 = setTimeout(() => setTrialHighlight(false), 3300);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [trialFirst, authLoading, user]);
  const [completedLessons, setCompletedLessons] = useState<Set<string>>(new Set());
  const [showPushPrime, setShowPushPrime] = useState(false);

  // 푸시 옵트인 카드: 첫 레슨 완료 + 토큰 없음 + 미거부 시 1회 노출
  // 2026-11-26: 가입 전 첫 레슨 뒤 [Remind me]를 누른 게스트(mt_reminder_opt_in='1',
  // 가입 시 이 계정으로 이관됨)는 레슨 수와 무관하게 바로 카드를 보여준다.
  // 브라우저 권한 요청은 여전히 카드 버튼을 탭해야만 뜬다 (사용자 제스처 필요).
  useEffect(() => {
    if (authLoading || !user) return;
    const optedIn = lpGet('mt_reminder_opt_in') === '1';
    if (!optedIn && completedLessons.size < 1) return;
    try {
      if (!optedIn && localStorage.getItem('mt_push_prime_dismissed')) return;
    } catch { /* ignore */ }
    (async () => {
      try {
        const snap = await getDoc(doc(db, 'fcm_tokens', user.uid));
        if (!snap.exists()) setShowPushPrime(true);
      } catch { /* ignore */ }
    })();
  }, [authLoading, user, completedLessons]);

  // 언어 설정 (localStorage 저장)
  const [learnLang, setLearnLang]   = useState('en-US');
  const [placementLevel, setPlacementLevel] = useState<string>('');
  const [nativeLang, setNativeLang] = useState('en-US');

  // 언어 선택 모달
  const [showLangModal, setShowLangModal]   = useState(false);
  const [pendingLevelId, setPendingLevelId] = useState<string | null>(null);
  const [langStep, setLangStep]             = useState<'learn' | 'native'>('learn');
  const [showPlacementModal, setShowPlacementModal] = useState(false);
  // QA 11-16 D25: 진도 잠금 레벨 클릭 시 보여줄 해제 안내 모달의 대상 레벨
  const [lockedLevelId, setLockedLevelId] = useState<string | null>(null);
  // placement 완료 여부 (게스트: localStorage / 로그인: Firestore+localStorage)
  const [placementDone, setPlacementDone] = useState(false);
  // 상시 유도 배너 닫기 (세션당 1회)
  const [nudgeDismissed, setNudgeDismissed] = useState(() => {
    try { return sessionStorage.getItem('mt_placement_nudge_off') === '1'; } catch { return false; }
  });

  // -- Testimonials (landing social proof — only fetched for logged-out visitors)
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  useEffect(() => {
    if (authLoading || user) return;
    getTestimonials(6).then(setTestimonials).catch(() => setTestimonials([]));
  }, [authLoading, user]);

  // -- B-11: 기존 유저 1회성 학습 목적 배너 ---------------------------------------
  const [purposeBannerOpen, setPurposeBannerOpen] = useState(false);
  useEffect(() => {
    if (authLoading || !user) return;
    let asked = false;
    try { asked = localStorage.getItem('mt_purpose_asked') === '1'; } catch {}
    if (!asked && !isLearningPurpose(profile?.purpose)) setPurposeBannerOpen(true);
  }, [authLoading, user, profile]);
  const dismissPurposeBanner = () => {
    try { localStorage.setItem('mt_purpose_asked', '1'); } catch {}
    setPurposeBannerOpen(false);
  };
  const chooseBannerPurpose = async (p: LearningPurpose) => {
    const today = new Date().toISOString().slice(0, 10);
    try {
      localStorage.setItem('mt_purpose', p);
      localStorage.setItem('mt_purpose_asked', '1');
      if (user?.uid) {
        await updateUserProfile(user.uid, { purpose: p, purposeSetAt: today });
        await refreshProfile();
      }
    } catch {}
    setPurposeBannerOpen(false);
    setToast(`🎯 Goal set: ${PURPOSE_LABEL[p]} — your AI tutor will adapt!`);
  };

  // -- Micro-Talk (Phase 2-1 Track 2-B): 홈 히어로 하단 카드 --------------------
  const [mtGuestLeft, setMtGuestLeft] = useState(3);
  useEffect(() => {
    if (authLoading || user) return;
    try {
      const raw = localStorage.getItem('mt_microtalk');
      const today = new Date().toISOString().slice(0, 10);
      const d = raw ? JSON.parse(raw) : null;
      setMtGuestLeft(d && d.date === today ? Math.max(0, 3 - (d.count || 0)) : 3);
    } catch {}
  }, [authLoading, user]);
  // T2B-5: 주제 칩 purpose 연동 — 프로필 목적 우선, 게스트는 localStorage, 미설정 시 daily
  const mtActivePurpose: LearningPurpose = (() => {
    if (isLearningPurpose(profile?.purpose)) return profile!.purpose as LearningPurpose;
    try {
      const gp = localStorage.getItem('mt_purpose');
      if (isLearningPurpose(gp)) return gp;
    } catch {}
    return 'daily';
  })();

  // -- 스트릭 계산 (게스트용 localStorage 기반) -----------------------------------
  const calcStreak = () => {
    try {
      // UTC 기준 오늘 날짜 — recordActivity(Firestore)와 동일한 기준으로 타임존 무관하게 비교
      const today = new Date().toISOString().slice(0, 10);

      const raw = lpGet('mt_activity_dates');
      const dates: string[] = raw ? JSON.parse(raw) : [];
      // ※ 방문 시점에는 날짜를 기록하지 않음 — 레슨 완료 등 실제 학습 활동 시점에만 기록됨

      // 연속 날짜 계산 (UTC 자정 기준으로 비교 — 타임존/DST 오차 없음)
      const sorted = [...new Set(dates)].sort().reverse();
      let count = 0;
      let cursor = new Date(today + 'T00:00:00Z');
      for (const d of sorted) {
        const diff = (cursor.getTime() - new Date(d + 'T00:00:00Z').getTime()) / 86400000;
        if (diff <= 1) { count++; cursor = new Date(d + 'T00:00:00Z'); }
        else break;
      }
      setStreak(count);
      lpSet('mt_streak', String(count));
    } catch { setStreak(0); }
  };

  // -- 진단 테스트: 자동 팝업 제거 → 메뉴 기본 진입 ("선택 보상형") --
  // placement 미완료여도 모달을 띄우지 않음. 대신 메뉴 상단 상시 배너 + 잠긴 레벨 카드에서 유도.
  // 모달(showPlacementModal)은 배너·히어로·잠긴 카드의 수동 트리거용으로 유지.
  useEffect(() => {
    if (authLoading) return; // 아직 auth 확인 중 → 대기

    if (!user) {
      // -- 비로그인 게스트 --------------------------------------------------
      // localStorage 기준으로 판단 (계정 무관)
      const lsPlaced = lpGet('mt_placement_done');
      setPlacementDone(lsPlaced === 'true');
      if (!lsPlaced) {
        // QA S-5/H-2: 언어 모달 자동 노출 제거 — LangSetupPrompt가 유일한 자동
        // 프롬프트다. 기본값 'en-US'를 "미선택"으로 취급하던 재등장 루프도 제거.
        // placement는 히어로 CTA에서 유도
      }
      return;
    }

    // -- 로그인 유저 --------------------------------------------------------
    if (!profile) return; // profile 아직 로딩 중 → 대기

    const firestoreDone = (profile as any).placementDone === true;
    const localDone     = lpGet('mt_placement_done') === 'true';

    // Firestore 또는 localStorage 둘 중 하나라도 완료면 통과
    if (firestoreDone || localDone) {
      lpSet('mt_placement_done', 'true');
      setPlacementDone(true);
      return;
    }
    setPlacementDone(false);

    // QA S-5/H-2: 로그인 유저에게도 언어 모달을 자동 노출하지 않는다.
    // 미확정 유저에게는 전역 LangSetupPrompt가 뜬다. placement 미완료라도
    // 모달 팝업 없음 — 상시 배너 + 잠긴 카드에서 유도

  }, [user, authLoading, profile]);

  // Firestore 프로필 우선, 없으면 localStorage fallback
  // ※ 단, 로컬에서 변경한 언어가 아직 프로필에 반영되지 않았으면(stale profile)
  //    덮어쓰지 않음 — 라오어 선택 후 뒤로가기 시 스페인어로 되돌아가는 버그 방지
  useEffect(() => {
    if (profile) {
      // QA S-6: 서버 XP와 로컬 mt_xp 중 큰 값을 보여준다. 서버 지급이
      // 실패해 profile.xp가 0이어도 로컬에 쌓인 XP가 사라져 보이지 않는다.
      let localXp = 0;
      try { localXp = lpGetInt('mt_xp') || 0; } catch { /* ignore */ }
      setXp(Math.max(profile.xp || 0, localXp));
      setStreak(profile.streak || 0);
      setFreezes(profile.streakFreezes ?? 1);
      const lsLearn = (() => { try { return lpGet('mt_learn_lang'); } catch { return null; } })();
      const lsNative = (() => { try { return lpGet('mt_native_lang'); } catch { return null; } })();
      const profileLearn = profile.learnLang || 'en-US';
      const profileNative = profile.nativeLang || detectBrowserNativeLang();
      if (pendingLangSyncRef.current && lsLearn === pendingLangSyncRef.current && lsLearn !== profileLearn) {
        // 반영 대기 중 → 로컬 값 유지 (state도 로컬 값으로 맞춤)
        setLearnLang(lsLearn);
        setNativeLang(lsNative || profileNative);
      } else {
        pendingLangSyncRef.current = null;
        setLearnLang(profileLearn);
        setNativeLang(profileNative);
        try {
          lpSet('mt_learn_lang', profileLearn);
          lpSet('mt_native_lang', profileNative);
        } catch { /* ignore */ }
      }
      setPlacementLevel((profile as any).placementLevel || lpGet('mt_placement_level') || '');
      // QA S-2: 완료 레슨은 서버 목록과 로컬 mt_done의 합집합으로 본다.
      // 서버만 보면 프로필 로드 전(로컬 기준 42%)과 후(서버 기준 22%)로
      // 카드 %가 로드마다 바뀌던 갈림이 생긴다.
      let localDone: string[] = [];
      try { localDone = lpGetJson<string[]>('mt_done', []); } catch { /* ignore */ }
      setCompletedLessons(new Set([...(profile.completedLessons || []), ...localDone]));
      // tutorId: localStorage에 이미 값이 있고 profile이 default 't01'이면 localStorage 우선
      const storedTutor = lpGet('mt_tutor_id');
      if (profile.tutorId && profile.tutorId !== 't01') {
        // Firestore에 실제 저장된 값 우선
        lpSet('mt_tutor_id', profile.tutorId);
      } else if (!storedTutor) {
        // localStorage도 없을 때만 default 세팅
        lpSet('mt_tutor_id', 't01');
      }
      // storedTutor가 있고 profile이 't01'이면 → localStorage 값 유지 (덮어쓰지 않음)
    } else {
      try {
        const savedXp     = lpGetInt('mt_xp');
        const savedDone   = lpGetJson<string[]>('mt_done', []);
        const savedLearn  = lpGet('mt_learn_lang') || 'en-US';
        const savedNative = resolveNativeLang();
        setXp(savedXp);
        setCompletedLessons(new Set(savedDone));
        setLearnLang(savedLearn);
        setNativeLang(savedNative);
        calcStreak();
      } catch { /* ignore */ }
    }
  }, [profile]);

  // 구독 상태 + 하트 로드
  useEffect(() => {
    const loadSub = async () => {
      if (user) {
        const sub = await getSubscription(user.uid);
        setPlanId(sub.planId);
        // 관리자 체크
        setIsAdmin(isAdminEmail(user?.email));
        const h = await getHearts(user.uid);
        setHearts(h);
      } else {
        setPlanId('free');
        setHearts(getLocalHearts());
      }
    };
    loadSub();
  }, [user]);

  // -- Load trial data --------------------------------------------------------
  useEffect(() => {
    if (!user) return;
    getTrialData(user.uid).then(data => {
      if (!data) return;
      setTrialData(data);
      setTrialDaysLeft(trialDaysRemaining(data));
      if (isTrialExpired(data)) setTrialExpired(true);
    }).catch(() => {});
  }, [user?.uid]);

  // 언어 변경 직후: Firestore/메모리에 반영되기 전 stale profile이
  // localStorage의 새 값을 덮어쓰는 버그 방지용 플래그
  const pendingLangSyncRef = useRef<string | null>(null);

  // QA S-5: 언어 모달 Escape 키 닫기 (오버레이 클릭 닫기는 이미 있음).
  useEffect(() => {
    if (!showLangModal) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowLangModal(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [showLangModal]);

  // QA S-5: 언어 모달 수동 오픈 전용. 미확정 유저에게는 전역 LangSetupPrompt가
  // 이미 떠 있으므로, 그 위에 두 번째 모달을 겹쳐 띄우지 않는다. (LangSetupPrompt가
  // 스누즈된 뒤에는 이 모달을 수동으로 열 수 있다.)
  const openLangModal = () => {
    if (user && profile?.langsConfirmed === false && !isLangPromptSnoozed()) return;
    setLangStep('learn');
    setShowLangModal(true);
  };

  const saveLangPrefs = async (learn: string, native: string) => {
    try {
      lpSet('mt_learn_lang', learn);
      lpSet('mt_native_lang', native);
    } catch { /* ignore */ }
    // QA H-2: 명시적 선택 기록 — LangSetupPrompt 프리필/스누즈 판단용
    markLangChosen();
    if (!user) return;
    pendingLangSyncRef.current = learn; // Firestore/메모리 반영 대기 표시
    try {
      // QA H-2: LevelHub에서 언어를 확정해도 langsConfirmed를 true로 저장한다.
      // 안 그러면 LangSetupPrompt가 계속 뜬다.
      await updateUserProfile(user.uid, { learnLang: learn, nativeLang: native, langsConfirmed: true });
      await refreshProfile(); // 메모리상 profile도 최신화 (stale 값으로 덮어쓰기 방지)
      // refreshProfile 후 [profile] effect가 실행되면서 값이 일치 → 플래그는 effect에서 해제
    } catch {
      pendingLangSyncRef.current = null; // 실패 시 플래그 해제
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    setShowUserMenu(false);
    router.push('/login');
  };

  const currentLevel = getCurrentLevel(xp);

  const getLevelProgress = (levelId: string) => {
    const [min, max] = XP_BOUNDS[levelId] || [0, 800];
    const clamped = Math.max(0, Math.min(xp - min, max - min));
    return Math.round((clamped / (max - min)) * 100);
  };
  const isLevelUnlocked = (levelId: string): boolean => {
    if (isAdmin) return true;
    // 2026-11-26: Free 기본 A1·A2 — XP 무관 해금 (기존 회원 포함)
    if (levelId === 'a1' || levelId === 'a2') return true;
    if (xp >= (XP_BOUNDS[levelId]?.[0] ?? 0)) return true;
    // 레벨테스트 배정 결과: 배정 레벨까지는 XP 무관 접근 허용
    if (placementLevel) {
      const ORDER = ['a1','a2','b1','b2','c1','c2'];
      const placedIdx = ORDER.indexOf(placementLevel.toLowerCase());
      const targetIdx = ORDER.indexOf(levelId.toLowerCase());
      if (placedIdx >= 0 && targetIdx >= 0 && targetIdx <= placedIdx) return true;
    }
    return false;
  };
  const isLevelCompleted = (levelId: string) => xp >= (XP_BOUNDS[levelId]?.[1] ?? 0);

  const totalLessonsCount = CURRICULUM.flatMap(l => l.steps.flatMap(s => s.lessons)).length;

  // H3: 다음 미완료 레슨 — 로그인 유저 "이어서 학습하기" 딥링크용
  const nextLesson = (() => {
    for (const level of CURRICULUM)
      for (const step of level.steps)
        for (const lesson of step.lessons)
          if (!completedLessons.has(lesson.id)) return { levelId: level.id, stepId: step.id, lesson };
    return null;
  })();
  const [activeTab] = useState('learn');

  // 레벨 클릭 → 언어가 이미 설정돼 있으면 바로 이동, 없으면 모달
  const handleLevelClick = (levelId: string, unlocked: boolean) => {
    // QA 11-16 D25: 진도 잠금 레벨 클릭 시 조용히 무시하지 말고 해제 방법을
    // 안내 모달로 보여준다 (이전 레벨 완료 또는 무료 배치 테스트로 건너뛰기).
    if (!unlocked) { setLockedLevelId(levelId); return; }
    // 구독 레벨 잠금 체크
    if (!isAdmin && isLevelLocked(levelId, effPlanId, false, placementLevel)) {
      // Free + 테스트 미완료 → 테스트 유도 모달 (선택 보상형). 테스트 후에도 잠김이면 paywall.
      if (effPlanId === 'free' && !placementDone) { setShowPlacementModal(true); return; }
      setPaywallReason('level_locked');
      setShowPaywall(true);
      return;
    }
    // 하트 체크 (Free 유저)
    if (!isAdmin && effPlanId === 'free' && hearts.count === 0) {
      setPaywallReason('no_hearts');
      setShowPaywall(true);
      return;
    }
    const savedLearn  = lpGet('mt_learn_lang');
    const savedNative = lpGet('mt_native_lang');
    const savedTutor  = lpGet('mt_tutor_id') || 't01';
    if (savedLearn && savedNative) {
      router.push(`/lingua/learn/${levelId}?lang=${savedLearn}&subLang=${savedNative}&tutor=${savedTutor}`);
    } else {
      setPendingLevelId(levelId);
      openLangModal();
    }
  };

  // 언어 확정 후 이동
  const handleConfirmLang = async (learn: string, native: string) => {
    // -- 체험 언어 제한 체크 --------------------------------------------------
    if (user && trialData && !isTrialExpired(trialData)) {
      const alreadyAdded = trialData.languages.includes(learn);
      if (!alreadyAdded && trialData.languages.length >= TRIAL_MAX_LANGUAGES) {
        // planId가 premium이면 통과
        if (!isAdmin && effPlanId === 'free') {
          setShowLangModal(false);
          setLangBlockedModal(true);
          return;
        }
      }
      // 언어 추가 기록
      if (!alreadyAdded) {
        await addTrialLanguage(user.uid, learn).catch(() => {});
        setTrialData(prev => prev ? { ...prev, languages: [...prev.languages, learn] } : prev);
      }
    }

    await saveLangPrefs(learn, native);
    setLearnLang(learn);
    setNativeLang(native);
    setShowLangModal(false);
    const savedTutor = lpGet('mt_tutor_id') || 't01';

    if (pendingLevelId) {
      router.push(`/lingua/learn/${pendingLevelId}?lang=${learn}&subLang=${native}&tutor=${savedTutor}`);
      return;
    }
    // placement 자동 팝업 제거 — 상시 배너에서 유도 (선택 보상형)
  };

  const learnLangInfo  = LEARN_LANGUAGES.find(l => l.code === learnLang);
  const nativeLangInfo = UI_LANGUAGES.find(l => l.code === nativeLang);

  return (
    <div style={styles.page}>
      <style suppressHydrationWarning>{`
*{box-sizing:border-box;}
        .mt-nav-tab{padding:6px 10px;border-radius:10px;border:none;background:transparent;font-weight:700;font-size:12px;cursor:pointer;color:#64748B;transition:all .15s;font-family:'Nunito','Noto Sans Arabic','Noto Sans Hebrew','Noto Sans Thai','Noto Sans Devanagari','Noto Sans KR','Noto Sans SC',sans-serif;white-space:nowrap;}
        .mt-nav-tab:hover{color:#38BDF8;}
        .mt-nav-tab.active{background:#EFF6FF;color:#38BDF8;}
        @media(max-width:1024px){
          .mt-desktop-tabs{display:none !important;}
          .mt-hamburger{display:flex !important;}
          .mt-nav-streak-xp{display:none !important;}
        }
        @media(max-width:640px){
          .mt-lingua-nav{padding:0 12px !important;}
          .mt-nav-logo-text,.mt-nav-beta{display:none !important;}
          .mt-nav-upgrade{display:none !important;}
          .mt-stats-wrap{grid-template-columns:repeat(2,minmax(0,1fr)) !important;padding:24px 16px 0 !important;gap:12px !important;}
        }
        .mt-hero-visual{display:none !important;}
        @media(min-width:1025px){
          .mt-hero-visual{display:flex !important;}
          .mt-hamburger{display:none !important;}
          .mt-mobile-menu{display:none !important;}
          .mt-mobile-menu::-webkit-scrollbar{width:4px;}
          .mt-mobile-menu::-webkit-scrollbar-thumb{background:#CBD5E1;border-radius:4px;}
        }
        .mt-modal-overlay{position:fixed;inset:0;background:rgba(0,0,0,0.45);backdrop-filter:blur(4px);z-index:1000;display:flex;align-items:center;justify-content:center;}
      `}</style>

      {/* -- Trial: 만료 모달 -- */}
      {trialExpired && effPlanId === 'free' && !isAdmin && (
        <TrialExpiredModal
          reason="expired"
          onClose={() => router.push('/pricing')}
        />
      )}

      {/* -- Trial: 언어 제한 모달 -- */}
      {langBlockedModal && (
        <TrialExpiredModal
          reason="language_limit"
          onClose={() => setLangBlockedModal(false)}
        />
      )}

      {/* -- Trial: 상단 배너 -- */}
      {!trialExpired && trialData && effPlanId === 'free' && !isAdmin && !trialBannerDismissed && (
        <TrialBanner
          daysLeft={trialDaysLeft}
          onDismiss={() => setTrialBannerDismissed(true)}
        />
      )}

      {/* -- Push 옵트인 카드 (첫 레슨 완료 후 1회) -- */}
      {showPushPrime && user && (
        <div style={{ maxWidth: 1080, margin: '12px auto 0', padding: '0 20px' }}>
          <PushPrimeCard uid={user.uid} onDone={() => setShowPushPrime(false)} />
        </div>
      )}

      {/* -- Placement Test 안내 모달 -- */}
      {showPlacementModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(6px)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 20px' }}
          onClick={() => setShowPlacementModal(false)}>
          <div style={{ background: '#fff', borderRadius: 28, padding: '40px 32px', maxWidth: 460, width: '100%', textAlign: 'center', boxShadow: '0 24px 60px rgba(0,0,0,0.2)', position: 'relative' }}
            onClick={e => e.stopPropagation()}>
            {/* 닫기 버튼 */}
            <button onClick={() => setShowPlacementModal(false)}
              style={{ position: 'absolute', top: 16, right: 16, background: '#F3F4F6', border: 'none', borderRadius: 99, width: 32, height: 32, cursor: 'pointer', fontSize: 16, color: '#6B7280', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Nunito','Noto Sans Arabic','Noto Sans Hebrew','Noto Sans Thai','Noto Sans Devanagari','Noto Sans KR','Noto Sans SC',sans-serif" }}>
              ✕
            </button>
            <div style={{ fontSize: 56, marginBottom: 16 }}>🎯</div>
            <div style={{ fontSize: 22, fontWeight: 900, color: '#0F172A', marginBottom: 10, fontFamily: "'Nunito','Noto Sans Arabic','Noto Sans Hebrew','Noto Sans Thai','Noto Sans Devanagari','Noto Sans KR','Noto Sans SC',sans-serif" }}>
              What's your level?
            </div>
            <div style={{ fontSize: 14, color: '#64748B', lineHeight: 1.7, marginBottom: 28, fontFamily: "'Nunito','Noto Sans Arabic','Noto Sans Hebrew','Noto Sans Thai','Noto Sans Devanagari','Noto Sans KR','Noto Sans SC',sans-serif", fontWeight: 600 }}>
              Take a quick 5-minute placement test so we can put you in the right level. No pressure — it's just to personalize your journey!
            </div>
            {/* 통계 뱃지 */}
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginBottom: 28 }}>
              {[['⚡', '5 min'], ['🎯', 'Auto-place'], ['🆓', 'Free']].map(([icon, label]) => (
                <div key={label} style={{ background: '#F8FAFC', borderRadius: 14, padding: '10px 16px', fontSize: 13, fontWeight: 800, color: '#475569', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, fontFamily: "'Nunito','Noto Sans Arabic','Noto Sans Hebrew','Noto Sans Thai','Noto Sans Devanagari','Noto Sans KR','Noto Sans SC',sans-serif" }}>
                  <span style={{ fontSize: 20 }}>{icon}</span>
                  {label}
                </div>
              ))}
            </div>
            <button
              onClick={() => { setShowPlacementModal(false); router.push(`/lingua/placement?lang=${learnLang}`); }}
              style={{ width: '100%', padding: '15px', borderRadius: 16, border: 'none', background: 'linear-gradient(135deg,#38BDF8,#818CF8)', color: '#fff', fontSize: 16, fontWeight: 900, cursor: 'pointer', fontFamily: "'Nunito','Noto Sans Arabic','Noto Sans Hebrew','Noto Sans Thai','Noto Sans Devanagari','Noto Sans KR','Noto Sans SC',sans-serif", marginBottom: 10 }}>
              Start Placement Test 🚀
            </button>
            <button
              onClick={() => { setShowPlacementModal(false); lpSet('mt_placement_done', 'skip'); }}
              style={{ width: '100%', padding: '12px', borderRadius: 16, border: 'none', background: 'transparent', color: '#94A3B8', fontSize: 13, fontWeight: 700, cursor: 'pointer', fontFamily: "'Nunito','Noto Sans Arabic','Noto Sans Hebrew','Noto Sans Thai','Noto Sans Devanagari','Noto Sans KR','Noto Sans SC',sans-serif" }}>
              Skip for now, start from A1
            </button>
          </div>
        </div>
      )}

      {/* -- QA 11-16 D25: 잠긴 레벨 해제 안내 모달 -- */}
      {lockedLevelId && (() => {
        const lv = CURRICULUM.find(l => l.id === lockedLevelId);
        if (!lv) return null;
        const needXp = XP_BOUNDS[lockedLevelId]?.[0] ?? 0;
        const idx = CURRICULUM.findIndex(l => l.id === lockedLevelId);
        const prev = idx > 0 ? CURRICULUM[idx - 1] : null;
        return (
          <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(6px)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 20px' }}
            onClick={() => setLockedLevelId(null)}>
            <div style={{ background: '#fff', borderRadius: 28, padding: '40px 32px', maxWidth: 460, width: '100%', textAlign: 'center', boxShadow: '0 24px 60px rgba(0,0,0,0.2)', position: 'relative' }}
              onClick={e => e.stopPropagation()}>
              <button onClick={() => setLockedLevelId(null)}
                style={{ position: 'absolute', top: 16, right: 16, background: '#F3F4F6', border: 'none', borderRadius: 99, width: 32, height: 32, cursor: 'pointer', fontSize: 16, color: '#6B7280', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Nunito','Noto Sans Arabic','Noto Sans Hebrew','Noto Sans Thai','Noto Sans Devanagari','Noto Sans KR','Noto Sans SC',sans-serif" }}>
                ✕
              </button>
              <div style={{ fontSize: 56, marginBottom: 16 }}>🔒</div>
              <div style={{ fontSize: 22, fontWeight: 900, color: '#0F172A', marginBottom: 10, fontFamily: "'Nunito','Noto Sans Arabic','Noto Sans Hebrew','Noto Sans Thai','Noto Sans Devanagari','Noto Sans KR','Noto Sans SC',sans-serif" }}>
                {lv.label} is locked
              </div>
              <div style={{ fontSize: 14, color: '#64748B', lineHeight: 1.7, marginBottom: 28, fontFamily: "'Nunito','Noto Sans Arabic','Noto Sans Hebrew','Noto Sans Thai','Noto Sans Devanagari','Noto Sans KR','Noto Sans SC',sans-serif", fontWeight: 600 }}>
                You need {needXp} XP to unlock {lv.label}
                {prev ? ` — complete ${prev.label} first` : ''}, or take the free 5-minute placement test to skip ahead.
              </div>
              <button
                onClick={() => { setLockedLevelId(null); setShowPlacementModal(true); }}
                style={{ width: '100%', padding: '15px', borderRadius: 16, border: 'none', background: 'linear-gradient(135deg,#6366F1,#8B5CF6)', color: '#fff', fontSize: 16, fontWeight: 900, cursor: 'pointer', fontFamily: "'Nunito','Noto Sans Arabic','Noto Sans Hebrew','Noto Sans Thai','Noto Sans Devanagari','Noto Sans KR','Noto Sans SC',sans-serif", marginBottom: 10 }}>
                🎯 Take placement test (free)
              </button>
              <button
                onClick={() => { setLockedLevelId(null); handleLevelClick(currentLevel.id, true); }}
                style={{ width: '100%', padding: '12px', borderRadius: 16, border: 'none', background: 'transparent', color: '#6366F1', fontSize: 13, fontWeight: 800, cursor: 'pointer', fontFamily: "'Nunito','Noto Sans Arabic','Noto Sans Hebrew','Noto Sans Thai','Noto Sans Devanagari','Noto Sans KR','Noto Sans SC',sans-serif" }}>
                Continue {currentLevel.label} →
              </button>
            </div>
          </div>
        );
      })()}

      {/* -- 언어 선택 모달 -- */}
      {showLangModal && (
        <div className="mt-modal-overlay" onClick={() => setShowLangModal(false)}>
          <div style={styles.modal} onClick={e => e.stopPropagation()}>
            <button style={styles.modalClose} onClick={() => setShowLangModal(false)}>✕</button>

            {langStep === 'learn' ? (
              <>
                <div style={styles.modalTitle}>🌐 Choose a Language to Learn</div>
                <div style={styles.modalSub}>Select the language you want to study</div>
                <div style={styles.langGrid}>
                  {LEARN_LANGUAGES.map(lang => {
                    const isSelected = learnLang === lang.code;
                    return (
                      <button
                        key={lang.code}
                        onClick={() => { setLearnLang(lang.code); setLangStep('native'); }}
                        style={{
                          display: 'flex', flexDirection: 'column', alignItems: 'center',
                          textAlign: 'center', padding: '14px 10px', gap: 8,
                          borderRadius: 12, border: `2px solid ${isSelected ? '#38BDF8' : '#E9ECEF'}`,
                          background: isSelected ? '#EFF6FF' : '#fff',
                          cursor: 'pointer', fontFamily: "'Nunito','Noto Sans Arabic','Noto Sans Hebrew','Noto Sans Thai','Noto Sans Devanagari','Noto Sans KR','Noto Sans SC',sans-serif",
                          transition: 'all .15s', position: 'relative',
                        }}
                      >
                        <FlagImg code={lang.code} size={32} />
                        <span style={{ fontSize: 11, fontWeight: 800, color: isSelected ? '#2563EB' : '#0F172A', display: 'block' }}>{lang.label}</span>
                        <span style={{ fontSize: 10, fontWeight: 600, color: '#9CA3AF', display: 'block' }}>{lang.native}</span>
                        {!lang.tts && (
                          <span style={{ fontSize: 9, fontWeight: 700, background: '#FEF3C7', color: '#92400E', borderRadius: 4, padding: '1px 5px' }}>🔇 no voice</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </>
            ) : (
              <>
                {/* -- 모국어 선택 — 완전히 다른 배경/디자인 -- */}
                <div style={{ margin: '-32px -28px 24px', padding: '24px 28px', background: 'linear-gradient(135deg, #0F172A 0%, #1E3A5F 100%)', borderRadius: '24px 24px 0 0' }}>
                  <button
                    onClick={() => setLangStep('learn')}
                    style={{ background: 'rgba(255,255,255,0.15)', border: 'none', borderRadius: 8, padding: '5px 12px', color: '#fff', cursor: 'pointer', fontFamily: "'Nunito','Noto Sans Arabic','Noto Sans Hebrew','Noto Sans Thai','Noto Sans Devanagari','Noto Sans KR','Noto Sans SC',sans-serif", fontWeight: 700, fontSize: 12, marginBottom: 16 }}
                  >← Back</button>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                    <FlagImg code={learnLang} size={36} />
                    <div>
                      <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)', fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase' }}>Learning</div>
                      <div style={{ fontSize: 22, fontWeight: 900, color: '#fff' }}>{learnLangInfo?.label}</div>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                  <div style={{ width: 4, height: 28, borderRadius: 2, background: '#F59E0B' }} />
                  <div>
                    <div style={{ fontSize: 18, fontWeight: 900, color: '#0F172A' }}>What's your native language?</div>
                    <div style={{ fontSize: 12, color: '#64748B', fontWeight: 600 }}>Used for subtitles & translations during lessons</div>
                  </div>
                </div>

                <div style={styles.langGrid}>
                  {UI_LANGUAGES.map(lang => {
                    const isSelected = nativeLang === lang.code;
                    return (
                      <button
                        key={lang.code}
                        onClick={() => handleConfirmLang(learnLang, lang.code)}
                        style={{
                          display: 'flex', flexDirection: 'column', alignItems: 'center',
                          textAlign: 'center', padding: '14px 10px', gap: 8,
                          borderRadius: 12, border: `2px solid ${isSelected ? '#F59E0B' : '#E9ECEF'}`,
                          background: isSelected ? '#FFFBEB' : '#fff',
                          cursor: 'pointer', fontFamily: "'Nunito','Noto Sans Arabic','Noto Sans Hebrew','Noto Sans Thai','Noto Sans Devanagari','Noto Sans KR','Noto Sans SC',sans-serif",
                          transition: 'all .15s',
                        }}
                      >
                        <FlagImg code={lang.code} size={32} />
                        <span style={{ fontSize: 11, fontWeight: 800, color: isSelected ? '#B45309' : '#0F172A', display: 'block' }}>{lang.label}</span>
                        <span style={{ fontSize: 10, fontWeight: 600, color: '#9CA3AF', display: 'block' }}>{lang.native}</span>
                      </button>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* -- NAV -- */}
      <nav className="mt-lingua-nav" style={styles.nav}>
        <div style={styles.navLogo} onClick={() => router.push('/')}>
          <div style={styles.navLogoIcon}><img src="/logo.png" alt={brand.name} style={{ width: 36, height: 36, borderRadius: 12 }} /></div>
          <span className="mt-nav-logo-text" style={styles.navLogoText}>{brand.name}</span>
          <span className="mt-nav-beta" style={styles.navBeta}>BETA</span>
        </div>
        {/* Desktop tabs — 학습 코어 4개 + 더보기 드롭다운 */}
        <div className="mt-desktop-tabs" style={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          {([
            { label: '📚 Learn',     action: () => router.push('/lingua') },
            { label: '🎭 Roleplay',  action: () => router.push('/lingua/roleplay') },
            { label: '🔁 Review',    action: () => router.push('/lingua/review') },
            { label: '🧭 AI Coach',  action: () => router.push('/lingua/coach') },
            { label: '📺 Watch',     action: () => router.push('/watch') },
          ]).map(({ label, action }, i) => (
            <button key={label} className={`mt-nav-tab${i === 0 ? ' active' : ''}`}
              onClick={action}>{label}</button>
          ))}
          <div style={{ position: 'relative' }}>
            <button className="mt-nav-tab" onClick={() => setShowMoreMenu(m => !m)}>⋯ More ▾</button>
            {showMoreMenu && (
              <div style={{ position: 'absolute', top: 42, left: 0, background: '#fff', borderRadius: 14, boxShadow: '0 8px 32px rgba(0,0,0,0.12)', border: '1px solid #F1F5F9', minWidth: 196, zIndex: 300, overflow: 'hidden', padding: 6 }}>
                {([
                  { section: 'YOUR PROGRESS' },
                  { emoji: '📊', label: 'Dashboard',      action: () => router.push('/lingua/dashboard') },
                  { emoji: '🏆', label: 'League',         action: () => router.push('/lingua/league') },
                  { emoji: '🎯', label: 'Placement Test', action: () => router.push(`/lingua/placement?lang=${learnLang}`) },
                  { section: 'PRACTICE' },
                  { emoji: '🎮', label: 'Word Games',     action: () => router.push('/lingua/games') },
                  { emoji: '📖', label: 'Grammar',        action: () => router.push('/lingua/grammar') },
                  { emoji: '🏛️', label: 'Agora',         action: () => router.push('/lingua/agora') },
                  { section: 'LAB' },
                  { emoji: '✨', label: 'Discover',       action: () => router.push('/lingua/discover') },
                  { emoji: '🌟', label: 'Dream Studio',   action: () => router.push('/lingua/dream') },
                  { section: 'MORE' },
                  { emoji: '📚', label: 'Word Bank',      action: () => router.push('/lingua/words') },
                  { emoji: '👩‍🏫', label: 'Tutors',        action: () => router.push('/lingua/tutors') },
                  { emoji: '👋', label: 'Our Story',     action: () => router.push('/about') },
                ] as Array<{ section?: string; emoji?: string; label?: string; action?: () => void }>).map((item, idx) => (
                  item.section ? (
                    <div key={`sec-${idx}`} style={{ fontSize: 10, fontWeight: 800, color: '#94A3B8', letterSpacing: 1.2, padding: '8px 12px 2px' }}>
                      {item.section}
                    </div>
                  ) : (
                    <button key={item.label}
                      onClick={() => { item.action!(); setShowMoreMenu(false); }}
                      onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = '#F8FAFC'; }}
                      onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = 'none'; }}
                      style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', background: 'none', border: 'none', borderRadius: 10, cursor: 'pointer', fontSize: 13, fontWeight: 700, color: '#374151', textAlign: 'left', fontFamily: "'Nunito','Noto Sans Arabic','Noto Sans Hebrew','Noto Sans Thai','Noto Sans Devanagari','Noto Sans KR','Noto Sans SC',sans-serif" }}>
                      <span style={{ fontSize: 16 }}>{item.emoji}</span>{item.label}
                    </button>
                  )
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Mobile hamburger — visible only on mobile */}
        <button
          className="mt-hamburger"
          onClick={() => setShowMobileMenu(m => !m)}
          style={{ flexDirection: 'column', justifyContent: 'center', gap: 5, background: 'none',
            border: 'none', cursor: 'pointer', padding: 8, display: 'none' }}>
          <span style={{ display: 'block', width: 22, height: 2.5, background: '#64748B', borderRadius: 2 }} />
          <span style={{ display: 'block', width: 22, height: 2.5, background: '#64748B', borderRadius: 2 }} />
          <span style={{ display: 'block', width: 22, height: 2.5, background: '#64748B', borderRadius: 2 }} />
        </button>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          {/* 현재 언어 표시 + 변경 버튼 */}
          <button style={styles.langPill} onClick={() => { setPendingLevelId(null); openLangModal(); }}>
            <span>{learnLang ? <FlagImg code={learnLang} size={20} /> : '🌐'}</span>
            <span style={{ fontWeight: 800, fontSize: 12, color: '#2563EB' }}>{learnLangInfo?.label ?? 'English'}</span>
            <span style={{ fontSize: 10, color: '#9CA3AF' }}>▾</span>
          </button>
          {/* D18 (11-16 guest QA): streak/XP pills are account progress — hide
              them for guests instead of showing 0-day streak / 0 XP. */}
          {user && (<>
          <div className="mt-nav-streak-xp" style={styles.navStreak}><span>🔥</span><span style={{ fontWeight: 800, color: '#EA580C', fontSize: 13 }}>{streak} {streak === 1 ? 'day' : 'days'}</span></div>
          <div className="mt-nav-streak-xp" style={{...styles.navStreak, background:'#EFF6FF'}} title="Streak Freeze — protects your streak when you miss a day. +1 every 7-day streak (max 5)"><span>🧊</span><span style={{ fontWeight: 800, color: '#2563EB', fontSize: 13 }}>{freezes}</span></div>
          <div className="mt-nav-streak-xp" style={styles.navXp}><span>⭐</span><span style={{ fontWeight: 800, color: '#2563EB', fontSize: 13 }}>{xp} XP</span></div>
          </>)}
          {/* 하트바 + Upgrade — auth 로딩 완료 후에만 표시 */}
          {!authLoading && effPlanId === 'free' && !isAdmin && user && (
            <button className="mt-nav-upgrade" onClick={() => router.push('/pricing')}
              style={{ padding:'6px 14px', borderRadius:20, border:'none', background:'linear-gradient(135deg,#F59E0B,#F97316)', color:'#fff', fontSize:11, fontWeight:900, cursor:'pointer', fontFamily:"'Nunito','Noto Sans Arabic','Noto Sans Hebrew','Noto Sans Thai','Noto Sans Devanagari','Noto Sans KR','Noto Sans SC',sans-serif", letterSpacing:0.3 }}>
              ⭐ Upgrade
            </button>
          )}

          {/* -- User Avatar / Login -- */}
          {user ? (
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => setShowUserMenu(m => !m)}
                style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#F1F5F9', border: 'none', borderRadius: 20, padding: '5px 10px 5px 5px', cursor: 'pointer' }}
              >
                {user.photoURL
                  ? <img loading="lazy" src={user.photoURL} alt="" style={{ width: 28, height: 28, borderRadius: '50%', objectFit: 'cover' }} />
                  : <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'linear-gradient(135deg,#6366F1,#8B5CF6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 800, color: '#fff' }}>
                      {(profile?.displayName || user.displayName || user.email || 'U')[0].toUpperCase()}
                    </div>
                }
                <span style={{ fontSize: 12, fontWeight: 700, color: '#374151', maxWidth: 80, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {profile?.displayName || user.displayName || user.email?.split('@')[0]}
                </span>
              </button>
              {showUserMenu && (
                <div style={{ position: 'absolute', right: 0, top: 40, background: '#fff', borderRadius: 14, boxShadow: '0 8px 32px rgba(0,0,0,0.12)', border: '1px solid #F1F5F9', minWidth: 160, zIndex: 300, overflow: 'hidden' }}>
                  <div style={{ padding: '12px 16px', borderBottom: '1px solid #F1F5F9' }}>
                    <div style={{ fontSize: 12, fontWeight: 800, color: '#0F172A' }}>{profile?.displayName || user.displayName || 'Learner'}</div>
                    <div style={{ fontSize: 11, color: '#94A3B8' }}>{user.email}</div>
                  </div>
                  <button onClick={() => { router.push('/lingua/dashboard'); setShowUserMenu(false); }}
                    style={{ width: '100%', padding: '11px 16px', background: 'none', border: 'none', textAlign: 'left', fontSize: 13, fontWeight: 700, color: '#374151', cursor: 'pointer', fontFamily: "'Nunito','Noto Sans Arabic','Noto Sans Hebrew','Noto Sans Thai','Noto Sans Devanagari','Noto Sans KR','Noto Sans SC',sans-serif" }}>
                    📊 Dashboard
                  </button>
                  <button onClick={() => { router.push('/profile'); setShowUserMenu(false); }}
                    style={{ width: '100%', padding: '11px 16px', background: 'none', border: 'none', textAlign: 'left', fontSize: 13, fontWeight: 700, color: '#374151', cursor: 'pointer', fontFamily: "'Nunito','Noto Sans Arabic','Noto Sans Hebrew','Noto Sans Thai','Noto Sans Devanagari','Noto Sans KR','Noto Sans SC',sans-serif" }}>
                    ✏️ Edit Profile
                  </button>
                  <button onClick={handleSignOut}
                    style={{ width: '100%', padding: '11px 16px', background: 'none', border: 'none', textAlign: 'left', fontSize: 13, fontWeight: 700, color: '#EF4444', cursor: 'pointer', fontFamily: "'Nunito','Noto Sans Arabic','Noto Sans Hebrew','Noto Sans Thai','Noto Sans Devanagari','Noto Sans KR','Noto Sans SC',sans-serif" }}>
                    🚪 Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : authLoading ? (
            // auth 로딩 중 — 빈 박스 대신 아바타 자리표시 (H-12: 빈 자리로
            // 보이면 프로필 버튼이 사라진 것처럼 보인다)
            <div style={{ width: 72, height: 28, borderRadius: 20, background: '#F1F5F9', display: 'flex', alignItems: 'center', gap: 6, padding: '0 10px 0 5px' }}>
              <div style={{ width: 22, height: 22, borderRadius: '50%', background: '#E2E8F0' }} />
              <div style={{ width: 26, height: 8, borderRadius: 4, background: '#E2E8F0' }} />
            </div>
          ) : (
            <button onClick={() => router.push('/login')}
              style={{ padding: '7px 16px', borderRadius: 20, border: 'none', background: 'linear-gradient(135deg,#6366F1,#8B5CF6)', color: '#fff', fontSize: 12, fontWeight: 800, cursor: 'pointer', fontFamily: "'Nunito','Noto Sans Arabic','Noto Sans Hebrew','Noto Sans Thai','Noto Sans Devanagari','Noto Sans KR','Noto Sans SC',sans-serif" }}>
              Sign In
            </button>
          )}
        </div>
      </nav>

      {/* -- Streak Freeze 사용 알림 배너 -- */}
      {(() => {
        // UTC 기준 — lastFreezeUsedAt은 recordActivity에서 UTC 날짜로 기록됨
        const todayStr = new Date().toISOString().slice(0, 10);
        if (!profile || profile.lastFreezeUsedAt !== todayStr || freezeBannerDismissed) return null;
        return (
          <div style={{
            display:'flex',alignItems:'center',justifyContent:'center',gap:8,
            background:'linear-gradient(135deg,#EFF6FF,#DBEAFE)',
            borderBottom:'1px solid #BFDBFE',padding:'8px 16px',
            fontSize:12,fontWeight:700,color:'#1D4ED8',fontFamily:"'Nunito','Noto Sans Arabic','Noto Sans Hebrew','Noto Sans Thai','Noto Sans Devanagari','Noto Sans KR','Noto Sans SC',sans-serif",
          }}>
            <span>🧊 Streak Freeze filled yesterday's gap and kept your {streak}-day streak alive! ({freezes} left · +1 every 7 days)</span>
            <button onClick={()=>setFreezeBannerDismissed(true)}
              style={{background:'none',border:'none',color:'#60A5FA',fontWeight:800,cursor:'pointer',fontSize:12}}>✕</button>
          </div>
        );
      })()}

      {/* -- Mobile Menu Dropdown -- */}
      {showMobileMenu && (
        <div className="mt-mobile-menu" style={{
          position: 'fixed', top: 62, left: 0, right: 0, zIndex: 199,
          background: '#fff', borderBottom: '1px solid #F1F5F9',
          boxShadow: '0 8px 24px rgba(0,0,0,0.08)', padding: '8px 0',
          maxHeight: 'calc(100dvh - 70px)', overflowY: 'auto',
          WebkitOverflowScrolling: 'touch',
        }}>
          {/* 언어 + 스트릭 + XP 요약 */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 20px',
            borderBottom: '1px solid #F8FAFC', marginBottom: 4 }}>
            <button style={styles.langPill} onClick={() => { setPendingLevelId(null); openLangModal(); setShowMobileMenu(false); }}>
              <span>{learnLang ? <FlagImg code={learnLang} size={18} /> : '🌐'}</span>
              <span style={{ fontWeight: 800, fontSize: 12, color: '#2563EB' }}>{learnLangInfo?.label ?? 'English'}</span>
              <span style={{ fontSize: 10, color: '#9CA3AF' }}>▾</span>
            </button>
            {/* D18: guest mobile menu — hide the 0 streak / 0 XP pills. */}
            {user && (<>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, background: '#FFF7ED',
              padding: '5px 10px', borderRadius: 16, fontSize: 13, fontWeight: 800, color: '#EA580C' }}>
              🔥 {streak}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, background: '#EFF6FF',
              padding: '5px 10px', borderRadius: 16, fontSize: 13, fontWeight: 800, color: '#2563EB' }}>
              ⭐ {xp}
            </div>
            </>)}
          </div>

          {/* 학습 코어 4개는 메인 화면 탭에 이미 있어 햄버거에서 제거 (2026-09-26) */}
          <div style={{ padding: '10px 24px 2px', fontSize: 11, fontWeight: 800, color: '#94A3B8', letterSpacing: 1.5 }}>
            YOUR PROGRESS
          </div>
          {(([
            { emoji: '📊', label: 'Dashboard',      action: () => router.push('/lingua/dashboard') },
            { emoji: '🏆', label: 'League',         action: () => router.push('/lingua/league') },
            { emoji: '🎯', label: 'Placement Test', action: () => router.push(`/lingua/placement?lang=${learnLang}`) },
            { header: 'PRACTICE' },
            { emoji: '🎮', label: 'Word Games',     action: () => router.push('/lingua/games') },
            { emoji: '📖', label: 'Grammar',        action: () => router.push('/lingua/grammar') },
            { emoji: '🏛️', label: 'Agora',         action: () => router.push('/lingua/agora') },
            { header: 'LAB' },
            { emoji: '✨', label: 'Discover',       action: () => router.push('/lingua/discover') },
            { emoji: '🌟', label: 'Dream Studio',   action: () => router.push('/lingua/dream') },
            { emoji: '📺', label: 'Text Adventure', action: () => router.push('/watch') },
            { header: 'MORE' },
            { emoji: '📚', label: 'Word Bank',      action: () => router.push('/lingua/words') },
            { emoji: '👩‍🏫', label: 'Tutors',       action: () => router.push('/lingua/tutors') },
            { emoji: '👋', label: 'Our Story',    action: () => router.push('/about') },
            { emoji: '🌐', label: 'Languages',      action: () => { setPendingLevelId(null); openLangModal(); setShowMobileMenu(false); } },
          ]) as Array<{ header?: string; emoji?: string; label?: string; action?: () => void }>).map((item, idx) => (
            item.header ? (
              <div key={`mh-${idx}`} style={{ padding: '10px 24px 2px', fontSize: 11, fontWeight: 800, color: '#94A3B8', letterSpacing: 1.5 }}>
                {item.header}
              </div>
            ) : (
            <button key={item.label}
              onClick={() => { item.action!(); setShowMobileMenu(false); }}
              style={{ width: '100%', padding: '13px 24px', background: 'none', border: 'none',
                textAlign: 'left', cursor: 'pointer', fontFamily: "'Nunito','Noto Sans Arabic','Noto Sans Hebrew','Noto Sans Thai','Noto Sans Devanagari','Noto Sans KR','Noto Sans SC',sans-serif",
                fontWeight: 700, fontSize: 15, color: '#1E293B',
                display: 'flex', alignItems: 'center', gap: 14,
                borderBottom: '1px solid #F8FAFC' }}>
              <span style={{ fontSize: 20, width: 28, textAlign: 'center' }}>{item.emoji}</span>
              {item.label}
            </button>
            )
          ))}

          {/* 프리미엄 업그레이드 */}
          {!authLoading && effPlanId === 'free' && !isAdmin && user && (
            <div style={{ padding: '12px 20px' }}>
              <button onClick={() => { router.push('/pricing'); setShowMobileMenu(false); }}
                style={{ width: '100%', padding: '13px', borderRadius: 14, border: 'none',
                  background: 'linear-gradient(135deg,#F59E0B,#F97316)', color: '#fff',
                  fontWeight: 900, fontSize: 14, cursor: 'pointer', fontFamily: "'Nunito','Noto Sans Arabic','Noto Sans Hebrew','Noto Sans Thai','Noto Sans Devanagari','Noto Sans KR','Noto Sans SC',sans-serif" }}>
                ⭐ Upgrade to Premium
              </button>
            </div>
          )}
        </div>
      )}

      {/* Mobile menu backdrop */}
      {showMobileMenu && (
        <div className="mt-mobile-menu"
          onClick={() => setShowMobileMenu(false)}
          style={{ position: 'fixed', inset: 0, zIndex: 198, background: 'rgba(0,0,0,0.3)', top: 62 }} />
      )}

      {/* Toast */}
      {toast && (
        <div style={{ position: 'fixed', bottom: 32, left: '50%', transform: 'translateX(-50%)', background: '#1E293B', color: '#F8FAFC', padding: '12px 24px', borderRadius: 14, fontSize: 13, fontWeight: 700, zIndex: 999, boxShadow: '0 4px 24px rgba(0,0,0,0.18)', animation: 'fadeIn .2s ease' }}>
          {toast}
        </div>
      )}

      {/* Paywall Modal */}
      {showPaywall && (
        <PaywallModal
          reason={paywallReason}
          onClose={() => setShowPaywall(false)}
        />
      )}

      {/* -- Hero Banner -- */}
      <div style={styles.heroBanner}>
        <div style={styles.heroBubble1} /><div style={styles.heroBubble2} />
        <div style={styles.heroInner}>
          {!authLoading && user ? (
            /* H3: 로그인 유저 — 학습 대시보드형 히어로 */
            <>
              <div style={styles.heroBadgeRow}>
                <div style={styles.heroBadge52}>🔥 {streak}-day streak</div>
                {freezes > 0 && <div style={styles.heroBadge52}>🧊 {freezes} freezes</div>}
                <div style={styles.heroBadge52}>⭐ {xp} XP</div>
              </div>
              <h1 style={styles.heroTitle}>
                {streak > 0 ? `🔥 Day ${streak} — keep it going today?` : 'Start your first lesson today?'}
              </h1>
              <p style={styles.heroDesc}>
                {nextLesson
                  ? <>Next up: <strong>{nextLesson.lesson.title}</strong> (+{nextLesson.lesson.xp} XP)<br />Today's goal — finish 1 lesson</>
                  : <>All lessons complete! 🎉 Sharpen up with review or AI roleplay.<br />Today's goal — finish 1 lesson</>}
              </p>
              {/* B-11: 기존 유저 1회성 학습 목적 선택 배너 */}
              {purposeBannerOpen && (
                <div style={{ marginTop: 16, background: 'rgba(255,255,255,0.14)',
                  border: '1px solid rgba(255,255,255,0.35)', borderRadius: 16,
                  padding: '14px 18px', maxWidth: 520, backdropFilter: 'blur(6px)',
                  position: 'relative' }}>
                  <button onClick={dismissPurposeBanner} aria-label="Dismiss"
                    style={{ position: 'absolute', top: 8, right: 10, background: 'none',
                      border: 'none', color: 'rgba(255,255,255,0.7)', fontSize: 16, cursor: 'pointer' }}>✕</button>
                  <div style={{ fontSize: 14, fontWeight: 800, color: '#fff', marginBottom: 10 }}>
                    🎯 What's your learning goal? Your AI tutor will adapt.
                  </div>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {PURPOSE_OPTIONS.map(opt => (
                      <button key={opt.id} onClick={() => chooseBannerPurpose(opt.id)}
                        style={{ border: '1px solid rgba(255,255,255,0.45)', borderRadius: 99,
                          background: 'rgba(255,255,255,0.12)', color: '#fff',
                          padding: '7px 14px', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
                        {opt.emoji} {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <div style={styles.heroBtnRow}>
                {nextLesson ? (
                  <button style={{ ...styles.heroBtn1, fontSize: 16, padding: '15px 36px' }}
                    onClick={() => router.push(`/lingua/learn/${nextLesson.levelId}/${nextLesson.stepId}/${nextLesson.lesson.id}?lang=${learnLang}&subLang=${nativeLang}`)}>
                    ▶ Continue learning
                  </button>
                ) : (
                  <button style={{ ...styles.heroBtn1, fontSize: 16, padding: '15px 36px' }}
                    onClick={() => router.push('/lingua/review')}>
                    🔁 Review
                  </button>
                )}
                <button style={styles.heroBtn2} onClick={() => router.push('/lingua/roleplay')}>
                  🎭 AI Roleplay
                </button>
              </div>
            </>
          ) : (
            /* 비로그인 — 마케팅 히어로 (H1 체험 버튼 + 포지셔닝) */
            <>
              <div style={styles.heroBadgeRow}>
                <div style={styles.heroBadge52}>🌐 94 Languages</div>
                <div style={{ ...styles.heroBadgeTutors, cursor: 'pointer' }} onClick={() => setShowPlacementModal(true)}>
                  <span style={{ fontSize: 15 }}>🎯</span>
                  <span>Take <strong>Placement</strong> Test</span>
                  <span style={styles.newTag}>FREE</span>
                </div>
              </div>
              <h1 style={styles.heroTitle}>{reelHero ? reelHero.headline : (<>Speak 94 languages<br />with 50 AI tutors</>)}</h1>
              <p style={styles.heroDesc}>{reelHero ? reelHero.desc : (<>Stop matching words. Start real conversations.<br />Our AI tutors get total beginners talking in under 10 minutes.</>)}</p>
              <div style={styles.heroBtnRow}>
                {/* E-2: 1분 무료 대화 체험 CTA 최상단 — /lingua/microtalk */}
                {/* PR #110: ?r= 태그 유입 시 체험 CTA 1개만 남김 (가입/테스트 버튼 숨김, 선체험 후가입) → 체험 섹션으로 스크롤 */}
                <button style={{ ...styles.heroBtn1, fontSize: 16, padding: '15px 36px' }}
                  onClick={() => {
                    if (reelHero) { logReelCta('trial-primary'); scrollToTrial(); }
                    else { logReelCta('starter'); router.push(FIRST_LESSON_PATH); }
                  }}>
                  {reelHero ? reelHero.cta : '🚀 Start Learning Free'}
                </button>
                {!reelHero && (
                  <>
                    <button style={{ ...styles.heroBtn2, fontSize: 14, padding: '11px 22px' }} onClick={() => { logReelCta('microtalk'); router.push('/lingua/microtalk'); }}>
                      💬 Talk to AI now
                    </button>
                    <button style={styles.heroBtn2} onClick={() => { logReelCta('placement'); setPendingLevelId(null); openLangModal(); }}>
                      🎯 Free Placement Test
                    </button>
                  </>
                )}
              </div>
              {/* Positioning: competing AI tutors 대비 */}
              <div style={{ marginTop: 20, display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(255,255,255,0.16)', border: '1px solid rgba(255,255,255,0.35)', borderRadius: 99, padding: '8px 18px', fontSize: 12.5, fontWeight: 700, color: '#fff', backdropFilter: 'blur(6px)' }}>
                <span>💬</span>
                <span>Other AI tutors charge up to <strong>&nbsp;$30/mo</strong> for AI conversation — {brand.name} starts at <strong>&nbsp;$0</strong></span>
              </div>
            </>
          )}
        </div>
        {/* D8 (11-16 guest QA): hero right side was 55–60% empty — fill it with
            existing tutor thumbnails (no new art). Desktop only (.mt-hero-visual). */}
        <div className="mt-hero-visual" style={{ position: 'absolute', right: 44, top: '50%', transform: 'translateY(-50%)', zIndex: 1, flexDirection: 'column', alignItems: 'center', gap: 12 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 132px)', gap: 12 }}>
            {([
              ['/images/t01.jpg', 'Alexis'],
              ['/images/t02.jpg', 'Myra'],
              ['/images/t03.jpg', 'Alyssa'],
              ['/images/t04.jpg', 'Aubrey'],
            ] as [string, string][]).map(([src, name]) => (
              <div key={src} style={{ position: 'relative' }}>
                <img src={src} alt={`AI tutor ${name}`} style={{ width: 132, height: 132, objectFit: 'cover', borderRadius: 20, border: '3px solid rgba(255,255,255,0.85)', boxShadow: '0 8px 24px rgba(0,0,0,0.25)', display: 'block' }} />
                <span style={{ position: 'absolute', left: 8, bottom: 8, background: 'rgba(15,23,42,0.75)', color: '#fff', fontSize: 11, fontWeight: 800, padding: '3px 10px', borderRadius: 99 }}>{name}</span>
              </div>
            ))}
          </div>
          <div style={{ background: 'rgba(255,255,255,0.18)', border: '1px solid rgba(255,255,255,0.35)', borderRadius: 99, padding: '7px 16px', fontSize: 12, fontWeight: 800, color: '#fff', backdropFilter: 'blur(6px)' }}>
            👩‍🏫 Meet your AI tutors
          </div>
        </div>
      </div>

      {/* -- Series cards: Konglish ER + Jikyeok (2026-11-13, Jay) — replaces the Text Adventure card. TA ep3 is on hold (Konglish focus); TA stays on /watch. -- */}
      <div style={{ maxWidth: 1080, margin: '24px auto 0', padding: '0 24px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div
          onClick={() => router.push('/watch?tab=konglish')}
          style={{
            display: 'flex', alignItems: 'center', gap: 16, cursor: 'pointer',
            background: 'linear-gradient(135deg,#EEF2FF,#FDF2F8)',
            border: '1.5px solid #C7D2FE', borderRadius: 20, padding: '18px 22px',
            boxShadow: '0 2px 12px rgba(99,102,241,0.10)',
          }}
        >
          <div style={{ fontSize: 34, lineHeight: 1 }}>🚑</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 15, fontWeight: 900, color: '#0F172A', lineHeight: 1.4 }}>
              English ER
            </div>
            <div style={{ fontSize: 13, fontWeight: 600, color: '#64748B', lineHeight: 1.5, marginTop: 2 }}>
              One common mistake, fixed in 40 seconds. New episodes every day in 17 languages.
            </div>
          </div>
          <div style={{
            flexShrink: 0, background: 'linear-gradient(135deg,#6366F1,#8B5CF6)', color: '#fff',
            fontSize: 13, fontWeight: 900, borderRadius: 99, padding: '10px 18px', whiteSpace: 'nowrap',
          }}>
            ▶ Watch now
          </div>
        </div>
        <div
          onClick={() => window.open('https://www.youtube.com/@Muntalk_official/shorts', '_blank', 'noopener,noreferrer')}
          style={{
            display: 'flex', alignItems: 'center', gap: 16, cursor: 'pointer',
            background: 'linear-gradient(135deg,#EEF2FF,#FDF2F8)',
            border: '1.5px solid #C7D2FE', borderRadius: 20, padding: '18px 22px',
            boxShadow: '0 2px 12px rgba(99,102,241,0.10)',
          }}
        >
          <div style={{ fontSize: 34, lineHeight: 1 }}>😅</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 15, fontWeight: 900, color: '#0F172A', lineHeight: 1.4 }}>
              Lost in literal translation?
            </div>
            <div style={{ fontSize: 13, fontWeight: 600, color: '#64748B', lineHeight: 1.5, marginTop: 2 }}>
              &quot;I hung out with my friends&quot; doesn&apos;t mean hanging anything. Learn the real English behind the awkward translation.
            </div>
          </div>
          <div style={{
            flexShrink: 0, background: 'linear-gradient(135deg,#6366F1,#8B5CF6)', color: '#fff',
            fontSize: 13, fontWeight: 900, borderRadius: 99, padding: '10px 18px', whiteSpace: 'nowrap',
          }}>
            ▶ Watch now
          </div>
        </div>
      </div>

      {/* -- Placement nudge 배너: 테스트 미완료 로그인 유저용 상시 유도 (선택 보상형) -- */}
      {/* 게스트는 히어로에 placement CTA가 이미 있어 제외 */}
      {!authLoading && user && !placementDone && !nudgeDismissed && (
        <div style={{ maxWidth: 900, margin: '0 auto', padding: '18px 24px 0', width: '100%' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12,
            background: 'linear-gradient(135deg,#EEF2FF,#F5F3FF)',
            border: '2px solid #DDD6FE', borderRadius: 18, padding: '14px 18px',
            position: 'relative' }}>
            <div style={{ fontSize: 28 }}>📊</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 14, fontWeight: 900, color: '#0F172A',
                fontFamily: "'Nunito','Noto Sans Arabic','Noto Sans Hebrew','Noto Sans Thai','Noto Sans Devanagari','Noto Sans KR','Noto Sans SC',sans-serif" }}>
                Know your level already?
              </div>
              <div style={{ fontSize: 12.5, color: '#64748B', fontWeight: 600,
                fontFamily: "'Nunito','Noto Sans Arabic','Noto Sans Hebrew','Noto Sans Thai','Noto Sans Devanagari','Noto Sans KR','Noto Sans SC',sans-serif" }}>
                Take the quick placement test to unlock lessons up to your level — free.
              </div>
            </div>
            <button onClick={() => router.push(`/lingua/placement?lang=${learnLang}`)}
              style={{ border: 'none', borderRadius: 99, cursor: 'pointer', padding: '10px 22px',
                fontSize: 14, fontWeight: 800, color: '#fff', whiteSpace: 'nowrap',
                background: 'linear-gradient(135deg,#6366F1,#8B5CF6)',
                boxShadow: '0 4px 14px rgba(99,102,241,0.35)',
                fontFamily: "'Nunito','Noto Sans Arabic','Noto Sans Hebrew','Noto Sans Thai','Noto Sans Devanagari','Noto Sans KR','Noto Sans SC',sans-serif" }}>
              Take the test →
            </button>
            <button aria-label="Dismiss"
              onClick={() => { try { sessionStorage.setItem('mt_placement_nudge_off', '1'); } catch { /* noop */ } setNudgeDismissed(true); }}
              style={{ position: 'absolute', top: 6, right: 8, background: 'none', border: 'none',
                color: '#94A3B8', fontSize: 14, cursor: 'pointer', fontWeight: 800 }}>
              ✕
            </button>
          </div>
        </div>
      )}

      {/* -- 30초 첫 문장 말하기 와우 체험 (게스트 전용, 히어로 하단) -- */}
      {/* PR #110: ?trial=1 / 히어로 CTA에서 스크롤 대상으로 사용 + 펄스 강조 */}
      {!authLoading && !user && (
        <div ref={trialRef} id="trial-first-phrase" style={trialHighlight ? {
          borderRadius: 24,
          animation: 'mt-trial-pulse 1.3s ease-out 2',
        } : undefined}>
          <style>{`@keyframes mt-trial-pulse { 0% { box-shadow: 0 0 0 0 rgba(99,102,241,0.55); } 70% { box-shadow: 0 0 0 18px rgba(99,102,241,0); } 100% { box-shadow: 0 0 0 0 rgba(99,102,241,0); } }`}</style>
          <WowFirstPhrase />
        </div>
      )}

      {/* -- Micro-Talk card (Phase 2-1 Track 2-B) -- */}
      {!authLoading && (
        <div style={{ maxWidth: 900, margin: '0 auto', padding: '26px 24px 0', width: '100%' }}>
          <div style={styles.mtCard}>
            <div style={styles.mtHead}>
              <div>
                <div style={styles.mtTitle}>⚡ Micro-Talk <span style={styles.mtSec}>· 3 minutes</span></div>
                <div style={styles.mtDesc}>One quick chat with your AI tutor — no pressure, just talking.</div>
              </div>
              <button style={styles.mtStart} onClick={() => router.push('/lingua/microtalk')}>
                🎤 Start 3-min talk
              </button>
            </div>
            <div style={styles.mtChips}>
              {PURPOSE_OPTIONS.map(opt => (
                <button key={opt.id}
                  onClick={() => router.push(`/lingua/microtalk?topic=${opt.id}`)}
                  style={{ ...styles.mtChip, ...(opt.id === mtActivePurpose ? styles.mtChipActive : {}) }}>
                  {opt.emoji} {opt.label}
                </button>
              ))}
            </div>
            {!user && (
              <div style={styles.mtGuest}>🎁 {mtGuestLeft} free talk{mtGuestLeft === 1 ? '' : 's'} left today · no sign-up needed</div>
            )}
          </div>
        </div>
      )}

      {/* -- Muntuz cross-promo (2026-11-25, Jay): logged-in MunTalk users only, never on the muntuz.com host -- */}
      {!authLoading && user && onMuntalkHost && (
        <div style={{ maxWidth: 900, margin: '0 auto', padding: '16px 24px 0', width: '100%' }}>
          <div style={{ ...styles.mtCard, background: 'linear-gradient(135deg,#0C4A6E 0%,#1D4ED8 60%,#2563EB 100%)' }}>
            <div style={{ ...styles.mtHead, marginBottom: 0 }}>
              <div>
                <div style={styles.mtTitle}>Chat with AI friends</div>
                <div style={styles.mtDesc}>Practice any language with {aiPartnerCount} AI partners on Muntuz — free, same login.</div>
              </div>
              <a href={MUNTUZ_CARD_URL} style={{ ...styles.mtStart, textDecoration: 'none', display: 'inline-block' }}>
                Open Muntuz
              </a>
            </div>
          </div>
        </div>
      )}

      {/* -- Alphabet card: 비라틴 문자 학습 언어일 때만 표시 -- */}
      {!authLoading && isNonLatinLang(learnLang) && (
        <div style={{ maxWidth: 900, margin: '0 auto', padding: '26px 24px 0', width: '100%' }}>
          <div style={styles.mtCard}>
            <div style={styles.mtHead}>
              <div>
                <div style={styles.mtTitle}>🔤 Alphabet <span style={styles.mtSec}>· Pre-A1</span></div>
                <div style={styles.mtDesc}>Master the writing system first — tap any letter to hear it.</div>
              </div>
              <button style={styles.mtStart} onClick={() => router.push(`/lingua/alphabet?lang=${learnLang}`)}>
                🔤 Learn letters
              </button>
            </div>
          </div>
        </div>
      )}

      {/* -- Trust strip (logged-out): Beta 정체성을 살린 참여형 문구 (H4) -- */}
      {!authLoading && !user && (
        <div style={styles.trustStrip}>
          {([
            ['🌱', 'Growing with our beta testers'],
            ['🎤', 'Try 3-min speaking, no sign-up'],
            ['💬', 'Real AI conversation, free to try'],
          ] as [string, string][]).map(([icon, label]) => (
            <div key={label} style={styles.trustItem}>
              <span style={{ fontSize: 17 }}>{icon}</span>
              <span>{label}</span>
            </div>
          ))}
        </div>
      )}

      {/* -- Testimonials (hidden until enough reviews exist) -- */}
      {!authLoading && !user && testimonials.length >= MIN_TESTIMONIALS && (
        <div style={{ maxWidth: 900, margin: '0 auto', padding: '28px 32px 0' }}>
          <div style={{ textAlign: 'center', marginBottom: 18 }}>
            <div style={{ fontSize: 11, fontWeight: 900, color: '#6366F1', letterSpacing: 2, marginBottom: 6 }}>WALL OF LOVE</div>
            <h2 style={{ fontSize: 24, fontWeight: 900, color: '#0F172A', margin: 0, letterSpacing: -0.5 }}>
              Early learners are already speaking up 💬
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 14 }}>
            {testimonials.map(t => (
              <div key={t.id} style={{ background: '#fff', border: '1.5px solid #F1F5F9', borderRadius: 18, padding: '20px', boxShadow: '0 2px 10px rgba(0,0,0,0.04)' }}>
                <div style={{ color: '#F59E0B', fontSize: 13, letterSpacing: 2, marginBottom: 10 }}>★★★★★</div>
                <p style={{ fontSize: 14, color: '#334155', lineHeight: 1.7, fontWeight: 600, margin: '0 0 12px' }}>
                  &ldquo;{t.text}&rdquo;
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'linear-gradient(135deg,#EEF2FF,#F5F3FF)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15 }}>
                    {t.displayName.charAt(0).toUpperCase()}
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 800, color: '#0F172A' }}>{t.displayName}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* -- Stats -- */}
      <div className="mt-stats-wrap" style={styles.statsWrap}>
        {([
          ['50','AI Tutors','🤖','#EFF6FF','#2563EB'],
          ['94','Languages','🌍','#F0FDF4','#16A34A'],
          [String(totalLessonsCount),'Lessons','📚','#FFF7ED','#EA580C'],
          ['A1→C2','CEFR Levels','🎓','#FAF5FF','#7C3AED'],
        ] as [string,string,string,string,string][]).map(([v,l,e,bg,ac]) => (
          <div key={l} style={{ ...styles.statBox, background: bg }}>
            <span style={styles.statEmoji}>{e}</span>
            <span style={{ ...styles.statValue, color: '#0F172A' }}>{v}</span>
            <span style={{ ...styles.statLabel, color: ac }}>{l}</span>
          </div>
        ))}
      </div>

      {/* -- Free users: 학습 CTA (paywall 배너 대신) -- */}
      {/* D18 (11-16 guest QA): guests saw "Continue learning" / "Today's review"
          with nothing to continue or review. Logged-in free users keep this CTA;
          guests get the welcome variant below instead. */}
      {isFreeUser && user && (
        <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 24px 8px' }}>
          <div style={{ borderRadius: 20, background: 'linear-gradient(135deg, #EFF6FF, #F0FDF4)', border: '2px solid #BFDBFE', padding: '20px 24px', display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
            <div style={{ fontSize: 40, flexShrink: 0 }}>🚀</div>
            <div style={{ flex: 1, minWidth: 200 }}>
              <div style={{ fontSize: 16, fontWeight: 900, color: '#0F172A', marginBottom: 3, fontFamily: "'Nunito','Noto Sans Arabic','Noto Sans Hebrew','Noto Sans Thai','Noto Sans Devanagari','Noto Sans KR','Noto Sans SC',sans-serif" }}>
                Keep the momentum going
              </div>
              <div style={{ fontSize: 12, color: '#64748B', fontWeight: 600, fontFamily: "'Nunito','Noto Sans Arabic','Noto Sans Hebrew','Noto Sans Thai','Noto Sans Devanagari','Noto Sans KR','Noto Sans SC',sans-serif" }}>
                Pick up where you left off, or review the words you&apos;ve saved.
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button onClick={() => router.push(`/lingua/learn/${currentLevel.id}?lang=${learnLang}&subLang=${nativeLang}`)}
                style={{ padding: '10px 20px', borderRadius: 12, background: 'linear-gradient(135deg,#2563EB,#4F46E5)', color: '#fff', fontSize: 13, fontWeight: 800, border: 'none', cursor: 'pointer', fontFamily: "'Nunito','Noto Sans Arabic','Noto Sans Hebrew','Noto Sans Thai','Noto Sans Devanagari','Noto Sans KR','Noto Sans SC',sans-serif" }}>
                ▶️ Continue learning
              </button>
              <button onClick={() => router.push('/lingua/review')}
                style={{ padding: '10px 20px', borderRadius: 12, background: '#fff', color: '#0F172A', fontSize: 13, fontWeight: 800, border: '1.5px solid #E2E8F0', cursor: 'pointer', fontFamily: "'Nunito','Noto Sans Arabic','Noto Sans Hebrew','Noto Sans Thai','Noto Sans Devanagari','Noto Sans KR','Noto Sans SC',sans-serif" }}>
                🔁 Today&apos;s review
              </button>
            </div>
          </div>
        </div>
      )}

      {/* -- Guests: welcome/onboarding variant (D18) — "Start your first lesson"
          instead of account-style "Continue learning" / "Today's review". -- */}
      {!authLoading && !user && (
        <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 24px 8px' }}>
          <div style={{ borderRadius: 20, background: 'linear-gradient(135deg, #EEF2FF, #F0FDF4)', border: '2px solid #C7D2FE', padding: '20px 24px', display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
            <div style={{ fontSize: 40, flexShrink: 0 }}>🌱</div>
            <div style={{ flex: 1, minWidth: 200 }}>
              <div style={{ fontSize: 16, fontWeight: 900, color: '#0F172A', marginBottom: 3, fontFamily: "'Nunito','Noto Sans Arabic','Noto Sans Hebrew','Noto Sans Thai','Noto Sans Devanagari','Noto Sans KR','Noto Sans SC',sans-serif" }}>
                New here? Start your first lesson
              </div>
              <div style={{ fontSize: 12, color: '#64748B', fontWeight: 600, fontFamily: "'Nunito','Noto Sans Arabic','Noto Sans Hebrew','Noto Sans Thai','Noto Sans Devanagari','Noto Sans KR','Noto Sans SC',sans-serif" }}>
                No sign-up needed to try — your progress is saved on this device. Create a free account to keep it forever.
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button onClick={() => router.push(`/lingua/starter?lang=${learnLang}&subLang=${nativeLang}`)}
                style={{ padding: '10px 20px', borderRadius: 12, background: 'linear-gradient(135deg,#6366F1,#8B5CF6)', color: '#fff', fontSize: 13, fontWeight: 800, border: 'none', cursor: 'pointer', fontFamily: "'Nunito','Noto Sans Arabic','Noto Sans Hebrew','Noto Sans Thai','Noto Sans Devanagari','Noto Sans KR','Noto Sans SC',sans-serif" }}>
                🌱 Start your first lesson
              </button>
              <button onClick={() => setShowPlacementModal(true)}
                style={{ padding: '10px 20px', borderRadius: 12, background: '#fff', color: '#0F172A', fontSize: 13, fontWeight: 800, border: '1.5px solid #E2E8F0', cursor: 'pointer', fontFamily: "'Nunito','Noto Sans Arabic','Noto Sans Hebrew','Noto Sans Thai','Noto Sans Devanagari','Noto Sans KR','Noto Sans SC',sans-serif" }}>
                🎯 Free Placement Test
              </button>
            </div>
          </div>
        </div>
      )}

      {/* -- Discover/Dream 배너: 프리미엄·어드민에게만 상단 노출 -- */}
      {!isFreeUser && (
      <>
      {/* -- Discover Banner -- */}
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 24px 8px' }}>
        <div
          onClick={() => router.push('/lingua/discover')}
          style={{ borderRadius: 20, overflow: 'hidden', cursor: 'pointer',
            background: 'linear-gradient(135deg, #0f0c29 0%, #1a1040 50%, #302b63 100%)',
            padding: '20px 24px', position: 'relative', display: 'flex',
            alignItems: 'center', gap: 16,
            boxShadow: '0 4px 24px rgba(99,102,241,0.25)',
            transition: 'transform .2s, box-shadow .2s' }}
          onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform='translateY(-3px)'; (e.currentTarget as HTMLDivElement).style.boxShadow='0 8px 32px rgba(99,102,241,0.35)'; }}
          onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform='translateY(0)'; (e.currentTarget as HTMLDivElement).style.boxShadow='0 4px 24px rgba(99,102,241,0.25)'; }}>
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.2)' }}/>
          <div style={{ fontSize: 40, flexShrink: 0, position: 'relative' }}>✨</div>
          <div style={{ position: 'relative', flex: 1 }}>
            <div style={{ fontSize: 16, fontWeight: 900, color: '#fff', marginBottom: 3 }}>
              Discover — AI that talks like a human
            </div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.65)', fontWeight: 600 }}>
              Daily Spark · Today's News · My World · English Mirror · The Character · Finish My Story
            </div>
          </div>
          <div style={{ position: 'relative', padding: '8px 18px', borderRadius: 12,
            background: 'linear-gradient(135deg,#6366F1,#8B5CF6)', color: '#fff',
            fontSize: 13, fontWeight: 800, flexShrink: 0 }}>
            Explore →
          </div>
        </div>
      </div>


      {/* -- Dream Studio Banner -- */}
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 24px 8px' }}>
        <div
          onClick={() => router.push('/lingua/dream')}
          style={{ borderRadius: 20, overflow: 'hidden', cursor: 'pointer',
            background: 'linear-gradient(135deg, #1a0a00 0%, #3d2000 50%, #5c3800 100%)',
            padding: '20px 24px', position: 'relative', display: 'flex',
            alignItems: 'center', gap: 16,
            boxShadow: '0 4px 24px rgba(251,191,36,0.2)',
            transition: 'transform .2s, box-shadow .2s' }}
          onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform='translateY(-3px)'; }}
          onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform='translateY(0)'; }}>
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.2)' }}/>
          <div style={{ fontSize: 40, flexShrink: 0, position: 'relative' }}>🌟</div>
          <div style={{ position: 'relative', flex: 1 }}>
            <div style={{ fontSize: 16, fontWeight: 900, color: '#fff', marginBottom: 3 }}>
              Dream Studio — Create something that lasts
            </div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.65)', fontWeight: 600 }}>
              Novel · Screenplay · Lyrics · Poetry · Art direction — 100% your copyright
            </div>
          </div>
          <div style={{ position: 'relative', padding: '8px 18px', borderRadius: 12,
            background: 'linear-gradient(135deg,#fbbf24,#f59e0b)', color: '#0F172A',
            fontSize: 13, fontWeight: 900, flexShrink: 0 }}>
            Create →
          </div>
        </div>
      </div>
      </>)}
      {/* -- Current Level -- */}
      {/* D18 (11-16 guest QA): guests saw account-style progress filled with
          zeros ("You're at 🌱 A1", "0 / 9,999 XP"). Guests get a welcome /
          onboarding variant instead; the XP bar stays for signed-in users. */}
      {!authLoading && !user ? (
        <section style={styles.currentSection}>
          <p style={styles.currentSub}>YOUR LEARNING PATH</p>
          <h2 style={styles.currentTitle}>
            Start your first lesson 🌱
          </h2>
          <p style={styles.currentDesc}>Pick a level below, or take the free placement test to find yours. No sign-up needed to try — your progress is saved on this device.</p>
          <button onClick={() => router.push(`/lingua/starter?lang=${learnLang}&subLang=${nativeLang}`)}
            style={{ padding: '13px 26px', borderRadius: 14, background: 'linear-gradient(135deg,#6366F1,#8B5CF6)', color: '#fff', fontSize: 14, fontWeight: 900, border: 'none', cursor: 'pointer', boxShadow: '0 4px 14px rgba(99,102,241,0.35)', fontFamily: "'Nunito','Noto Sans Arabic','Noto Sans Hebrew','Noto Sans Thai','Noto Sans Devanagari','Noto Sans KR','Noto Sans SC',sans-serif" }}>
            🌱 Start your first lesson
          </button>
        </section>
      ) : (
        <section style={styles.currentSection}>
          <p style={styles.currentSub}>YOUR LEARNING PATH</p>
          <h2 style={styles.currentTitle}>
            You&apos;re at{' '}
            <span style={{ color: currentLevel.accent }}>{currentLevel.badge} {currentLevel.label}</span>
          </h2>
          <p style={styles.currentDesc}>{currentLevel.desc}</p>
          <div style={styles.xpBarWrap}>
            <div style={styles.xpBar}>
              <div style={{ ...styles.xpBarFill, width: `${Math.min(100,(xp/9999)*100)}%`, background: currentLevel.accent }} />
            </div>
            <span style={styles.xpLabel}>{xp} / 9,999 XP</span>
          </div>
        </section>
      )}

      {/* -- Level Grid -- */}
      <section style={styles.grid}>

        {/* Pre-A1 Starter Card */}
        <div
          onClick={() => router.push(`/lingua/starter?lang=${learnLang}&subLang=${nativeLang}`)}
          style={{ ...styles.card,
            background: 'linear-gradient(135deg, #EEF2FF, #F0FDF4)',
            border: '2px solid #A5B4FC',
            cursor: 'pointer',
            boxShadow: '0 4px 20px rgba(99,102,241,0.10)',
            gridColumn: '1 / -1',
          }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ fontSize: 36 }}>🌱</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                <span style={{ fontSize: 18, fontWeight: 900, color: '#3730A3' }}>Pre-A1</span>
                <span style={{ fontSize: 11, fontWeight: 800, padding: '2px 8px',
                  borderRadius: 99, background: '#6366F1', color: 'white' }}>STARTER</span>
              </div>
              <div style={{ fontSize: 12, color: '#4338CA', fontWeight: 700, lineHeight: 1.5 }}>
                Complete beginner? Start here — picture matching, listening &amp; pronunciation. No experience needed.
              </div>
            </div>
            <div style={{ fontSize: 18, color: '#6366F1', fontWeight: 900 }}>→</div>
          </div>
        </div>

        {CURRICULUM.map((level) => {
          const unlocked    = isLevelUnlocked(level.id);
          const subLocked   = !isAdmin && isLevelLocked(level.id, effPlanId, false, placementLevel); // 구독 잠금
          const completed   = isLevelCompleted(level.id);
          const active      = level.id === currentLevel.id;
          const progress    = getLevelProgress(level.id);
          const totalLessons = level.steps.flatMap(s => s.lessons).length;
          const doneLessons  = level.steps.flatMap(s => s.lessons).filter(l => completedLessons.has(l.id)).length;
          const isLocked    = !unlocked || subLocked;

          return (
            <div key={level.id} style={{
              ...styles.card,
              background: isLocked ? '#F3F4F6' : level.color,
              border: active ? `2px solid ${level.accent}` : completed ? `2px solid ${level.accent}60` : '2px solid #E5E7EB',
              opacity: isLocked ? 0.7 : 1,
              cursor: isLocked ? 'pointer' : 'pointer',
              boxShadow: active ? `0 4px 24px ${level.accent}30` : '0 2px 12px rgba(0,0,0,0.06)',
            }}
              onClick={() => handleLevelClick(level.id, unlocked)}
            >
              {/* XP 잠금 */}
              {!unlocked && (
                <div style={styles.lockOverlay}>
                  <span style={{ fontSize: 28 }}>🔒</span>
                  <span style={styles.lockText}>{level.xpRange} XP needed</span>
                </div>
              )}
              {/* 구독 잠금 */}
              {unlocked && subLocked && (
                <div style={{ ...styles.lockOverlay, background: 'linear-gradient(135deg,rgba(99,102,241,0.92),rgba(139,92,246,0.92))' }}>
                  {effPlanId === 'free' && !placementDone ? (
                    <>
                      <span style={{ fontSize: 28 }}>📊</span>
                      <span style={{ ...styles.lockText, color: '#fff' }}>Test to unlock</span>
                      <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.8)', marginTop: 4, fontWeight: 700 }}>Quick test · free</div>
                    </>
                  ) : (
                    <>
                      <span style={{ fontSize: 28 }}>⭐</span>
                      <span style={{ ...styles.lockText, color: '#fff' }}>Premium only</span>
                      <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.8)', marginTop: 4, fontWeight: 700 }}>Tap to upgrade</div>
                    </>
                  )}
                </div>
              )}
              <div style={styles.cardTop}>
                <span style={{ fontSize: 34, lineHeight: '1' }}>{level.badge}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: 1.5, textTransform: 'uppercase' as const, color: level.accent }}>CEFR {level.label}</div>
                  <div style={{ fontSize: 13, fontWeight: 700, marginTop: 2, color: level.dark }}>{level.persona}</div>
                </div>
                {completed && !subLocked && <span style={{ fontSize: 20 }}>✅</span>}
                {active && !subLocked && <span style={{ ...styles.activePill, background: level.accent }}>Current</span>}
                {subLocked && <span style={{ ...styles.activePill, background: 'linear-gradient(135deg,#6366F1,#8B5CF6)' }}>⭐ Pro</span>}
              </div>
              <p style={{ fontSize: 13, lineHeight: '1.6', marginBottom: 16, opacity: 0.85, color: level.dark }}>{level.desc}</p>
              <div style={styles.stepPills}>
                {level.steps.map(step => {
                  const stepDone = step.lessons.every(l => completedLessons.has(l.id));
                  return (
                    <div key={step.id} style={{ ...styles.stepPill, background: stepDone ? level.accent : level.accent+'20', color: stepDone ? '#fff' : level.accent }}>
                      {step.badge}
                    </div>
                  );
                })}
              </div>
              {!isLocked && (
                <div style={{ marginBottom: 16 }}>
                  <div style={styles.progressBar}>
                    <div style={{ height: '100%', borderRadius: 99, transition: 'width 0.6s ease', width: `${progress}%`, background: level.accent }} />
                  </div>
                  <div style={{ fontSize: 11, fontWeight: 700, opacity: 0.75, color: level.dark }}>
                    {completed ? '✅ Complete' : active ? `${doneLessons}/${totalLessons} lessons · ${progress}%` : `${level.xpRange} XP`}
                  </div>
                </div>
              )}
              {!isLocked && (
                <button style={{ ...styles.cardBtn, background: level.accent }}
                  onClick={e => { e.stopPropagation(); handleLevelClick(level.id, true); }}>
                  {completed ? 'Review' : active ? 'Continue →' : 'Start →'}
                </button>
              )}
              {subLocked && (
                effPlanId === 'free' && !placementDone ? (
                  <button style={{ ...styles.cardBtn, background: 'linear-gradient(135deg,#6366F1,#8B5CF6)' }}
                    onClick={e => { e.stopPropagation(); setShowPlacementModal(true); }}>
                    📊 Unlock with placement test
                  </button>
                ) : (
                  <button style={{ ...styles.cardBtn, background: 'linear-gradient(135deg,#6366F1,#8B5CF6)' }}
                    onClick={e => { e.stopPropagation(); setPaywallReason('level_locked'); setShowPaywall(true); }}>
                    🔓 Unlock with Premium
                  </button>
                )
              )}
            </div>
          );
        })}
      </section>

      {/* -- Explore (무료 사용자용 컴팩트 Discover/Dream) -- */}
      {isFreeUser && (
        <section style={{ maxWidth: 900, margin: '4px auto 0', padding: '0 24px' }}>
          <div style={{ fontSize: 11, fontWeight: 800, color: '#94A3B8', letterSpacing: 1.5, marginBottom: 10, paddingLeft: 4, fontFamily: "'Nunito','Noto Sans Arabic','Noto Sans Hebrew','Noto Sans Thai','Noto Sans Devanagari','Noto Sans KR','Noto Sans SC',sans-serif" }}>
            ✨ EXPLORE
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
            <div onClick={() => router.push('/lingua/discover')}
              style={{ borderRadius: 16, padding: '14px 18px', cursor: 'pointer', background: 'linear-gradient(135deg, #0f0c29, #302b63)', display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ fontSize: 28 }}>✨</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 900, color: '#fff', fontFamily: "'Nunito','Noto Sans Arabic','Noto Sans Hebrew','Noto Sans Thai','Noto Sans Devanagari','Noto Sans KR','Noto Sans SC',sans-serif" }}>Discover</div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)', fontWeight: 600, fontFamily: "'Nunito','Noto Sans Arabic','Noto Sans Hebrew','Noto Sans Thai','Noto Sans Devanagari','Noto Sans KR','Noto Sans SC',sans-serif" }}>AI that talks like a human</div>
              </div>
              <div style={{ color: '#fff', fontWeight: 900 }}>→</div>
            </div>
            <div onClick={() => router.push('/lingua/dream')}
              style={{ borderRadius: 16, padding: '14px 18px', cursor: 'pointer', background: 'linear-gradient(135deg, #1a0a00, #5c3800)', display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ fontSize: 28 }}>🌟</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 900, color: '#fff', fontFamily: "'Nunito','Noto Sans Arabic','Noto Sans Hebrew','Noto Sans Thai','Noto Sans Devanagari','Noto Sans KR','Noto Sans SC',sans-serif" }}>Dream Studio</div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)', fontWeight: 600, fontFamily: "'Nunito','Noto Sans Arabic','Noto Sans Hebrew','Noto Sans Thai','Noto Sans Devanagari','Noto Sans KR','Noto Sans SC',sans-serif" }}>Create something that lasts</div>
              </div>
              <div style={{ color: '#fff', fontWeight: 900 }}>→</div>
            </div>
          </div>
        </section>
      )}

      <footer style={styles.footer}>
        <div style={{ marginBottom: 12 }}>🌐 {brand.name} · {totalLessonsCount} lessons · A1 to C2 · 50 AI Tutors</div>
        <div style={{ display: 'flex', gap: 20, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 10 }}>
          <a href="/about" style={{ color: '#6366F1', fontWeight: 700, fontSize: 12, textDecoration: 'none' }}>👋 Our Story</a>
          <a href="/faq" style={{ color: '#6366F1', fontWeight: 700, fontSize: 12, textDecoration: 'none' }}>💬 Help & FAQ</a>
          <a href="/privacy" style={{ color: '#6366F1', fontWeight: 700, fontSize: 12, textDecoration: 'none' }}>Privacy Policy</a>
          <a href="/terms" style={{ color: '#6366F1', fontWeight: 700, fontSize: 12, textDecoration: 'none' }}>Terms of Service</a>
          <a href="/refund" style={{ color: '#6366F1', fontWeight: 700, fontSize: 12, textDecoration: 'none' }}>Refund Policy</a>
          <a href="/cookies" style={{ color: '#6366F1', fontWeight: 700, fontSize: 12, textDecoration: 'none' }}>Cookie Policy</a>
        </div>
        <div style={{ fontSize: 11, color: '#CBD5E1' }}>
          &copy; {new Date().getFullYear()} {brand.name}. All rights reserved. | British Columbia, Canada |{' '}
          <a href={`mailto:${brand.email}`} style={{ color: '#94A3B8', textDecoration: 'none' }}>{brand.email}</a>
        </div>
      </footer>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: { minHeight: '100vh', background: '#F8F9FA', color: '#111', fontFamily: "'Nunito','Noto Sans KR',sans-serif" },
  nav: { background: '#fff', borderBottom: '1px solid #F1F5F9', height: 62, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px', position: 'sticky', top: 0, zIndex: 200 },
  navLogo: { display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' },
  navLogoIcon: { width: 36, height: 36, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  navLogoText: { fontWeight: 900, fontSize: 19, color: '#0F172A', letterSpacing: '-0.5px' },
  navBeta: { background: '#EFF6FF', color: '#38BDF8', fontSize: 10, fontWeight: 800, padding: '2px 8px', borderRadius: 20 },
  navStreak: { display: 'flex', alignItems: 'center', gap: 5, background: '#FFF7ED', padding: '6px 12px', borderRadius: 20 },
  navXp: { display: 'flex', alignItems: 'center', gap: 5, background: '#EFF6FF', padding: '6px 12px', borderRadius: 20 },
  langPill: { display: 'flex', alignItems: 'center', gap: 6, background: '#F8FAFC', border: '1.5px solid #E2E8F0', borderRadius: 20, padding: '6px 12px', cursor: 'pointer', fontFamily: "'Nunito','Noto Sans Arabic','Noto Sans Hebrew','Noto Sans Thai','Noto Sans Devanagari','Noto Sans KR','Noto Sans SC',sans-serif" },

  // Modal
  modal: { background: '#fff', borderRadius: 24, padding: '32px 28px', width: '92vw', maxWidth: 560, maxHeight: '80vh', overflowY: 'auto', position: 'relative', boxShadow: '0 20px 60px rgba(0,0,0,0.25)' },
  modalClose: { position: 'absolute', top: 16, right: 16, background: '#F3F4F6', border: 'none', borderRadius: 99, width: 32, height: 32, cursor: 'pointer', fontSize: 14, fontWeight: 800, color: '#6B7280', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  modalBack: { background: 'none', border: 'none', cursor: 'pointer', color: '#6B7280', fontWeight: 700, fontSize: 13, fontFamily: "'Nunito','Noto Sans Arabic','Noto Sans Hebrew','Noto Sans Thai','Noto Sans Devanagari','Noto Sans KR','Noto Sans SC',sans-serif", marginBottom: 12, padding: 0 },
  modalTitle: { fontSize: 20, fontWeight: 900, color: '#0F172A', marginBottom: 6 },
  modalSub: { fontSize: 13, color: '#6B7280', marginBottom: 20, fontWeight: 600 },
  langGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: 10 },

  // Hero
  heroBanner: { background: 'linear-gradient(135deg,#38BDF8 0%,#818CF8 55%,#FB7185 100%)', borderRadius: 28, margin: '28px 32px 0', padding: '52px 44px', color: '#fff', position: 'relative', overflow: 'hidden' },
  heroBubble1: { position: 'absolute', top: -40, right: -40, width: 260, height: 260, background: 'rgba(255,255,255,0.07)', borderRadius: '50%' },
  heroBubble2: { position: 'absolute', bottom: -60, right: 110, width: 200, height: 200, background: 'rgba(255,255,255,0.05)', borderRadius: '50%' },
  heroInner: { position: 'relative', maxWidth: 580 },
  heroBadgeRow: { display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 18 },
  heroBadge52: { display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(255,255,255,0.18)', borderRadius: 20, padding: '5px 14px', fontSize: 12, fontWeight: 800, letterSpacing: 0.8, backdropFilter: 'blur(6px)' },
  heroBadgeTutors: { display: 'inline-flex', alignItems: 'center', gap: 7, background: '#ffffff', borderRadius: 20, padding: '8px 18px', fontSize: 13, fontWeight: 900, color: '#7C3AED', cursor: 'pointer', boxShadow: '0 4px 20px rgba(0,0,0,0.2)', border: '2px solid rgba(124,58,237,0.15)', transition: 'transform 0.15s, box-shadow 0.15s' },
  newTag: { background: '#7C3AED', color: '#fff', borderRadius: 12, padding: '1px 8px', fontSize: 10 },
  heroTitle: { fontSize: 36, fontWeight: 900, lineHeight: 1.25, marginBottom: 14, color: '#fff' },
  heroDesc: { opacity: 0.9, fontSize: 15, lineHeight: 1.75, marginBottom: 32, color: '#fff' },
  heroBtnRow: { display: 'flex', gap: 12, flexWrap: 'wrap' },
  heroBtn1: { background: '#fff', color: '#2563EB', border: 'none', borderRadius: 14, padding: '13px 26px', fontWeight: 900, fontSize: 14, cursor: 'pointer', boxShadow: '0 4px 14px rgba(0,0,0,0.15)', fontFamily: "'Nunito','Noto Sans Arabic','Noto Sans Hebrew','Noto Sans Thai','Noto Sans Devanagari','Noto Sans KR','Noto Sans SC',sans-serif" },
  heroBtn2: { background: 'rgba(255,255,255,0.18)', color: '#fff', border: '2px solid rgba(255,255,255,0.5)', borderRadius: 14, padding: '13px 24px', fontWeight: 800, fontSize: 14, cursor: 'pointer', fontFamily: "'Nunito','Noto Sans Arabic','Noto Sans Hebrew','Noto Sans Thai','Noto Sans Devanagari','Noto Sans KR','Noto Sans SC',sans-serif" },

  // Trust strip (logged-out visitors)
  trustStrip: { display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap', padding: '20px 32px 0', maxWidth: 900, margin: '0 auto' },
  trustItem: { display: 'flex', alignItems: 'center', gap: 8, background: '#fff', border: '1px solid #E9ECEF', borderRadius: 99, padding: '9px 18px', fontSize: 13, fontWeight: 800, color: '#475569', boxShadow: '0 1px 6px rgba(0,0,0,0.04)', fontFamily: "'Nunito','Noto Sans Arabic','Noto Sans Hebrew','Noto Sans Thai','Noto Sans Devanagari','Noto Sans KR','Noto Sans SC',sans-serif" },

  // Micro-Talk card (Phase 2-1 Track 2-B)
  mtCard: { background: 'linear-gradient(135deg,#0F172A 0%,#1E1B4B 60%,#312E81 100%)', borderRadius: 22, padding: '22px 24px', boxShadow: '0 10px 30px rgba(30,27,75,0.25)', color: '#fff' },
  mtHead: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap', marginBottom: 14 },
  mtTitle: { fontSize: 20, fontWeight: 900, letterSpacing: -0.3 },
  mtSec: { fontSize: 13, fontWeight: 700, color: '#FBBF24' },
  mtDesc: { fontSize: 13.5, color: 'rgba(255,255,255,0.72)', marginTop: 4 },
  mtStart: { background: 'linear-gradient(135deg,#6366F1,#8B5CF6)', color: '#fff', border: 'none', borderRadius: 14, padding: '13px 26px', fontSize: 15, fontWeight: 800, cursor: 'pointer', boxShadow: '0 6px 18px rgba(99,102,241,0.45)', whiteSpace: 'nowrap' },
  mtChips: { display: 'flex', gap: 8, flexWrap: 'wrap' },
  mtChip: { border: '1px solid rgba(255,255,255,0.28)', borderRadius: 99, background: 'rgba(255,255,255,0.08)', color: '#E2E8F0', padding: '8px 16px', fontSize: 13, fontWeight: 700, cursor: 'pointer' },
  mtChipActive: { background: 'rgba(251,191,36,0.18)', borderColor: '#FBBF24', color: '#FDE68A' },
  mtGuest: { marginTop: 12, fontSize: 12, fontWeight: 700, color: 'rgba(255,255,255,0.6)' },

  // Stats
  statsWrap: { display: 'grid', gridTemplateColumns: 'repeat(4,minmax(0,1fr))', gap: 16, padding: '24px 32px 0', maxWidth: 1200, margin: '0 auto' },
  statBox: { borderRadius: 18, padding: '18px 16px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, boxShadow: '0 1px 6px rgba(0,0,0,0.05)', border: '1px solid #E9ECEF' },
  statEmoji: { fontSize: 24, marginBottom: 2 },
  statValue: { fontSize: 20, fontWeight: 900 },
  statLabel: { fontSize: 12, fontWeight: 700 },

  // Current level
  currentSection: { textAlign: 'center', padding: '44px 24px 24px', maxWidth: 600, margin: '0 auto' },
  currentSub: { fontSize: 11, letterSpacing: 3, color: '#9CA3AF', textTransform: 'uppercase', marginBottom: 10, fontWeight: 700 },
  currentTitle: { fontSize: 32, fontWeight: 900, color: '#0F172A', marginBottom: 10, lineHeight: 1.2 },
  currentDesc: { fontSize: 15, color: '#6B7280', lineHeight: 1.7, marginBottom: 20 },
  xpBarWrap: { display: 'flex', alignItems: 'center', gap: 12, maxWidth: 440, margin: '0 auto' },
  xpBar: { flex: 1, height: 8, background: '#E5E7EB', borderRadius: 99, overflow: 'hidden' },
  xpBarFill: { height: '100%', borderRadius: 99, transition: 'width 0.8s ease' },
  xpLabel: { fontSize: 12, color: '#9CA3AF', whiteSpace: 'nowrap', fontWeight: 600 },

  // Grid
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 20, padding: '20px 32px 60px', maxWidth: 1200, margin: '0 auto' },
  card: { borderRadius: 20, padding: 24, position: 'relative', transition: 'transform 0.18s, box-shadow 0.18s', overflow: 'hidden' },
  // QA 11-16 D23: 잠금 오버레이가 카드 전체를 덮어(zIndex 2) "📊 Unlock with
  // placement test" 버튼 클릭을 가로채고, 클릭이 카드로 떨어져도 D25의 조용한
  // return에 삼켜져 버튼이 무반응으로 보였다. 오버레이는 표시 전용으로 두고
  // 클릭은 아래 카드/버튼에 전달한다.
  lockOverlay: { position: 'absolute', inset: 0, background: 'rgba(255,255,255,0.75)', backdropFilter: 'blur(3px)', borderRadius: 18, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8, zIndex: 2, pointerEvents: 'none' },
  lockText: { fontSize: 11, color: '#9CA3AF', fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase' },
  cardTop: { display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 },
  activePill: { marginLeft: 'auto', fontSize: 11, fontWeight: 800, padding: '4px 12px', borderRadius: 99, color: '#fff', letterSpacing: 0.5 },
  stepPills: { display: 'flex', gap: 6, marginBottom: 16, flexWrap: 'wrap' },
  stepPill: { width: 34, height: 34, borderRadius: 99, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, fontWeight: 700, transition: 'background 0.2s' },
  progressBar: { height: 6, background: '#E5E7EB', borderRadius: 99, overflow: 'hidden', marginBottom: 6 },
  cardBtn: { width: '100%', padding: '12px', borderRadius: 12, border: 'none', color: '#fff', fontWeight: 800, fontSize: 14, cursor: 'pointer', letterSpacing: 0.3, transition: 'opacity 0.15s', fontFamily: "'Nunito','Noto Sans Arabic','Noto Sans Hebrew','Noto Sans Thai','Noto Sans Devanagari','Noto Sans KR','Noto Sans SC',sans-serif" },

  footer: { textAlign: 'center', padding: '28px', color: '#9CA3AF', fontSize: 13, borderTop: '1px solid #E9ECEF', background: '#fff' },
};
