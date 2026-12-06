// Main interactive logic for index.html
(() => {
  const D = window.GANGRIM_DATA;
  if (!D) return;

  // 1. Mobile Nav Toggle
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
    navLinks.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => navLinks.classList.remove("open"))
    );
  }

  // 2. Genre Pills
  const genrePills = document.getElementById("genrePills");
  if (genrePills) {
    genrePills.innerHTML = D.meta.genre.map((g) => `<span class="pill">${g}</span>`).join("");
  }

  // 3. Hero 3D/2D Toggle
  const heroStage = document.getElementById("heroStage");
  document.querySelectorAll("[data-hero-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-hero-mode]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      heroStage.classList.toggle("show-2d", btn.dataset.heroMode === "2d");
    });
  });

  // 4. Lightbox Utility
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");

  function openLightbox(src, caption = "") {
    lightboxImg.src = src;
    lightboxImg.alt = caption;
    lightboxCaption.textContent = caption;
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    document.body.style.overflow = "";
  }

  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox.classList.contains("open")) closeLightbox();
  });

  // 5. Research Tabs (Disney Cases / Korean Myths / 9-Version Matrix)
  document.querySelectorAll("[data-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-tab]").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".tab-pane").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(btn.dataset.tab).classList.add("active");
    });
  });

  // Disney Precedent Cards
  const stepLabels = ["이별", "출발", "유대", "새 가족"];
  document.getElementById("disneyGrid").innerHTML = D.research.disneyCases
    .map(
      (c) => `
    <article class="disney-card ${c.highlight ? "highlight" : ""}">
      <div class="disney-thumb" data-zoom="${c.img}" data-caption="${c.title} (${c.year})">
        <img src="${c.img}" alt="${c.title}" loading="lazy" />
      </div>
      <div class="disney-body">
        <div class="meta-yr">${c.year}</div>
        <h4>${c.title}</h4>
        <ul class="disney-steps">
          ${c.steps
            .map(
              (s, i) => `<li><span class="step-tag">${stepLabels[i]}</span><span>${s}</span></li>`
            )
            .join("")}
        </ul>
      </div>
    </article>`
    )
    .join("");

  // Myth Comparison Grid
  document.getElementById("mythGrid").innerHTML = D.research.mythComparison
    .map(
      (m) => `
    <article class="myth-card ${m.isOurs ? "ours" : ""}">
      <h4>${m.name}</h4>
      <p class="myth-orig">${m.original}</p>
      <span class="myth-badge">${m.barrier}</span>
    </article>`
    )
    .join("");

  // 9-Version Matrix
  const featuredSet = new Set(D.research.featuredVariants);
  document.getElementById("variantMatrix").innerHTML = `
    <table class="variant-table">
      <thead>
        <tr>
          <th>서사 단락 (〈차사본풀이〉 아홉 판본 비교)</th>
          ${D.research.variants
            .map(
              (v, idx) =>
                `<th class="${featuredSet.has(idx) ? "col-featured" : ""}">${v}${
                  featuredSet.has(idx) ? "<br/><small>★ 선정</small>" : ""
                }</th>`
            )
            .join("")}
        </tr>
      </thead>
      <tbody>
        ${D.research.variantRows
          .map(
            (r) => `
          <tr>
            <td><strong>${r.group}</strong><br/><span style="color:var(--ink-muted); font-size:0.8rem;">${r.label}</span></td>
            ${r.vals
              .map(
                (val, idx) =>
                  `<td class="${featuredSet.has(idx) ? "col-featured" : ""}">${
                    val
                      ? '<span class="dot-yes" title="포함"></span>'
                      : '<span class="dot-no" title="미포함"></span>'
                  }</td>`
              )
              .join("")}
          </tr>`
          )
          .join("")}
      </tbody>
    </table>`;
  document.getElementById("variantSource").textContent = "출처: " + D.research.variantSource;

  // 6. Cast Grid (opens dedicated character.html?id=...)
  const castGrid = document.getElementById("castGrid");
  castGrid.innerHTML = D.characters
    .map((c, idx) => {
      const isFeatured = idx === 0;
      const isVillain = c.group === "villain";
      return `
      <a class="char-card ${isFeatured ? "featured" : ""}" href="character.html?id=${c.id}">
        <div class="char-media">
          <span class="char-badge ${isVillain ? "villain" : ""}">${c.groupLabel}</span>
          <img class="art-3d" src="${c.defaultImg3d}" alt="${c.name} 3D 렌더" loading="lazy" />
          <img class="art-2d" src="${c.defaultImg2d}" alt="${c.name} 2D 원화" loading="lazy" />
          <span class="char-swap-hint">${c.cardStageLabel || "2D ↔ 3D"}</span>
        </div>
        <div class="char-info">
          <div class="char-name-row">
            <h3 class="char-name">${c.name}</h3>
            <span class="char-en">${c.enName}</span>
          </div>
          <div class="char-role">${c.role}</div>
          <p class="char-tagline">${isFeatured ? c.summary : c.tagline}</p>
          <span class="char-cta">${
            isFeatured ? "3단계 성장 · 2D/3D 슬라이더 보기 →" : "캐릭터 바이블 · 2D/3D 비교 →"
          }</span>
        </div>
      </a>`;
    })
    .join("");

  document.querySelectorAll("[data-cast-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-cast-mode]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      castGrid.classList.toggle("mode-2d", btn.dataset.castMode === "2d");
    });
  });

  // 7. Interactive Relationship Map
  const relItemsLeft = [
    {
      id: "chiwon",
      linkId: "gangrim",
      name: "치원 원님",
      sub: "능력은 인정하나 마음은 모르는 이승의 상사",
      avatar: "assets/characters/gangrim-1-2d.webp",
      tag: "이승의 결핍 · 이해",
      copy: "강림의 뛰어난 실무 능력을 알아보지만 개인적 결핍과 그리움까지는 채워 주지 못하는 상사. 여정에서 만난 저승왕 라온과 선명히 대비됩니다."
    },
    {
      id: "gangsuk",
      linkId: "gangsuk",
      name: "가택신 강숙 · 강식",
      sub: "당연하게 여기던 집의 돌봄",
      avatar: "assets/characters/gangsuk-3d.webp",
      tag: "이승의 남은 가족 · 돌봄",
      copy: "세 오빠를 찾겠다며 집을 떠나면서 강림이 소홀히 대했던 보호자들. 저승 여정 중 빈자리를 깨닫고, 결말에 저승 새집으로 함께 이주해 진정한 한 식구가 됩니다."
    },
    {
      id: "brothers",
      linkId: "gangrim",
      name: "세 오빠 (강산·강해·강천)",
      sub: "옥 윷을 나눠 가진, 되찾고 싶은 잃어버린 가족",
      avatar: "assets/storyboard/act1.webp",
      tag: "여정의 출발점 · 가족",
      copy: "가미 부인의 가짜 적패지로 대신 바쳐져 오래전 세상을 떠났던 세 오빠. 강림은 이들을 되살리려는 유혹을 거부하는 대신, 차사가 되어 저승에서 영원히 다시 만납니다."
    }
  ];

  const relItemsRight = [
    {
      id: "raon",
      linkId: "raon",
      name: "저승왕 라온",
      sub: "결핍을 알아보고 길을 맡기는 어른 (이해)",
      avatar: "assets/characters/raon-3d.webp",
      tag: "여정의 멘토 · 이해와 인정",
      copy: "목검 대련으로 강림의 실력을 인정해 조사 임무를 부여하고, 잔치 밤 강림의 불안을 위로합니다. 결말에는 강림을 저승의 공주이자 새 가족으로 맞아들입니다."
    },
    {
      id: "naru",
      linkId: "naru",
      name: "선배 차사 나루",
      sub: "혼자 일하던 강림에게 보여 준 동료의 일 (돌봄)",
      avatar: "assets/characters/naru-3d.webp",
      tag: "여정의 동료 · 돌봄과 연대",
      copy: "우는 아이를 달래고 망자 한 사람 한 사람의 마음을 살피는 태도로, 강림이 '실무 능력' 너머의 '돌봄'을 깨닫게 해 주는 저승 본청의 선배."
    },
    {
      id: "sapsal",
      linkId: "seolgi",
      name: "세 삽살개 (설기·시루·절미)",
      sub: "세 오빠의 삶을 대신 산 새 길동무 (가족)",
      avatar: "assets/characters/seolgi-3d.webp",
      tag: "여정의 길동무 · 선택으로 맺은 연대",
      copy: "정체는 가미 부인의 삼형제이나, 대신 누린 삶에 부채감을 느끼고 어머니의 회유를 뿌리친 채 강림을 구해 내는 결정적 반전의 동반자들."
    },
    {
      id: "gami",
      linkId: "gami",
      name: "가미 부인 (거울상)",
      sub: "같은 그리움, 남을 희생시키는 메인 빌런",
      avatar: "assets/characters/gami-3d.webp",
      tag: "강림 ↔ 가미 부인 · 거울상 대비",
      copy: "가족과 함께하고 싶다는 같은 그리움을 품었으나, 타인의 수명을 빼앗는 극단적 집착으로 치달은 강림의 그림자. 오빠들을 되살려 주겠다는 제안을 거절하며 강림의 성장이 완성됩니다.",
      villain: true
    }
  ];

  function renderRelList(el, items) {
    el.innerHTML = items
      .map(
        (it) => `
      <button class="rel-node ${it.villain ? "villain active" : ""}" data-rel="${it.id}">
        <div class="rel-avatar"><img src="${it.avatar}" alt="${it.name}" loading="lazy" /></div>
        <div>
          <div class="rel-node-title">${it.name}</div>
          <div class="rel-node-sub">${it.sub}</div>
        </div>
      </button>`
      )
      .join("");
  }

  renderRelList(document.getElementById("relLeft"), relItemsLeft);
  renderRelList(document.getElementById("relRight"), relItemsRight);

  const allRel = [...relItemsLeft, ...relItemsRight];
  document.querySelectorAll(".rel-node").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".rel-node").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const item = allRel.find((x) => x.id === btn.dataset.rel);
      if (!item) return;
      document.getElementById("relTag").textContent = item.tag;
      document.getElementById("relCopy").textContent = item.copy;
      document.getElementById("relLink").href = `character.html?id=${item.linkId}`;
    });
  });

  // 8. 5-Act Storyboard
  document.getElementById("actsGrid").innerHTML = D.storyActs
    .map(
      (a) => `
    <article class="act-card">
      <div class="act-img" data-zoom="${a.img}" data-caption="${a.act} · ${a.title} — ${a.caption}">
        <img src="${a.img}" alt="${a.act} 스토리보드" loading="lazy" />
      </div>
      <div class="act-body">
        <div class="act-label">${a.num} · ${a.act}</div>
        <h3 class="act-title">${a.title}</h3>
        <ul class="act-beats">
          ${a.beats.map((b) => `<li>${b}</li>`).join("")}
        </ul>
      </div>
    </article>`
    )
    .join("");

  // 9. Musical Numbers + Leitmotif Timeline
  document.getElementById("gangrimSongs").innerHTML = D.songs.gangrim
    .map(
      (s) => `
    <article class="song-card main-song">
      <div class="song-top">
        <span class="song-type">${s.type}</span>
        <span class="song-ko">${s.ko}</span>
      </div>
      <h4 class="song-en">${s.en}</h4>
      <p class="song-desc">${s.desc}</p>
    </article>`
    )
    .join("");

  document.getElementById("charSongsGrid").innerHTML = D.songs.characters
    .map(
      (s) => `
    <article class="song-card">
      <div class="char-song-head">
        <div>
          <span class="song-type">${s.type}</span>
          <div style="font-size:0.78rem; color:var(--ink-light); font-weight:700;">${s.singer}</div>
        </div>
        <a href="character.html?id=${s.charId}" class="char-song-avatar" title="${s.singer} 바이블 보기">
          <img src="${s.avatar}" alt="${s.singer}" loading="lazy" />
        </a>
      </div>
      <h4 class="song-en" style="font-size:1.08rem;">${s.en}</h4>
      <div class="song-ko" style="margin-bottom:8px;">${s.ko}</div>
      <p class="song-desc">${s.desc}</p>
    </article>`
    )
    .join("");

  const tl = D.songs.timeline;
  document.getElementById("leitmotifGrid").innerHTML = `
    <div></div>
    ${tl.map((t) => `<div class="lm-act">${t.act}</div>`).join("")}
    <div class="row-label">I Want Song</div>
    ${tl
      .map((t) =>
        t.iwant ? `<div class="lm-dot crimson">${t.iwant}</div>` : `<div class="lm-empty"></div>`
      )
      .join("")}
    <div class="row-label">Main Theme</div>
    ${tl
      .map((t) =>
        t.main ? `<div class="lm-dot">${t.main}</div>` : `<div class="lm-empty"></div>`
      )
      .join("")}
  `;

  // 10. World Realm Switcher + Customs + Historical Records
  const realmTabs = document.getElementById("realmTabs");
  const realmPanel = document.getElementById("realmPanel");

  function renderRealm(realmId) {
    const r = D.world.realms.find((x) => x.id === realmId) || D.world.realms[0];
    realmTabs.querySelectorAll(".realm-btn").forEach((b) =>
      b.classList.toggle("active", b.dataset.realm === r.id)
    );
    realmPanel.innerHTML = `
      <div class="realm-gallery ${r.images.length > 1 ? "two-up" : ""}">
        ${r.images
          .map(
            (img) => `
          <figure class="realm-figure" data-zoom="${img.src}" data-caption="${img.title} — ${img.caption}">
            <img src="${img.src}" alt="${img.title}" />
            <figcaption><strong>${img.title}</strong>${img.caption}</figcaption>
          </figure>`
          )
          .join("")}
      </div>
      <div class="realm-card">
        <div class="realm-en">${r.en}</div>
        <h3>${r.name}</h3>
        <div class="realm-palette">${r.palette}</div>
        <p class="realm-desc">${r.desc}</p>
        <div class="rule-box">
          <h4>${r.ruleTitle}</h4>
          <p class="rule-sub">${r.ruleSummary}</p>
          <ul>${r.ruleBullets.map((b) => `<li>${b}</li>`).join("")}</ul>
        </div>
      </div>`;
    bindZoomTriggers(realmPanel);
  }

  realmTabs.innerHTML = D.world.realms
    .map(
      (r, idx) =>
        `<button class="realm-btn ${idx === 0 ? "active" : ""}" data-realm="${r.id}">${r.name} · ${r.en}</button>`
    )
    .join("");
  realmTabs.querySelectorAll(".realm-btn").forEach((btn) =>
    btn.addEventListener("click", () => renderRealm(btn.dataset.realm))
  );
  renderRealm("living");

  document.getElementById("customsStrip").innerHTML = D.world.customs
    .map(
      (c) => `
    <article class="custom-card">
      <div class="custom-tag">${c.tag}</div>
      <h4>${c.title}</h4>
      <p><strong style="color:#ffffff;">원형:</strong> ${c.from}<br/>${c.to}</p>
    </article>`
    )
    .join("");

  document.getElementById("histGrid").innerHTML = D.world.historicalRecords
    .map(
      (h) => `
    <article class="hist-card">
      <div class="hist-thumb" data-zoom="${h.img}" data-caption="${h.title} (${h.subtitle}) — ${h.source}">
        <img src="${h.img}" alt="${h.title}" loading="lazy" />
      </div>
      <div class="hist-body">
        <span class="hist-num">RECORD ${h.num}</span>
        <h4>${h.title}</h4>
        <div class="hist-sub">${h.subtitle}</div>
        <p>${h.desc}</p>
        <div class="hist-src">${h.source}</div>
      </div>
    </article>`
    )
    .join("");

  // 11. IP Rights & Expansion
  document.getElementById("ipRightsGrid").innerHTML = D.ipStrategy.rights
    .map(
      (r) => `
    <article class="ip-card">
      <div class="ip-visual" data-zoom="${r.img}" data-caption="${r.type} · ${r.title} (${r.imgNote})">
        <img src="${r.img}" alt="${r.title}" loading="lazy" />
      </div>
      <div class="ip-body">
        <div class="ip-meta">
          <span class="ip-type">${r.type}</span>
          <span class="ip-num">${r.num}</span>
        </div>
        <h3>${r.title}</h3>
        <p>${r.desc}</p>
      </div>
    </article>`
    )
    .join("");

  document.getElementById("casePhotos").innerHTML = D.ipStrategy.precedents
    .map(
      (p) => `
    <figure class="case-photo" data-zoom="${p.img}" data-caption="${p.title} — ${p.desc}">
      <img src="${p.img}" alt="${p.title}" loading="lazy" />
      <figcaption>${p.title}</figcaption>
    </figure>`
    )
    .join("");

  document.getElementById("localPlanList").innerHTML = D.ipStrategy.localLaunch
    .map((p) => `<div class="plan-item"><strong>${p.title}</strong><span>${p.desc}</span></div>`)
    .join("");

  document.getElementById("mascotPlanList").innerHTML = D.ipStrategy.mascot
    .map((p) => `<div class="plan-item mascot"><strong>${p.title}</strong><span>${p.desc}</span></div>`)
    .join("");

  document.getElementById("roadmapGrid").innerHTML = D.ipStrategy.roadmap
    .map(
      (r) => `
    <article class="roadmap-card">
      <div class="roadmap-top">
        <span class="roadmap-phase">${r.phase}</span>
        <span class="roadmap-num">${r.num}</span>
      </div>
      <h4>${r.title}</h4>
      <p>${r.desc}</p>
    </article>`
    )
    .join("");

  // 12. 20-Slide Deck Viewer
  let currentSlide = 0;
  const deckImg = document.getElementById("deckImg");
  const deckCounter = document.getElementById("deckCounter");
  const deckTitle = document.getElementById("deckTitle");
  const deckNoteText = document.getElementById("deckNoteText");
  const deckThumbs = document.getElementById("deckThumbs");
  const deckNote = document.getElementById("deckNote");

  deckThumbs.innerHTML = D.slides
    .map(
      (s, i) => `
    <button class="deck-thumb ${i === 0 ? "active" : ""}" data-slide="${i}" title="${s.num}장: ${s.title}">
      <img src="assets/slides/slide-${String(s.num).padStart(2, "0")}.webp" alt="슬라이드 ${s.num}" loading="lazy" />
    </button>`
    )
    .join("");

  function showSlide(idx) {
    currentSlide = (idx + D.slides.length) % D.slides.length;
    const s = D.slides[currentSlide];
    const src = `assets/slides/slide-${String(s.num).padStart(2, "0")}.webp`;
    deckImg.src = src;
    deckImg.alt = `슬라이드 ${s.num}: ${s.title}`;
    deckCounter.textContent = `${String(s.num).padStart(2, "0")} / ${D.slides.length}`;
    deckTitle.textContent = `${s.num}장 · ${s.title}`;
    deckNoteText.textContent = s.note;
    deckThumbs.querySelectorAll(".deck-thumb").forEach((t, i) =>
      t.classList.toggle("active", i === currentSlide)
    );
  }

  document.getElementById("prevSlide").addEventListener("click", () => showSlide(currentSlide - 1));
  document.getElementById("nextSlide").addEventListener("click", () => showSlide(currentSlide + 1));
  deckThumbs.querySelectorAll(".deck-thumb").forEach((btn) =>
    btn.addEventListener("click", () => showSlide(Number(btn.dataset.slide)))
  );

  const openCurrentSlideZoom = () => {
    const s = D.slides[currentSlide];
    openLightbox(
      `assets/slides/slide-${String(s.num).padStart(2, "0")}.webp`,
      `${s.num}장 · ${s.title} — ${s.note}`
    );
  };
  document.getElementById("deckStage").addEventListener("click", openCurrentSlideZoom);
  document.getElementById("zoomSlide").addEventListener("click", openCurrentSlideZoom);

  document.getElementById("toggleNoteBtn").addEventListener("click", (e) => {
    const hidden = deckNote.style.display === "none";
    deckNote.style.display = hidden ? "block" : "none";
    e.target.textContent = hidden ? "발표 요지 숨기기" : "발표 요지 보기";
  });

  document.addEventListener("keydown", (e) => {
    if (lightbox.classList.contains("open")) return;
    if (e.key === "ArrowRight") showSlide(currentSlide + 1);
    if (e.key === "ArrowLeft") showSlide(currentSlide - 1);
  });

  showSlide(0);

  // Bind all zoomable images
  function bindZoomTriggers(root = document) {
    root.querySelectorAll("[data-zoom]").forEach((el) => {
      if (el.dataset.zoomBound) return;
      el.dataset.zoomBound = "1";
      el.addEventListener("click", () => openLightbox(el.dataset.zoom, el.dataset.caption || ""));
    });
  }
  bindZoomTriggers(document);
})();
