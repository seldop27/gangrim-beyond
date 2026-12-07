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
    clearGhost();
    if (!stageEl) return;
    stageEl.classList.remove("is-animating");
    stageEl.querySelectorAll(".p-blk").forEach((el) => {
      el.classList.remove("p-blk");
      el.style.removeProperty("--blk-delay");
      el.style.removeProperty("--blk-tx");
      el.style.removeProperty("--blk-ty");
    });
  }

  // 슬라이드 1~20장 실제 구획 좌표에 맞춘 밴드 계산 (카드·표 행이 절대 반으로 갈라지지 않음)
  function resolveSlideBand(slideNum, left, top, width, height) {
    // 전체 배경 이미지(1280x720)와 바닥글, 우상단 고정 타이틀은 배경 고정(-1)
    if ((width >= 1200 && height >= 680) || top >= 655) return -1;
    if (top < 55 && left > 600) return -1;

    // 1장(표지): 상단 장식(0) → 대제목(1) → 장르 태그(2) → 하단 메타(3)
    if (slideNum === 1) {
      if (top < 120 || (left >= 640 && top < 430)) return 0;
      if (top < 430) return 1;
      if (top < 510) return 2;
      return 3;
    }

    // 20장(엔딩): 대제목(0) → 부제목(1) → 마무리(2)
    if (slideNum === 20) {
      if (top < 398) return 0;
      if (top < 500) return 1;
      return 2;
    }

    // 본문 슬라이드 공통 상단 헤더(별·소제목·대제목): Band 0
    if (top < 128) return 0;

    const cx = left + width * 0.5;
    const cy = top + height * 0.5;

    switch (slideNum) {
      case 2: // 한 장으로 보는 강림: 좌측 핵심주제(1) → 좌측 3카드(2) → 우측 요구사항 대응표(3)
        if (left < 490) return cy < 285 ? 1 : 2;
        return 3;
      case 3: // 차사본풀이: 상단 귀양풀이 5단계(1) → 하단 좌 선정이유(2) → 하단 우 판본(3)
        if (cy < 342) return 1;
        return cx < 462 ? 2 : 3;
      case 4: // 3단 카드 비교
        return cx < 440 ? 1 : cx < 840 ? 2 : 3;
      case 5: // 2단 비교
        return cx < 640 ? 1 : 2;
      case 6: // 선행 사례 표: 헤더+1행(1) → 2행(2) → 3행(3) → 하단 요약(4)
        if (cy < 328) return 1;
        if (cy < 438) return 2;
        if (cy < 556) return 3;
        return 4;
      case 7: // 좌측 목록(1) → 우측 도식(2)
        return cx < 420 ? 1 : 2;
      case 8: // 스토리보드 5컷: 좌→우 5단계 파도
        if (cy < 170) return 0;
        if (cx < 280) return 1;
        if (cx < 520) return 2;
        if (cx < 760) return 3;
        if (cx < 1000) return 4;
        return 5;
      case 9: // 음악·연출 4구획
        if (cx < 640) return cy < 452 ? 1 : 2;
        return cy < 422 ? 2 : 3;
      case 10: // 강림 3단계: 좌 프로필(1) → 우 1·2·3단계(2~4)
        if (left < 425) return 1;
        if (cx < 710) return 2;
        if (cx < 970) return 3;
        return 4;
      case 11: // 캐릭터 6인: 좌→우 6컬럼
        if (cx < 222) return 1;
        if (cx < 402) return 2;
        if (cx < 697) return 3;
        if (cx < 877) return 4;
        if (cx < 1057) return 5;
        return 6;
      case 12: // 관계도 전체를 찢어지지 않게 하나의 블록으로 부드럽게 진입
        return 1;
      case 13: // 세계관 3층(이승·갈래길·저승): 행 단위로 좌우 짝지어 등장
        return cy < 310 ? 1 : cy < 478 ? 2 : 3;
      case 14: // 상단 3카드(1~3) + 하단 패널(4)
        if (cy >= 388) return 4;
        return cx < 440 ? 1 : cx < 840 ? 2 : 3;
      case 15: // 고증: 좌상 2카드(1~2) → 좌하 목록(3) → 우측 패널(3)
        if (cx >= 845) return 3;
        if (cy >= 410) return 2;
        return cx < 436 ? 1 : 2;
      case 16: // 미술: 상단 2카드(1~2) → 하단 작품 3점(3)
        if (cy >= 388) return 3;
        return cx < 640 ? 1 : 2;
      case 17: // IP 3기둥(1~3) → 하단 바(4)
        if (cy >= 568) return 4;
        return cx < 440 ? 1 : cx < 840 ? 2 : 3;
      case 18: // 로컬 협업 2단
        return cx < 640 ? 1 : 2;
      case 19: // 프랜차이즈: 상단 3구획(1~3) → 하단 바(4)
        if (cy >= 500) return 4;
        return cx < 438 ? 1 : cx < 840 ? 2 : 3;
      default:
        return cx < 640 ? 1 : 2;
    }
  }

  function applyBlockStagger(slideNum, dir) {
    if (!stageEl || prefersReducedMotion) return;
    const children = Array.from(stageEl.children);
    if (!children.length) return;

    // 5~6열 슬라이드(8장·11장)는 75ms, 일반 2~4구획 슬라이드는 105ms 리듬
    const stepMs = slideNum === 8 || slideNum === 11 ? 75 : 105;
    const entries = [];
    let maxBand = 0;

    children.forEach((el) => {
      const left = parseFloat(el.style.left) || 0;
      const top = parseFloat(el.style.top) || 0;
      const width = parseFloat(el.style.width) || 0;
      const height = parseFloat(el.style.height) || 0;
      const band = resolveSlideBand(slideNum, left, top, width, height);
      if (band < 0) return;
      if (band > maxBand) maxBand = band;
      entries.push({ el, band });
    });

    // 이전(←)으로 돌아갈 때는 수평 카드열(4, 5, 8, 11, 18장)을 우→좌 순서로 진입시켜 방향감 극대화
    const reverseHorizontal = dir < 0 && [4, 5, 8, 11, 18].includes(slideNum);

    // 이동 방향에 따른 뚜렷한 시작 오프셋 (1280px 좌표계 기준)
    const tx = dir > 0 ? "72px" : dir < 0 ? "-72px" : "0px";
    const ty = dir === 0 ? "26px" : "0px";

    entries.forEach(({ el, band }) => {
      let order = band;
      if (reverseHorizontal && band >= 1 && maxBand >= 2) {
        order = maxBand - band + 1;
      }
      el.classList.add("p-blk");
      el.style.setProperty("--blk-tx", tx);
      el.style.setProperty("--blk-ty", ty);
      el.style.setProperty("--blk-delay", `${order * stepMs}ms`);
    });

    stageEl.classList.add("is-animating");
    motionCleanupTimer = setTimeout(finishSlideMotion, maxBand * stepMs + 680);
  }

  // 안 B 팝업 열기·닫기
  function closeDetailModal() {
    if (!detailModal) return;
    detailModal.classList.remove("open");
    activeCtaAction = null;
  }

  function openDetailModal(item) {
    if (!detailModal) return;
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
            window.location.href = item.ctaHref;
          }
        };
      } else {
        detailCta.hidden = true;
      }
    }

    detailModal.classList.add("open");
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
        chip.className = "ppt-hotspot-chip";
        chip.textContent = item.hint || (item.action === "popup" ? "자세히 +" : "이동 ↗");
        btn.appendChild(chip);
      }

      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (stageEl.classList.contains("is-animating")) finishSlideMotion();
        if (item.action === "slide" && item.targetSlide) {
          renderSlide(item.targetSlide - 1, true);
        } else if (item.action === "link" && item.href) {
          if (item.newTab) window.open(item.href, "_blank", "noopener");
          else window.location.href = item.href;
        } else {
          openDetailModal(item);
        }
      });

      stageEl.appendChild(btn);
    });
  }

  function renderSlide(idx, updateHash) {
    if (!slides.length || !stageEl) return;
    const nextIdx = Math.max(0, Math.min(slides.length - 1, idx));
    if (nextIdx === curIdx) return;

    const prevIdx = curIdx;
    const dir = prevIdx === -1 ? 0 : nextIdx > prevIdx ? 1 : -1;

    // 이전 슬라이드가 있으면 방향성 퇴장 고스트로 부드럽게 밀어냄
    const hadPrev = prevIdx !== -1 && stageEl.innerHTML.trim().length > 0;
    const prevSnapshot = hadPrev ? stageEl.innerHTML : "";

    finishSlideMotion();
    closeDetailModal();

    if (hadPrev && ghostEl && !prefersReducedMotion) {
      ghostEl.innerHTML = `<div class="ppt-ghost-inner">${prevSnapshot}</div>`;
      ghostEl.style.setProperty("--ghost-tx", dir > 0 ? "-68px" : "68px");
      ghostEl.classList.add("is-leaving");
      ghostCleanupTimer = setTimeout(clearGhost, 400);
    }

    curIdx = nextIdx;
    const s = slides[curIdx];
    stageEl.innerHTML = s.html;
    renderHotspots(s.num);
    scaleStage();

    if (!prefersReducedMotion) {
      applyBlockStagger(s.num, dir);
    }

    if (counterEl) {
      counterEl.textContent = `${String(s.num).padStart(2, "0")} / ${slides.length}`;
    }
    if (prevBtn) prevBtn.disabled = curIdx === 0;
    if (nextBtn) nextBtn.disabled = curIdx === slides.length - 1;

    if (stripEl) {
      stripEl.querySelectorAll(".slide-num-btn").forEach((btn, i) => {
        btn.classList.toggle("active", i === curIdx);
      });
    }

    if (updateHash) {
      history.replaceState(null, "", `#s${String(s.num).padStart(2, "0")}`);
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
      if (stageEl && stageEl.classList.contains("is-animating")) {
        finishSlideMotion();
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && detailModal && detailModal.classList.contains("open")) {
      closeDetailModal();
      return;
    }
    if (detailModal && detailModal.classList.contains("open")) return;
    if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
    if (e.key === "ArrowLeft") renderSlide(curIdx - 1, true);
    if (e.key === "ArrowRight") renderSlide(curIdx + 1, true);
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

  const initFromHash = parseHashSlide();
  renderSlide(initFromHash !== null ? initFromHash : 0, false);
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
