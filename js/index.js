// 메인 페이지 컨트롤러: 히어로 자동재생 + PPT v24 방향성 구획 전환 + 안 B 클릭·팝업 기반 + 캐릭터 바이블 6박스
(() => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Hero Background Autoplay Crossfade (순수 opacity 전환 · 백그라운드 탭 자동 정지)
  const heroSlides = document.querySelectorAll(".hero-bg-slide");
  const heroDots = document.querySelectorAll(".hero-dot");
  let heroIdx = 0;
  let heroTimer = null;

  function setHeroScene(nextIdx) {
    if (!heroSlides.length) return;
    heroIdx = (nextIdx + heroSlides.length) % heroSlides.length;
    heroSlides.forEach((s, i) => s.classList.toggle("active", i === heroIdx));
    heroDots.forEach((d, i) => d.classList.toggle("active", i === heroIdx));
  }

  function startHeroAuto() {
    stopHeroAuto();
    if (heroSlides.length <= 1) return;
    heroTimer = setInterval(() => {
      if (!document.hidden) setHeroScene(heroIdx + 1);
    }, 6500);
  }

  function stopHeroAuto() {
    if (heroTimer) {
      clearInterval(heroTimer);
      heroTimer = null;
    }
  }

  heroDots.forEach((d, i) =>
    d.addEventListener("click", () => {
      setHeroScene(i);
      startHeroAuto();
    })
  );

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopHeroAuto();
    else startHeroAuto();
  });

  startHeroAuto();

  // 2. PPT v24 1:1 Native HTML Slide Viewer + 방향성 구획 순차 전환 + 안 B 클릭 기반
  const slides = window.PPT_SLIDES || [];
  const hotspotsMap = window.PPT_HOTSPOTS || {};
  const frameEl = document.getElementById("pptFrame");
  const stageEl = document.getElementById("pptStage");
  const ghostEl = document.getElementById("pptStageGhost");
  const counterEl = document.getElementById("slideCounter");
  const prevBtn = document.getElementById("slidePrevBtn");
  const nextBtn = document.getElementById("slideNextBtn");
  const stripEl = document.getElementById("slideStrip");

  // 안 B 상세 팝업 모달 요소
  const detailModal = document.getElementById("pptDetailModal");
  const detailTag = document.getElementById("pptDetailTag");
  const detailTitle = document.getElementById("pptDetailTitle");
  const detailMedia = document.getElementById("pptDetailMedia");
  const detailImg = document.getElementById("pptDetailImg");
  const detailBody = document.getElementById("pptDetailBody");
  const detailCta = document.getElementById("pptDetailCta");
  const detailClose = document.getElementById("pptDetailClose");
  const detailCancel = document.getElementById("pptDetailCancel");

  let curIdx = -1;
  let motionCleanupTimer = null;
  let ghostCleanupTimer = null;
  let activeCtaAction = null;
  let pendingReveal = null;
  const visitedSlides = new Set();

  const FIRST_MAJOR_DELAY_MS = 200;
  const SUB_MIN_STEP_MS = 135;
  const SUB_MAX_STEP_MS = 210;
  const SUB_TARGET_SPAN_MS = 1150;
  const MAJOR_GAP_AFTER_LAST_SUB_MS = 580;
  const MAJOR_MIN_DURATION_MS = 860;
  const ANIM_DUR_MS = 480;

  function parseHashSlide() {
    const m = window.location.hash.match(/^#s(\d{1,2})$/i);
    if (!m) return null;
    const n = parseInt(m[1], 10);
    if (n >= 1 && n <= slides.length) return n - 1;
    return null;
  }

  function scaleStage() {
    if (!frameEl || !stageEl) return;
    const w = frameEl.clientWidth;
    if (!w) return;
    const tf = `scale(${w / 1280})`;
    stageEl.style.transform = tf;
    if (ghostEl) ghostEl.style.transform = tf;
  }

  function clearGhost() {
    if (ghostCleanupTimer) {
      clearTimeout(ghostCleanupTimer);
      ghostCleanupTimer = null;
    }
    if (!ghostEl) return;
    ghostEl.classList.remove("is-leaving");
    ghostEl.style.removeProperty("--ghost-tx");
    ghostEl.innerHTML = "";
  }

  function finishSlideMotion() {
    if (motionCleanupTimer) {
      clearTimeout(motionCleanupTimer);
      motionCleanupTimer = null;
    }
    pendingReveal = null;
    clearGhost();
    if (!stageEl) return;
    stageEl.classList.remove("is-animating", "is-pending-reveal");
    stageEl.querySelectorAll(".p-blk").forEach((el) => {
      el.classList.remove("p-blk", "dir-ltr", "dir-ttb", "dir-rtl", "dir-fade");
      el.style.removeProperty("--blk-delay");
      el.style.removeProperty("--blk-dur");
    });
  }

  function startStageAnimation(slideNum, maxDelay) {
    if (!stageEl) return;
    pendingReveal = null;
    visitedSlides.add(slideNum);
    stageEl.classList.remove("is-pending-reveal", "is-animating");
    // 연속 슬라이드 전환 시 브라우저가 클래스 토글을 병합해 애니메이션을 건너뛰는 현상 방지
    void stageEl.offsetWidth;
    stageEl.classList.add("is-animating");
    motionCleanupTimer = setTimeout(finishSlideMotion, maxDelay + ANIM_DUR_MS + 140);
  }

  function triggerPendingReveal() {
    if (!pendingReveal) return;
    const { slideNum, maxDelay } = pendingReveal;
    startStageAnimation(slideNum, maxDelay);
  }

  // 슬라이드 1~20장 콘텐츠 흐름 맞춤 2단계 계층 + 방향성 매핑
  // 반환값: { major, sub, dir }
  // - major -1: 배경·고정 크롬(즉시 표시)
  // - major  0: 슬라이드 상단 헤더(0ms 왼→오 등장)
  // - major 1+: 큰 블록 (정적 공백 없이 직전 블록 마감 직후 자연스럽게 이어짐)
  // - dir: "ltr"(왼→오) | "ttb"(위→아래) | "rtl"(오→왼) | "fade"(제자리)
  function resolveSlideHierarchy(slideNum, el, left, top, width, height) {
    // 전체 배경 이미지(1280x720)와 바닥글, 우상단 고정 타이틀은 배경 고정(-1)
    if ((width >= 1200 && height >= 680) || top >= 655) return { major: -1, sub: 0, dir: "fade" };
    if (top < 55 && left > 600) return { major: -1, sub: 0, dir: "fade" };

    const cx = left + width * 0.5;
    const cy = top + height * 0.5;
    const hasText = Boolean(el && el.textContent && el.textContent.trim().length > 0);
    const isImg = Boolean(el && el.tagName === "IMG");

    // 1장(표지): 우측 장식(0·fade) → 대제목(1·ltr) → 장르 태그 7개(2·ltr) → 하단 메타 4개(3·ltr) → 상세 자료 QR(4·fade)
    if (slideNum === 1) {
      if (el && el.dataset && el.dataset.s1Qr === "1") return { major: 4, sub: 0, dir: "fade" };
      if (top < 120 || (left >= 640 && top < 430)) return { major: 0, sub: 0, dir: "fade" };
      if (top < 460) {
        if (top < 180) return { major: 1, sub: 0, dir: "ltr" };
        if (top < 340) return { major: 1, sub: 1, dir: "ltr" };
        if (top < 430) return { major: 1, sub: 2, dir: "ltr" };
        return { major: 1, sub: 3, dir: "ltr" };
      }
      if (top < 515) {
        if (left < 190) return { major: 2, sub: 0, dir: "ltr" };
        if (left < 375) return { major: 2, sub: 1, dir: "ltr" };
        if (left < 460) return { major: 2, sub: 2, dir: "ltr" };
        if (left < 560) return { major: 2, sub: 3, dir: "ltr" };
        if (left < 658) return { major: 2, sub: 4, dir: "ltr" };
        if (left < 756) return { major: 2, sub: 5, dir: "ltr" };
        if (left < 870) return { major: 2, sub: 6, dir: "ltr" };
        return { major: 2, sub: 7, dir: "ltr" };
      }
      if (left < 340) return { major: 3, sub: 0, dir: "ltr" };
      if (left < 470) return { major: 3, sub: 1, dir: "ltr" };
      if (left < 770) return { major: 3, sub: 2, dir: "ltr" };
      return { major: 3, sub: 3, dir: "ltr" };
    }

    // 20장(엔딩): 장식 프레임(0·fade) → 대제목+부제목(1·ttb) → 캐치프레이즈+감사인사(2·ttb)
    if (slideNum === 20) {
      if (top < 140) return { major: 0, sub: 0, dir: "fade" };
      if (top < 400) {
        return { major: 1, sub: top < 300 ? 0 : 1, dir: "ttb" };
      }
      return { major: 2, sub: top < 500 ? 0 : 1, dir: "ttb" };
    }

    // 본문 슬라이드 공통 상단 헤더(별·소제목·대제목): Major 0, 왼→오
    if (top < 128) return { major: 0, sub: 0, dir: "ltr" };

    switch (slideNum) {
      case 2: {
        // 좌상 핵심주제(1: 박스 ttb · 글자 ltr) → 좌하 3카드(2: 위→아래, 글자 ltr) → 우측 요구사항 대응표(3: 행별 위→아래)
        if (left < 490) {
          if (top < 285) {
            if (top < 180) return { major: 1, sub: 0, dir: hasText ? "ltr" : "ttb" };
            if (top < 230) return { major: 1, sub: 1, dir: hasText ? "ltr" : "ttb" };
            return { major: 1, sub: 2, dir: hasText ? "ltr" : "ttb" };
          }
          const sub = top < 398 ? 0 : top < 512 ? 1 : 2;
          return { major: 2, sub, dir: hasText ? "ltr" : "ttb" };
        }
        if (top < 290) return { major: 3, sub: 0, dir: "ttb" };
        if (top < 360) return { major: 3, sub: 1, dir: "ttb" };
        if (top < 430) return { major: 3, sub: 2, dir: "ttb" };
        if (top < 500) return { major: 3, sub: 3, dir: "ttb" };
        if (top < 570) return { major: 3, sub: 4, dir: "ttb" };
        return { major: 3, sub: 5, dir: "ttb" };
      }

      case 3: {
        // 상단 귀양풀이 다섯 제차(1: 왼→오) → 하단 좌 선정 이유(2: 구조 위→아래 · 글자 왼→오) → 하단 우 9판본 비교표(3: 위→아래)
        if (top < 342) {
          if (top < 196 || width > 500) return { major: 1, sub: 0, dir: "ltr" };
          if (cx < 285) return { major: 1, sub: 1, dir: "ltr" };
          if (cx < 520) return { major: 1, sub: 2, dir: "ltr" };
          if (cx < 755) return { major: 1, sub: 3, dir: "ltr" };
          if (cx < 990) return { major: 1, sub: 4, dir: "ltr" };
          return { major: 1, sub: 5, dir: "ltr" };
        }
        if (left < 462) {
          // 카드 배경·구분선은 위→아래(ttb), 텍스트는 왼→오(ltr)
          if (height > 180) return { major: 2, sub: 0, dir: "ttb" };
          if (top < 395) return { major: 2, sub: 0, dir: hasText ? "ltr" : "ttb" };
          if (top < 500) return { major: 2, sub: 1, dir: hasText ? "ltr" : "ttb" };
          return { major: 2, sub: 2, dir: hasText ? "ltr" : "ttb" };
        }
        if (top < 430 || height > 150) return { major: 3, sub: 0, dir: "ttb" };
        if (top < 470) return { major: 3, sub: 1, dir: "ttb" };
        if (top < 508) return { major: 3, sub: 2, dir: "ttb" };
        if (top < 546) return { major: 3, sub: 3, dir: "ttb" };
        if (top < 584) return { major: 3, sub: 4, dir: "ttb" };
        return { major: 3, sub: 5, dir: "ttb" };
      }

      case 4: {
        // 3단 카드 비교: 왼→오 3개 카드(1~3), 카드 틀 위→아래 · 텍스트 왼→오
        const major = cx < 440 ? 1 : cx < 840 ? 2 : 3;
        if (height > 400) return { major, sub: 0, dir: "ttb" };
        if (top < 245) return { major, sub: 0, dir: "ltr" };
        if (top < 350) return { major, sub: 1, dir: hasText ? "ltr" : "ttb" };
        if (top < 460) return { major, sub: 2, dir: hasText ? "ltr" : "ttb" };
        if (top < 560) return { major, sub: 3, dir: hasText ? "ltr" : "ttb" };
        return { major, sub: 4, dir: "ltr" };
      }

      case 5: {
        // 2단 비교: 좌측 다른 한국 신화(1) → 우측 차사본풀이(2), 카드 틀 ttb · 항목 ltr
        if (cx < 640) {
          if (height > 400) return { major: 1, sub: 0, dir: "ttb" };
          if (top < 305) return { major: 1, sub: 0, dir: "ltr" };
          if (top < 385) return { major: 1, sub: 1, dir: hasText ? "ltr" : "ttb" };
          if (top < 465) return { major: 1, sub: 2, dir: hasText ? "ltr" : "ttb" };
          if (top < 545) return { major: 1, sub: 3, dir: hasText ? "ltr" : "ttb" };
          return { major: 1, sub: 4, dir: "ltr" };
        }
        if (height > 400) return { major: 2, sub: 0, dir: "ttb" };
        if (top < 305) return { major: 2, sub: 0, dir: "ltr" };
        if (top < 405) return { major: 2, sub: 1, dir: hasText ? "ltr" : "ttb" };
        if (top < 490) return { major: 2, sub: 2, dir: hasText ? "ltr" : "ttb" };
        return { major: 2, sub: 3, dir: "ltr" };
      }

      case 6: {
        // 선행 사례 비교표: 니모 & 겨울왕국 먼저 왼→오(1) → 강림 왼→오(2) → 하단 주제 요약 왼→오(3)
        const colSub = (offset) => {
          if (left < 430) return offset;
          if (cx < 635) return offset + 1;
          if (cx < 835) return offset + 2;
          if (cx < 1035) return offset + 3;
          return offset + 4;
        };
        if (top < 215) return { major: 1, sub: 0, dir: "ltr" };
        if (top < 330) {
          if (width > 600) return { major: 1, sub: 5, dir: "ltr" };
          return { major: 1, sub: colSub(1), dir: "ltr" };
        }
        if (top < 438) {
          if (width > 600) return { major: 1, sub: 10, dir: "ltr" };
          return { major: 1, sub: colSub(6), dir: "ltr" };
        }
        if (top < 560) {
          if (width > 600) return { major: 2, sub: 0, dir: "ltr" };
          return { major: 2, sub: colSub(1), dir: "ltr" };
        }
        return { major: 3, sub: left < 420 ? 0 : 1, dir: "ltr" };
      }

      case 7: {
        // 3단: 01 원전 8단계(1: 타임라인 ttb · 텍스트 ltr) → 02 오프닝 5분(2: 카드 ttb · 항목 ltr) → 03 그 길의 동행(3: 왼→오)
        if (left < 400) {
          if (height > 200) return { major: 1, sub: 0, dir: "ttb" };
          if (top < 235) return { major: 1, sub: 0, dir: "ltr" };
          if (top < 285) return { major: 1, sub: 1, dir: hasText ? "ltr" : "ttb" };
          if (top < 340) return { major: 1, sub: 2, dir: hasText ? "ltr" : "ttb" };
          if (top < 395) return { major: 1, sub: 3, dir: hasText ? "ltr" : "ttb" };
          if (top < 450) return { major: 1, sub: 4, dir: hasText ? "ltr" : "ttb" };
          if (top < 502) return { major: 1, sub: 5, dir: hasText ? "ltr" : "ttb" };
          if (top < 556) return { major: 1, sub: 6, dir: hasText ? "ltr" : "ttb" };
          if (top < 610) return { major: 1, sub: 7, dir: hasText ? "ltr" : "ttb" };
          return { major: 1, sub: 8, dir: hasText ? "ltr" : "ttb" };
        }
        if (left < 810) {
          if (height > 300) return { major: 2, sub: 0, dir: "ttb" };
          if (top < 280) return { major: 2, sub: 0, dir: "ltr" };
          if (top < 355) return { major: 2, sub: 1, dir: hasText ? "ltr" : "ttb" };
          if (top < 425) return { major: 2, sub: 2, dir: hasText ? "ltr" : "ttb" };
          if (top < 495) return { major: 2, sub: 3, dir: hasText ? "ltr" : "ttb" };
          if (top < 565) return { major: 2, sub: 4, dir: hasText ? "ltr" : "ttb" };
          return { major: 2, sub: 5, dir: hasText ? "ltr" : "ttb" };
        }
        if (top < 240) return { major: 3, sub: 0, dir: "ltr" };
        if (width > 350) return { major: 3, sub: 2, dir: "ltr" };
        if (cx < 1065) return { major: 3, sub: 1, dir: isImg ? "ttb" : "ltr" };
        return { major: 3, sub: 2, dir: isImg ? "ttb" : "ltr" };
      }

      case 8: {
        // 스토리보드 5컷: 상단 진행바(0·ltr) → 발단(1) → 전개(2) → 위기(3) → 절정(4) → 결말(5) 순차 전개
        if (cy < 170) return { major: 0, sub: 1, dir: "ltr" };
        const major = cx < 280 ? 1 : cx < 520 ? 2 : cx < 760 ? 3 : cx < 1000 ? 4 : 5;
        if (height > 350 || top < 280) return { major, sub: 0, dir: "ltr" };
        if (top < 360) return { major, sub: 1, dir: "ltr" };
        if (top < 438) return { major, sub: 2, dir: "ltr" };
        if (top < 502) return { major, sub: 3, dir: "ltr" };
        return { major, sub: 4, dir: "ttb" };
      }

      case 9: {
        // 좌상 강림의 노래(1: 카드 ttb · 글자 ltr) → 좌하 두 선율이 놓이는 자리(2: 타임라인 ltr) → 우측 인물의 노래 4카드(3: 왼→오/위→아래)
        if (cx < 640) {
          if (top < 455) {
            if (top < 200) return { major: 1, sub: 0, dir: "ltr" };
            if (top < 328) return { major: 1, sub: 1, dir: hasText ? "ltr" : "ttb" };
            return { major: 1, sub: 2, dir: hasText ? "ltr" : "ttb" };
          }
          if (top < 535) return { major: 2, sub: 0, dir: "ltr" };
          if (top < 588) return { major: 2, sub: 1, dir: "ltr" };
          return { major: 2, sub: 2, dir: "ltr" };
        }
        if (top < 200) return { major: 3, sub: 0, dir: "ltr" };
        if (top < 422) {
          const sub = cx < 945 ? 1 : 2;
          return { major: 3, sub, dir: hasText ? "ltr" : "ttb" };
        }
        const sub = cx < 945 ? 3 : 4;
        return { major: 3, sub, dir: hasText ? "ltr" : "ttb" };
      }

      case 10: {
        // 좌측 강림 프로필 5속성(1: 틀 ttb · 항목 ltr) → 우측 3단계 성장(2: 01→02→03 ltr)
        if (left < 425) {
          if (height > 300) return { major: 1, sub: 0, dir: "ttb" };
          if (top < 255) return { major: 1, sub: 0, dir: "ltr" };
          if (top < 325) return { major: 1, sub: 1, dir: "ltr" };
          if (top < 395) return { major: 1, sub: 2, dir: "ltr" };
          if (top < 468) return { major: 1, sub: 3, dir: "ltr" };
          if (top < 540) return { major: 1, sub: 4, dir: "ltr" };
          return { major: 1, sub: 5, dir: "ltr" };
        }
        if (width > 500 || height > 350) return { major: 2, sub: 0, dir: "ltr" };
        if (cx < 700) return { major: 2, sub: 1, dir: isImg ? "ttb" : "ltr" };
        if (cx < 965) return { major: 2, sub: 2, dir: isImg ? "ttb" : "ltr" };
        return { major: 2, sub: 3, dir: isImg ? "ttb" : "ltr" };
      }

      case 11: {
        // 조연 6카드: 이승 가택신 2인(1·ltr) → 길동무 삽살개 3형제(2·ltr) → 저승 인물 3인(3·ltr)
        if (cx < 402) {
          return { major: 1, sub: cx < 222 ? 0 : 1, dir: "ltr" };
        }
        if (cx < 697) {
          if (height > 300 || top < 290 || top > 530) return { major: 2, sub: 0, dir: "ltr" };
          if (cx < 495) return { major: 2, sub: 1, dir: "ltr" };
          if (cx < 580) return { major: 2, sub: 2, dir: "ltr" };
          return { major: 2, sub: 3, dir: "ltr" };
        }
        if (cx < 877) return { major: 3, sub: 0, dir: "ltr" };
        if (cx < 1057) return { major: 3, sub: 1, dir: "ltr" };
        return { major: 3, sub: 2, dir: "ltr" };
      }

      case 12: {
        // 관계도: 중앙 강림(1·fade) → 좌측 잃어버린 가치 3행(2·ttb/ltr) → 우측 되찾은 가치 3행(3·ttb/ltr) → 하단 가미 부인(4·ttb)
        if (top >= 542 || (cx >= 580 && cx <= 700 && top >= 430)) {
          return { major: 4, sub: 0, dir: "ttb" };
        }
        if (cx >= 538 && cx <= 742 && top >= 255 && top <= 445 && width > 50) {
          return { major: 1, sub: 0, dir: "fade" };
        }
        if (cx < 640) {
          if (height > 200 || top < 185 || (width < 70 && left >= 500)) {
            return { major: 2, sub: 0, dir: hasText ? "ltr" : "ttb" };
          }
          if (cy < 305) return { major: 2, sub: 1, dir: "ltr" };
          if (cy < 430) return { major: 2, sub: 2, dir: "ltr" };
          return { major: 2, sub: 3, dir: "ltr" };
        }
        if (height > 200 || top < 185 || (width < 70 && left <= 760)) {
          return { major: 3, sub: 0, dir: hasText ? "ltr" : "ttb" };
        }
        if (cy < 305) return { major: 3, sub: 1, dir: "ltr" };
        if (cy < 430) return { major: 3, sub: 2, dir: "ltr" };
        return { major: 3, sub: 3, dir: "ltr" };
      }

      case 13: {
        // 세계관 3층: 위→아래 3계층(1~3), 각 층은 왼→오(ltr)
        const major = cy < 310 ? 1 : cy < 478 ? 2 : 3;
        return { major, sub: cx < 648 ? 0 : 1, dir: "ltr" };
      }

      case 14: {
        // 원전의 소재 6카드: 상단 3카드 왼→오(1) → 하단 3카드 왼→오(2)
        if (top >= 622) return { major: 2, sub: 3, dir: "ltr" };
        const major = cy < 388 ? 1 : 2;
        const sub = cx < 440 ? 0 : cx < 840 ? 1 : 2;
        return { major, sub, dir: "ltr" };
      }

      case 15: {
        // 고증: 좌상 2카드(1·ltr) → 좌하 4규칙(2·ttb) → 우측 차사 도식(3·ttb)
        if (left >= 845) {
          if (height > 300 || top < 206) return { major: 3, sub: 0, dir: "ttb" };
          if (top < 292) return { major: 3, sub: 1, dir: "ttb" };
          if (top < 344) return { major: 3, sub: 2, dir: "ttb" };
          if (top < 438) return { major: 3, sub: 3, dir: "ttb" };
          if (top < 492) return { major: 3, sub: 4, dir: "ttb" };
          return { major: 3, sub: 5, dir: "ttb" };
        }
        if (top < 410) {
          return { major: 1, sub: cx < 436 ? 0 : 1, dir: "ltr" };
        }
        if (top < 462) return { major: 2, sub: 0, dir: hasText ? "ltr" : "ttb" };
        if (top < 500) return { major: 2, sub: 1, dir: "ltr" };
        if (top < 538) return { major: 2, sub: 2, dir: "ltr" };
        if (top < 576) return { major: 2, sub: 3, dir: "ltr" };
        return { major: 2, sub: 4, dir: "ltr" };
      }

      case 16: {
        // 조선의 기록 2×2: 상단 2카드 왼→오(1) → 하단 2카드 왼→오(2)
        if (top >= 622) return { major: 2, sub: 2, dir: "ltr" };
        const major = cy < 388 ? 1 : 2;
        return { major, sub: cx < 640 ? 0 : 1, dir: "ltr" };
      }

      case 17: {
        // IP 세 영역의 권리: 상단 3기둥 왼→오(1) → 하단 요약 바 왼→오(2)
        if (cy >= 568) return { major: 2, sub: 0, dir: "ltr" };
        return { major: 1, sub: cx < 440 ? 0 : cx < 840 ? 1 : 2, dir: "ltr" };
      }

      case 18: {
        // 로컬 런칭: 좌측 선행사례(1·ttb) → 우상 한국 로컬 런칭(2·ttb/ltr) → 우하 마스코트 상품화(3·ttb/ltr)
        if (left < 625) {
          if (top < 444) return { major: 1, sub: 0, dir: "ttb" };
          if (top < 494) return { major: 1, sub: 1, dir: "ltr" };
          if (top < 534) return { major: 1, sub: 2, dir: "ltr" };
          if (top < 574) return { major: 1, sub: 3, dir: "ltr" };
          return { major: 1, sub: 4, dir: "ltr" };
        }
        if (top < 438) {
          if (height > 300 || top < 194) return { major: 2, sub: 0, dir: "ttb" };
          if (top < 272) return { major: 2, sub: 1, dir: "ltr" };
          if (top < 350) return { major: 2, sub: 2, dir: "ltr" };
          return { major: 2, sub: 3, dir: "ltr" };
        }
        if (top < 490) return { major: 3, sub: 0, dir: "ttb" };
        if (top < 568) return { major: 3, sub: 1, dir: "ltr" };
        return { major: 3, sub: 2, dir: "ltr" };
      }

      case 19: {
        // 개봉 이후: 좌측 스핀오프(1·ltr) → 우측 재관람·체험(2·ttb) → 하단 요약 바(3·ltr)
        if (top >= 505) return { major: 3, sub: 0, dir: "ltr" };
        if (left < 840) {
          if (top < 200) return { major: 1, sub: 0, dir: "ltr" };
          return { major: 1, sub: cx < 440 ? 1 : 2, dir: "ltr" };
        }
        if (top < 200) return { major: 2, sub: 0, dir: "ltr" };
        return { major: 2, sub: top < 350 ? 1 : 2, dir: "ttb" };
      }

      default:
        return { major: cx < 640 ? 1 : 2, sub: 0, dir: "ltr" };
    }
  }

  function applyBlockStagger(slideNum, deferStart) {
    if (!stageEl || prefersReducedMotion) return;
    const children = Array.from(stageEl.children);
    if (!children.length) return;

    const entries = [];
    const hotspotEls = [];
    const majorSet = new Set();
    const subMap = new Map();

    children.forEach((el) => {
      const left = parseFloat(el.style.left) || 0;
      const top = parseFloat(el.style.top) || 0;
      const width = parseFloat(el.style.width) || 0;
      const height = parseFloat(el.style.height) || 0;
      if (el.classList.contains("ppt-hotspot")) {
        hotspotEls.push({ el, left, top, width, height });
        return;
      }
      const { major, sub, dir } = resolveSlideHierarchy(slideNum, el, left, top, width, height);
      if (major < 0) return;
      entries.push({ el, major, sub, dir: dir || "ltr", left, top, width, height });
      if (major > 0) {
        majorSet.add(major);
        if (!subMap.has(major)) subMap.set(major, new Set());
        subMap.get(major).add(sub);
      }
    });

    if (!entries.length) return;

    // 동적 연속 리듬 계산: 직전 큰 블록이 마무리되는 흐름에 맞춰 정적 공백 없이 다음 큰 블록 시작
    const sortedMajors = Array.from(majorSet).sort((a, b) => a - b);
    const majorStartMap = new Map();
    const subIndexMap = new Map();
    const subStepMap = new Map();

    let cursorMs = FIRST_MAJOR_DELAY_MS;
    sortedMajors.forEach((m) => {
      majorStartMap.set(m, cursorMs);
      const sortedSubs = Array.from(subMap.get(m) || [0]).sort((a, b) => a - b);
      const sMap = new Map();
      sortedSubs.forEach((sVal, idx) => sMap.set(sVal, idx));
      subIndexMap.set(m, sMap);

      const count = sortedSubs.length;
      const step =
        count > 1
          ? Math.max(SUB_MIN_STEP_MS, Math.min(SUB_MAX_STEP_MS, Math.round(SUB_TARGET_SPAN_MS / (count - 1))))
          : 0;
      subStepMap.set(m, step);

      const span = count > 1 ? (count - 1) * step : 0;
      const blockAdvance = Math.max(MAJOR_MIN_DURATION_MS, span + MAJOR_GAP_AFTER_LAST_SUB_MS);
      cursorMs += blockAdvance;
    });

    let maxDelay = 0;

    entries.forEach((entry) => {
      const { el, major, sub, dir } = entry;
      let delay = 0;
      if (major === 0) {
        delay = sub > 0 ? Math.min(180, sub * 110) : 0;
      } else {
        const majorStart = majorStartMap.get(major) || FIRST_MAJOR_DELAY_MS;
        const subIdx = (subIndexMap.get(major) && subIndexMap.get(major).get(sub)) || 0;
        const subStep = subStepMap.get(major) || 0;
        delay = majorStart + subIdx * subStep;
      }
      entry.delay = delay;
      if (delay > maxDelay) maxDelay = delay;
      el.classList.add("p-blk", `dir-${dir}`);
      el.style.setProperty("--blk-delay", `${delay}ms`);
      el.style.setProperty("--blk-dur", `${ANIM_DUR_MS}ms`);
    });

    // 핫스팟(노란 점선 박스)은 자신이 감싸는 본문 블록이 모두 등장한 직후 부드럽게 페이드인
    const maxContentDelay = maxDelay;
    hotspotEls.forEach(({ el, left, top, width, height }) => {
      let matchedMax = -1;
      const tol = 8;
      entries.forEach((entry) => {
        const cx = entry.left + entry.width * 0.5;
        const cy = entry.top + entry.height * 0.5;
        if (
          cx >= left - tol &&
          cx <= left + width + tol &&
          cy >= top - tol &&
          cy <= top + height + tol
        ) {
          if (entry.delay > matchedMax) matchedMax = entry.delay;
        }
      });
      const hotspotDelay = (matchedMax >= 0 ? matchedMax : maxContentDelay) + 220;
      if (hotspotDelay > maxDelay) maxDelay = hotspotDelay;
      el.classList.add("p-blk", "dir-fade");
      el.style.setProperty("--blk-delay", `${hotspotDelay}ms`);
      el.style.setProperty("--blk-dur", "320ms");
    });

    if (deferStart) {
      pendingReveal = { slideNum, maxDelay };
      stageEl.classList.remove("is-animating");
      stageEl.classList.add("is-pending-reveal");
    } else {
      startStageAnimation(slideNum, maxDelay);
    }
  }

  // 안 B 팝업 열기·닫기
  const detailSheet = detailModal ? detailModal.querySelector(".ppt-detail-sheet") : null;

  function scrollToAnchor(hash) {
    if (!hash || !hash.startsWith("#")) return;
    const target = document.querySelector(hash);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      try {
        history.replaceState(null, "", hash);
      } catch {}
    }
  }

  function closeDetailModal() {
    if (!detailModal) return;
    detailModal.classList.remove("open");
    if (detailSheet) detailSheet.classList.remove("is-wide");
    document.body.style.overflow = "";
    activeCtaAction = null;
  }

  function openDetailModal(item) {
    if (!detailModal) return;
    if (detailSheet) detailSheet.classList.toggle("is-wide", Boolean(item.wide));
    if (detailTag) detailTag.textContent = item.tag || "";
    if (detailTitle) detailTitle.textContent = item.title || "";

    if (detailMedia && detailImg) {
      if (item.image) {
        detailImg.src = item.image;
        detailImg.alt = item.title || "";
        detailMedia.hidden = false;
      } else {
        detailImg.src = "";
        detailMedia.hidden = true;
      }
    }

    if (detailBody) {
      if (item.html) {
        detailBody.innerHTML = item.html;
        const tabBtns = detailBody.querySelectorAll("[data-vtab]");
        tabBtns.forEach((btn) => {
          btn.addEventListener("click", () => {
            const key = btn.dataset.vtab;
            tabBtns.forEach((b) => {
              const on = b === btn;
              b.classList.toggle("active", on);
              b.setAttribute("aria-selected", on ? "true" : "false");
            });
            detailBody.querySelectorAll("[data-vpanel]").forEach((p) => {
              p.hidden = p.dataset.vpanel !== key;
            });
          });
        });
      } else {
        const paragraphs = Array.isArray(item.body)
          ? item.body
          : item.body
          ? [item.body]
          : [];
        detailBody.innerHTML = "";
        paragraphs.forEach((txt) => {
          const p = document.createElement("p");
          p.textContent = txt;
          detailBody.appendChild(p);
        });
      }
    }

    activeCtaAction = null;
    if (detailCta) {
      if (item.ctaLabel && (item.ctaSlide || item.ctaHref)) {
        detailCta.textContent = item.ctaLabel;
        detailCta.hidden = false;
        activeCtaAction = () => {
          closeDetailModal();
          if (item.ctaSlide) {
            renderSlide(item.ctaSlide - 1, true);
          } else if (item.ctaHref) {
            if (item.ctaHref.startsWith("#")) {
              scrollToAnchor(item.ctaHref);
            } else if (item.ctaNewTab) {
              window.open(item.ctaHref, "_blank", "noopener,noreferrer");
            } else {
              window.location.href = item.ctaHref;
            }
          }
        };
      } else {
        detailCta.hidden = true;
      }
    }

    detailModal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  if (detailClose) detailClose.addEventListener("click", closeDetailModal);
  if (detailCancel) detailCancel.addEventListener("click", closeDetailModal);
  if (detailCta) {
    detailCta.addEventListener("click", () => {
      if (activeCtaAction) activeCtaAction();
    });
  }
  if (detailModal) {
    detailModal.addEventListener("click", (e) => {
      if (e.target === detailModal) closeDetailModal();
    });
  }

  // 안 B 클릭 요소 렌더링 (PPT_HOTSPOTS에 등록된 항목만 표시)
  function renderHotspots(slideNum) {
    if (!stageEl) return;
    const list = hotspotsMap[slideNum];
    if (!Array.isArray(list) || !list.length) return;

    list.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ppt-hotspot";
      btn.style.left = `${item.left}px`;
      btn.style.top = `${item.top}px`;
      btn.style.width = `${item.width}px`;
      btn.style.height = `${item.height}px`;
      if (typeof item.radius === "number") {
        btn.style.borderRadius = `${item.radius}px`;
      }
      btn.setAttribute("aria-label", item.ariaLabel || item.title || "상세 보기");

      if (item.hint !== "") {
        const chip = document.createElement("span");
        chip.className =
          "ppt-hotspot-chip" +
          (item.chipPos === "top-right" ? " is-top-right" : "") +
          (item.chipDark ? " is-dark-photo" : "");
        chip.textContent = item.hint || (item.action === "popup" ? "자세히 +" : "이동 ↗");
        btn.appendChild(chip);
      }

      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (stageEl.classList.contains("is-animating")) finishSlideMotion();
        if (item.action === "slide" && item.targetSlide) {
          renderSlide(item.targetSlide - 1, true);
        } else if (item.action === "link" && item.href) {
          if (item.href.startsWith("#")) {
            scrollToAnchor(item.href);
          } else if (item.newTab) {
            window.open(item.href, "_blank", "noopener,noreferrer");
          } else {
            window.location.href = item.href;
          }
        } else {
          openDetailModal(item);
        }
      });

      stageEl.appendChild(btn);
    });
  }

  function renderSlide(idx, updateHash, options) {
    if (!slides.length || !stageEl) return;
    const nextIdx = Math.max(0, Math.min(slides.length - 1, idx));
    if (nextIdx === curIdx) return;

    const deferReveal = Boolean(options && options.deferReveal);
    const prevIdx = curIdx;
    const dir = prevIdx === -1 ? 0 : nextIdx > prevIdx ? 1 : -1;

    // 이전 슬라이드의 미완료 모션을 깔끔하게 마감한 뒤 퇴장 고스트 스냅샷 추출
    finishSlideMotion();
    closeDetailModal();

    const hadPrev = prevIdx !== -1 && stageEl.innerHTML.trim().length > 0;
    const prevSnapshot = hadPrev ? stageEl.innerHTML : "";

    if (hadPrev && ghostEl && !prefersReducedMotion) {
      ghostEl.innerHTML = `<div class="ppt-ghost-inner">${prevSnapshot}</div>`;
      ghostEl.style.setProperty("--ghost-tx", dir > 0 ? "-68px" : "68px");
      ghostEl.classList.add("is-leaving");
      ghostCleanupTimer = setTimeout(clearGhost, 400);
    }

    curIdx = nextIdx;
    const s = slides[curIdx];
    const alreadySeen = visitedSlides.has(s.num);

    stageEl.innerHTML = s.html;
    renderHotspots(s.num);
    scaleStage();

    // 처음 보는 슬라이드만 순차 등장 재생, 이미 본 슬라이드로 돌아오면 완성 상태로 즉시 표시
    if (!prefersReducedMotion && !alreadySeen) {
      applyBlockStagger(s.num, deferReveal);
    } else {
      visitedSlides.add(s.num);
    }

    if (counterEl) {
      counterEl.textContent = `${String(s.num).padStart(2, "0")} / ${slides.length}`;
    }
    if (prevBtn) prevBtn.disabled = curIdx === 0;
    if (nextBtn) nextBtn.disabled = curIdx === slides.length - 1;

    if (stripEl) {
      let activeBtn = null;
      stripEl.querySelectorAll(".slide-num-btn").forEach((btn, i) => {
        const isActive = i === curIdx;
        btn.classList.toggle("active", isActive);
        if (isActive) activeBtn = btn;
      });
      if (activeBtn && prevIdx !== -1 && stripEl.scrollWidth > stripEl.clientWidth) {
        const targetLeft = activeBtn.offsetLeft - stripEl.clientWidth / 2 + activeBtn.offsetWidth / 2;
        stripEl.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
      }
    }

    if (updateHash) {
      try {
        history.replaceState(null, "", `#s${String(s.num).padStart(2, "0")}`);
      } catch {}
    }
  }

  if (slides.length && stripEl) {
    stripEl.innerHTML = slides
      .map(
        (s, i) =>
          `<button type="button" class="slide-num-btn" data-idx="${i}">${String(s.num).padStart(2, "0")}</button>`
      )
      .join("");
    stripEl.querySelectorAll(".slide-num-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        renderSlide(Number(btn.dataset.idx), true);
      });
    });
  }

  if (prevBtn) prevBtn.addEventListener("click", () => renderSlide(curIdx - 1, true));
  if (nextBtn) nextBtn.addEventListener("click", () => renderSlide(curIdx + 1, true));

  // 순차 등장 도중 슬라이드 빈 공간을 클릭하면 기다림 없이 즉시 전체 펼침
  if (frameEl) {
    frameEl.addEventListener("click", (e) => {
      if (e.target.closest(".ppt-hotspot")) return;
      if (pendingReveal) {
        triggerPendingReveal();
      } else if (stageEl && stageEl.classList.contains("is-animating")) {
        finishSlideMotion();
      }
    });
  }

  function isAnyModalOpen() {
    if (detailModal && detailModal.classList.contains("open")) return true;
    const pcModal = document.getElementById("pcBridgeModal");
    if (pcModal && pcModal.classList.contains("open")) return true;
    const goodsModal = document.getElementById("goodsModal");
    if (goodsModal && goodsModal.classList.contains("open")) return true;
    return false;
  }

  window.addEventListener("keydown", (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === "Escape" && detailModal && detailModal.classList.contains("open")) {
      closeDetailModal();
      return;
    }
    if (isAnyModalOpen()) return;
    const target = e.target;
    if (
      target &&
      (target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.tagName === "SELECT" ||
        target.isContentEditable)
    ) {
      return;
    }
    const isLeft = e.key === "ArrowLeft" || e.code === "ArrowLeft";
    const isRight = e.key === "ArrowRight" || e.code === "ArrowRight";
    if (!isLeft && !isRight) return;

    e.preventDefault();
    if (isLeft) renderSlide(curIdx - 1, true);
    if (isRight) renderSlide(curIdx + 1, true);
  });

  if (frameEl) {
    let startX = 0;
    let startY = 0;
    frameEl.addEventListener(
      "touchstart",
      (e) => {
        if (e.touches.length !== 1) return;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
      },
      { passive: true }
    );
    frameEl.addEventListener(
      "touchend",
      (e) => {
        if (!e.changedTouches.length) return;
        const dx = e.changedTouches[0].clientX - startX;
        const dy = e.changedTouches[0].clientY - startY;
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) {
          if (dx < 0) renderSlide(curIdx + 1, true);
          else renderSlide(curIdx - 1, true);
        }
      },
      { passive: true }
    );
  }

  let resizeTimer = null;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(scaleStage, 40);
  });

  if (frameEl && "ResizeObserver" in window) {
    new ResizeObserver(scaleStage).observe(frameEl);
  }

  window.goToPptSlide = (slideNum) => {
    const n = Number(slideNum);
    if (Number.isFinite(n) && n >= 1 && n <= slides.length) {
      renderSlide(n - 1, true);
    }
  };

  const initFromHash = parseHashSlide();
  const isFrameInitiallyInView = () => {
    if (!frameEl) return true;
    const rect = frameEl.getBoundingClientRect();
    return rect.top < window.innerHeight * 0.85 && rect.bottom > 80;
  };
  const shouldDeferFirst =
    initFromHash === null &&
    !prefersReducedMotion &&
    "IntersectionObserver" in window &&
    !isFrameInitiallyInView();

  renderSlide(initFromHash !== null ? initFromHash : 0, false, { deferReveal: shouldDeferFirst });

  if (shouldDeferFirst && frameEl) {
    const slideIo = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            triggerPendingReveal();
            slideIo.disconnect();
          }
        });
      },
      { threshold: 0.22 }
    );
    slideIo.observe(frameEl);
  }

  if (initFromHash !== null) {
    const sec = document.getElementById("slides");
    if (sec) sec.scrollIntoView();
  }

  // 3. Character Bible Boxes (6개 · 3×2 대칭 — 가택신 부부 & 삽살개 삼형제 통합)
  const castGrid = document.getElementById("castGrid");
  const chars = (window.GANGRIM_DATA && window.GANGRIM_DATA.characters) || [];
  if (castGrid && chars.length) {
    castGrid.innerHTML = chars
      .map((c, idx) => {
        const cls = c.isTrio ? " is-trio" : c.isDuo ? " is-duo" : "";
        return `
      <a class="cast-box reveal-item" style="--rv-delay:${idx * 55}ms" href="character.html?id=${c.id}">
        <div class="cast-box-visual${cls}">
          <img src="${c.imgCutout}" alt="${c.name}" />
        </div>
        <div class="cast-box-name">
          <span>${c.name}</span>
          <span class="cast-box-arrow" aria-hidden="true">→</span>
        </div>
      </a>`;
      })
      .join("");
  }

  // 4. 초경량 1회성 스크롤 구획 순차 등장 (IntersectionObserver)
  const revealEls = document.querySelectorAll(".reveal-item");
  if (revealEls.length) {
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    } else {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
      );
      revealEls.forEach((el) => io.observe(el));
    }
  }
})();
