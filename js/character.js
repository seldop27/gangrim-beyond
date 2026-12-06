// Character Bible & 2D <-> 3D Comparison Slider logic for character.html
(() => {
  const D = window.GANGRIM_DATA;
  if (!D) return;

  const params = new URLSearchParams(window.location.search);
  const charId = params.get("id") || "gangrim";
  const char = D.characters.find((c) => c.id === charId) || D.characters[0];

  document.title = `${char.name} (${char.enName}) | 강림 캐릭터 바이블`;

  // Populate Basic Profile
  document.getElementById("charGroup").textContent = char.groupLabel;
  document.getElementById("charName").textContent = char.name;
  document.getElementById("charEn").textContent = char.enName;
  document.getElementById("charTagline").textContent = char.tagline;
  document.getElementById("charSummary").textContent = char.summary;

  document.getElementById("profileChips").innerHTML = [
    ["역할", char.role],
    ["원전 모티프", char.motif],
    ["나이 · 성별", `${char.age} · ${char.gender}`],
    ["상징 소품", char.symbol]
  ]
    .map(([k, v]) => `<div class="profile-chip"><span style="opacity:0.7; margin-right:6px;">${k}</span><strong>${v}</strong></div>`)
    .join("");

  const bibleRows = [
    ["정체성", char.bible.identity],
    ["핵심 욕구", char.bible.desire],
    ["결핍 · 취약점", char.bible.flaw],
    ["내적 갈등", char.bible.conflict],
    ["변화 요인", char.bible.turningPoint],
    ["특기 · 능력", char.bible.ability],
    ["목소리 · 말투", char.bible.voice]
  ];

  document.getElementById("bibleAttrs").innerHTML = bibleRows
    .map(([title, body]) => `<div class="bible-attr"><strong>${title}</strong><span>${body}</span></div>`)
    .join("");

  // Relations
  document.getElementById("relLinksGrid").innerHTML = char.relations
    .map((rel) => {
      const target = D.characters.find((c) => c.id === rel.target);
      if (!target) return "";
      return `
      <a class="rel-link-item" href="character.html?id=${target.id}">
        <div style="display:flex; align-items:center; gap:12px;">
          <img class="rel-avatar" src="${target.avatar || target.defaultImg3d}" alt="${target.name}" />
          <div>
            <div style="font-weight:800; color:var(--navy); font-size:0.92rem;">${target.name} <span style="font-weight:600; color:var(--ink-faint); font-size:0.78rem;">· ${target.enName}</span></div>
            <div style="font-size:0.82rem; color:var(--ink-body); word-break:keep-all;">${rel.label}</div>
          </div>
        </div>
        <span style="color:var(--navy); font-weight:800;">→</span>
      </a>`;
    })
    .join("");

  // Comparison Slider Elements
  const img2d = document.getElementById("img2d");
  const img3d = document.getElementById("img3d");
  const overlay = document.getElementById("compareOverlay");
  const divider = document.getElementById("compareDivider");
  const handle = document.getElementById("compareHandle");
  const range = document.getElementById("compareRange");

  function setSlider(pct) {
    const clamped = Math.max(0, Math.min(100, Number(pct)));
    overlay.style.clipPath = `inset(0 ${100 - clamped}% 0 0)`;
    divider.style.left = `${clamped}%`;
    handle.style.left = `${clamped}%`;
    range.value = clamped;
    document.querySelectorAll("[data-preset]").forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.preset) === clamped);
    });
  }

  range.addEventListener("input", (e) => setSlider(e.target.value));
  document.querySelectorAll("[data-preset]").forEach((btn) =>
    btn.addEventListener("click", () => setSlider(btn.dataset.preset))
  );

  // Gangrim 3-Stage Evolution Support
  const stagePills = document.getElementById("stagePills");
  const stageNoteBox = document.getElementById("stageNoteBox");
  const stageNoteTitle = document.getElementById("stageNoteTitle");
  const stageNoteText = document.getElementById("stageNoteText");

  function loadImages(src2d, src3d, altPrefix) {
    img2d.src = src2d;
    img2d.alt = `${altPrefix} 2D 원화`;
    img3d.src = src3d;
    img3d.alt = `${altPrefix} 3D 렌더`;
  }

  if (char.stages && char.stages.length > 0) {
    stagePills.style.display = "flex";
    stageNoteBox.style.display = "block";
    stagePills.innerHTML = char.stages
      .map(
        (st, idx) =>
          `<button class="stage-pill ${idx === 2 ? "active" : ""}" data-stage="${st.id}">${st.label}</button>`
      )
      .join("");

    const selectStage = (st) => {
      stagePills.querySelectorAll(".stage-pill").forEach((b) =>
        b.classList.toggle("active", b.dataset.stage === st.id)
      );
      loadImages(st.img2d, st.img3d, `${char.name} ${st.label}`);
      stageNoteTitle.textContent = `${st.label} — ${st.subtitle}`;
      stageNoteText.textContent = st.desc;
    };

    stagePills.querySelectorAll(".stage-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        const st = char.stages.find((s) => s.id === btn.dataset.stage);
        if (st) selectStage(st);
      });
    });

    // Default to Stage 3 (차사 좌정)
    selectStage(char.stages[2]);
  } else {
    loadImages(char.defaultImg2d, char.defaultImg3d, char.name);
  }

  setSlider(50);

  // Bottom 9-Character Switcher Rail
  document.getElementById("castRail").innerHTML = D.characters
    .map(
      (c) => `
    <a class="cast-rail-item ${c.id === char.id ? "active" : ""}" href="character.html?id=${c.id}">
      <img src="${c.avatar || c.defaultImg3d}" alt="${c.name}" loading="lazy" />
      <span>${c.name.split(" ")[0]}</span>
    </a>`
    )
    .join("");
})();
