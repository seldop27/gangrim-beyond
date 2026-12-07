// 메인 페이지 컨트롤러: 히어로 자동재생 크로스페이드 + PPT v24 1:1 HTML 20장 (구획별 순차 모션) + 캐릭터 바이블 6박스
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

  // 2. PPT v24 1:1 Native HTML Slide Viewer + 구획별 순차 등장 모션
  const slides = window.PPT_SLIDES || [];
  const frameEl = document.getElementById("pptFrame");
  const stageEl = document.getElementById("pptStage");
  const counterEl = document.getElementById("slideCounter");
  const prevBtn = document.getElementById("slidePrevBtn");
  const nextBtn = document.getElementById("slideNextBtn");
  const stripEl = document.getElementById("slideStrip");

  let curIdx = 0;
  let motionCleanupTimer = null;
  const seenSlides = new Set();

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
    stageEl.style.transform = `scale(${w / 1280})`;
  }

  function finishSlideMotion() {
    if (motionCleanupTimer) {
      clearTimeout(motionCleanupTimer);
      motionCleanupTimer = null;
    }
    if (!stageEl) return;
    stageEl.classList.remove("is-animating");
    stageEl.querySelectorAll(".p-blk").forEach((el) => {
      el.classList.remove("p-blk");
      el.style.removeProperty("--blk-delay");
    });
  }

  // 각 슬라이드의 HTML 요소를 위치 기반으로 3~4개 구획(헤더 → 좌측/상단 → 중앙 → 우측/하단)으로 묶어 순차 등장
  function applyBlockStagger(slideNum) {
    if (!stageEl || prefersReducedMotion) return;
    const children = Array.from(stageEl.children);
    if (!children.length) return;

    // 1장(표지)은 타이틀 → 메타라인 순서, 본문 장은 상단 헤더 즉시 + 콘텐츠 구획별 순차
    let maxBand = 0;
    children.forEach((el) => {
      const left = parseFloat(el.style.left) || 0;
      const top = parseFloat(el.style.top) || 0;
      const width = parseFloat(el.style.width) || 0;
      const height = parseFloat(el.style.height) || 0;

      // 전체 배경 이미지(1280x720)나 하단 바닥글은 즉시 표시
      if ((width >= 1200 && height >= 680) || top >= 650) {
        return;
      }

      let band = 0;
      if (slideNum === 1) {
        // 표지: 상단/장식(0) → 대제목(1) → 장르 태그(2) → 하단 메타(3)
        if (top < 120 || left >= 640 && top < 430) band = 0;
        else if (top < 430) band = 1;
        else if (top < 510) band = 2;
        else band = 3;
      } else {
        // 본문 슬라이드: 상단 헤더/제목(top < 130) 즉시(0)
        // 본문 영역(top >= 130): 좌측/상단 블록 → 중앙/우측 블록 순차
        if (top < 130) {
          band = 0;
        } else if (width >= 900) {
          // 가로 전체를 쓰는 블록은 세로 구간으로 분배
          band = top < 340 ? 1 : top < 500 ? 2 : 3;
        } else {
          // 2단·3단 구획 슬라이드: 왼쪽 컬럼(1) → 가운데/오른쪽 컬럼(2~3)
          const cx = left + width * 0.5;
          if (cx < 490) {
            band = top < 400 ? 1 : 2;
          } else if (cx < 860) {
            band = top < 400 ? 2 : 3;
          } else {
            band = 3;
          }
        }
      }

      if (band > maxBand) maxBand = band;
      el.classList.add("p-blk");
      el.style.setProperty("--blk-delay", `${band * 85}ms`);
    });

    stageEl.classList.add("is-animating");
    // 애니메이션 완료 후 클래스 정리 (GPU 레이어 즉시 반환)
    motionCleanupTimer = setTimeout(finishSlideMotion, maxBand * 85 + 460);
  }

  function renderSlide(idx, updateHash) {
    if (!slides.length || !stageEl) return;
    finishSlideMotion();
    curIdx = Math.max(0, Math.min(slides.length - 1, idx));
    const s = slides[curIdx];
    stageEl.innerHTML = s.html;
    scaleStage();

    // 처음 보는 슬라이드 진입 시 구획별 순차 등장 (이미 본 슬라이드 재방문 시에도 가볍게 순차, 클릭하면 즉시 완료)
    const shouldAnimate = !prefersReducedMotion && (!seenSlides.has(s.num) || updateHash);
    seenSlides.add(s.num);
    if (shouldAnimate) {
      applyBlockStagger(s.num);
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

  // 순차 등장 도중 슬라이드를 클릭하면 기다림 없이 즉시 전체 펼침
  if (frameEl) {
    frameEl.addEventListener("click", () => {
      if (stageEl && stageEl.classList.contains("is-animating")) {
        finishSlideMotion();
      }
    });
  }

  document.addEventListener("keydown", (e) => {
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
