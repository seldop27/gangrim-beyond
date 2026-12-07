// 메인 페이지 컨트롤러: 히어로 자동재생 크로스페이드 + PPT v24 1:1 HTML 20장 + 캐릭터 바이블 7박스
(() => {
  // 1. Hero Background Autoplay Crossfade (순수 opacity 전환 · 백그라운드 탭 자동 정지)
  const heroSlides = document.querySelectorAll(".hero-bg-slide");
  const heroDots = document.querySelectorAll(".hero-dot");
  const heroPrev = document.getElementById("heroPrev");
  const heroNext = document.getElementById("heroNext");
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
  if (heroPrev) {
    heroPrev.addEventListener("click", () => {
      setHeroScene(heroIdx - 1);
      startHeroAuto();
    });
  }
  if (heroNext) {
    heroNext.addEventListener("click", () => {
      setHeroScene(heroIdx + 1);
      startHeroAuto();
    });
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopHeroAuto();
    else startHeroAuto();
  });

  startHeroAuto();

  // 2. PPT v24 1:1 Native HTML Slide Viewer
  const slides = window.PPT_SLIDES || [];
  const frameEl = document.getElementById("pptFrame");
  const stageEl = document.getElementById("pptStage");
  const singleWrap = document.getElementById("pptSingleWrap");
  const allWrap = document.getElementById("pptAllWrap");
  const counterEl = document.getElementById("slideCounter");
  const prevBtn = document.getElementById("slidePrevBtn");
  const nextBtn = document.getElementById("slideNextBtn");
  const modeBtn = document.getElementById("slideModeBtn");
  const stripEl = document.getElementById("slideStrip");

  let curIdx = 0;
  let allMode = false;

  function parseHashSlide() {
    const m = window.location.hash.match(/^#s(\d{1,2})$/i);
    if (!m) return null;
    const n = parseInt(m[1], 10);
    if (n >= 1 && n <= slides.length) return n - 1;
    return null;
  }

  function scaleStage(frame, stage) {
    if (!frame || !stage) return;
    const w = frame.clientWidth;
    if (!w) return;
    const scale = w / 1280;
    stage.style.transform = `scale(${scale})`;
  }

  function scaleAllVisible() {
    if (!allMode) {
      scaleStage(frameEl, stageEl);
    } else if (allWrap) {
      allWrap.querySelectorAll(".ppt-frame").forEach((fr) => {
        scaleStage(fr, fr.querySelector(".ppt-stage"));
      });
    }
  }

  function renderSlide(idx, updateHash) {
    if (!slides.length || !stageEl) return;
    curIdx = Math.max(0, Math.min(slides.length - 1, idx));
    const s = slides[curIdx];
    stageEl.innerHTML = s.html;
    scaleStage(frameEl, stageEl);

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

  function toggleAllMode() {
    allMode = !allMode;
    if (modeBtn) {
      modeBtn.classList.toggle("active", allMode);
      modeBtn.textContent = allMode ? "한 장씩 보기" : "전체 펼치기";
    }
    if (singleWrap) singleWrap.style.display = allMode ? "none" : "block";
    if (allWrap) {
      allWrap.style.display = allMode ? "flex" : "none";
      if (allMode && !allWrap.dataset.built) {
        allWrap.innerHTML = slides
          .map(
            (s) => `
          <div class="slide-all-item" id="all-s${String(s.num).padStart(2, "0")}">
            <div class="slide-all-tag">${String(s.num).padStart(2, "0")} / ${slides.length}</div>
            <div class="ppt-frame">
              <div class="ppt-stage">${s.html}</div>
            </div>
          </div>`
          )
          .join("");
        allWrap.dataset.built = "1";
      } else if (!allMode && allWrap.dataset.built) {
        allWrap.innerHTML = "";
        delete allWrap.dataset.built;
      }
    }
    if (prevBtn) prevBtn.style.display = allMode ? "none" : "";
    if (nextBtn) nextBtn.style.display = allMode ? "none" : "";
    scaleAllVisible();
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
        if (allMode) toggleAllMode();
        renderSlide(Number(btn.dataset.idx), true);
      });
    });
  }

  if (prevBtn) prevBtn.addEventListener("click", () => renderSlide(curIdx - 1, true));
  if (nextBtn) nextBtn.addEventListener("click", () => renderSlide(curIdx + 1, true));
  if (modeBtn) modeBtn.addEventListener("click", toggleAllMode);

  document.addEventListener("keydown", (e) => {
    if (allMode || e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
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
    resizeTimer = setTimeout(scaleAllVisible, 40);
  });

  const initFromHash = parseHashSlide();
  renderSlide(initFromHash !== null ? initFromHash : 0, false);
  if (initFromHash !== null) {
    const sec = document.getElementById("slides");
    if (sec) sec.scrollIntoView();
  }

  // 3. Character Bible Boxes Only (7개 — 설기·시루·절미 통합, 부가 설명·배지 0개)
  const castGrid = document.getElementById("castGrid");
  const chars = (window.GANGRIM_DATA && window.GANGRIM_DATA.characters) || [];
  if (castGrid && chars.length) {
    castGrid.innerHTML = chars
      .map(
        (c) => `
      <a class="cast-box" href="character.html?id=${c.id}">
        <div class="cast-box-visual${c.isTrio ? " is-trio" : ""}">
          <img src="${c.imgCutout}" alt="${c.name}" />
        </div>
        <div class="cast-box-name">
          <span>${c.name}</span>
          <span class="cast-box-arrow" aria-hidden="true">→</span>
        </div>
      </a>`
      )
      .join("");
  }
})();
