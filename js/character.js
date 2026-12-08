// Character Bible Detail Page (character.html — 화이트 아트보드 호버 3D · 대사 · 가택신/삽살개 통합)
(() => {
  const D = window.GANGRIM_DATA;
  if (!D) return;

  const params = new URLSearchParams(window.location.search);
  const rawId = params.get("id") || "gangrim";

  // 통합 그룹 멤버 ID(?id=gangsuk|gangsik|seolgi|siru|jeolmi) → 해당 그룹 페이지 + 멤버 탭 자동 매핑
  let char = D.characters.find((c) => c.id === rawId);
  let initMemberId = params.get("member") || null;
  if (!char) {
    for (const c of D.characters) {
      if (c.members && c.members.some((m) => m.id === rawId)) {
        char = c;
        initMemberId = rawId;
        break;
      }
    }
  }
  if (!char) char = D.characters[0];

  const stageBox = document.getElementById("charStageBox");
  const img2d = document.getElementById("img2d");
  const img3d = document.getElementById("img3d");
  const quoteEl = document.getElementById("charQuote");
  const stagePills = document.getElementById("stagePills");
  const stageNoteBox = document.getElementById("stageNoteBox");
  const stageNoteTitle = document.getElementById("stageNoteTitle");
  const stageNoteText = document.getElementById("stageNoteText");

  // 터치 기기(모바일/태블릿)에서는 이미지를 가볍게 탭해 3D 모습 확인 (데스크톱은 CSS :hover 자동 전환)
  if (stageBox) {
    stageBox.addEventListener("click", () => {
      if (window.matchMedia("(hover: none)").matches) {
        stageBox.classList.toggle("is-3d");
      }
    });
    stageBox.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        stageBox.classList.toggle("is-3d");
      }
    });
  }

  function loadImages(src2d, src3d, altPrefix) {
    if (stageBox) stageBox.classList.remove("is-3d");
    img2d.src = src2d;
    img2d.alt = altPrefix;
    img3d.src = src3d;
    img3d.alt = altPrefix;
  }

  function setQuote(text) {
    if (!quoteEl) return;
    if (text) {
      quoteEl.textContent = text;
      quoteEl.style.display = "block";
    } else {
      quoteEl.style.display = "none";
    }
  }

  function renderProfile(profileObj, relations) {
    document.title = `${profileObj.name} | 강림 캐릭터 바이블`;
    document.getElementById("charName").textContent = profileObj.name;
    document.getElementById("charEn").textContent = profileObj.enName;
    setQuote(profileObj.quote);
    document.getElementById("charTagline").textContent = profileObj.tagline;
    document.getElementById("charSummary").textContent = profileObj.summary;

    document.getElementById("profileChips").innerHTML = [
      ["역할", profileObj.role],
      ["원전 모티프", profileObj.motif],
      ["나이 · 성별", `${profileObj.age} · ${profileObj.gender}`],
      ["상징 소품", profileObj.symbol]
    ]
      .map(([k, v]) => `<div class="profile-chip"><span>${k}</span><strong>${v}</strong></div>`)
      .join("");

    const bibleRows = [
      ["정체성", profileObj.bible.identity],
      ["핵심 욕구", profileObj.bible.desire],
      ["결핍 · 취약점", profileObj.bible.flaw],
      ["내적 갈등", profileObj.bible.conflict],
      ["변화 요인", profileObj.bible.turningPoint],
      ["특기 · 능력", profileObj.bible.ability],
      ["목소리 · 말투", profileObj.bible.voice]
    ];

    document.getElementById("bibleAttrs").innerHTML = bibleRows
      .map(([title, body]) => `<div class="bible-attr"><strong>${title}</strong><span>${body}</span></div>`)
      .join("");

    document.getElementById("relLinksGrid").innerHTML = (relations || [])
      .map((rel) => {
        const target = D.characters.find((c) => c.id === rel.target);
        if (!target) return "";
        return `
        <a class="rel-link-item" href="character.html?id=${target.id}">
          <div style="display:flex;align-items:center;gap:12px;">
            <img class="rel-avatar" src="${target.avatar}" alt="${target.name}" loading="lazy" />
            <div>
              <div class="rel-name">${target.name}</div>
              <div class="rel-desc">${rel.label}</div>
            </div>
          </div>
          <span class="rel-arrow">→</span>
        </a>`;
      })
      .join("");
  }

  if (char.members && char.members.length > 0) {
    // 가택신 부부 · 삽살개 삼형제 통합 모드
    stagePills.style.display = "flex";
    stageNoteBox.style.display = "block";
    stagePills.innerHTML = char.members
      .map((m) => `<button type="button" class="stage-pill" data-member="${m.id}">${m.label}</button>`)
      .join("");

    const selectMember = (m) => {
      stagePills.querySelectorAll(".stage-pill").forEach((b) =>
        b.classList.toggle("active", b.dataset.member === m.id)
      );
      loadImages(m.img2d, m.img3d, m.name);
      stageNoteTitle.textContent = `${m.label} — ${m.subtitle}`;
      stageNoteText.textContent = m.desc;
      renderProfile(m, m.relations || char.relations);
    };

    stagePills.querySelectorAll(".stage-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        const m = char.members.find((x) => x.id === btn.dataset.member);
        if (m) selectMember(m);
      });
    });

    const startMember = (initMemberId && char.members.find((x) => x.id === initMemberId)) || char.members[0];
    selectMember(startMember);
  } else if (char.stages && char.stages.length > 0) {
    // 강림 3단계 모드 (대사는 1·2·3단계 모두 고정)
    renderProfile(char, char.relations);
    stagePills.style.display = "flex";
    stageNoteBox.style.display = "block";
    stagePills.innerHTML = char.stages
      .map(
        (st, idx) =>
          `<button type="button" class="stage-pill ${idx === 2 ? "active" : ""}" data-stage="${st.id}">${st.label}</button>`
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

    const initStageId = params.get("stage");
    const startStage = (initStageId && char.stages.find((s) => s.id === initStageId)) || char.stages[2];
    selectStage(startStage);
  } else {
    renderProfile(char, char.relations);
    loadImages(char.defaultImg2d, char.defaultImg3d, char.name);
  }

  document.getElementById("castRail").innerHTML = D.characters
    .map(
      (c) => `
    <a class="cast-rail-item ${c.id === char.id ? "active" : ""}" href="character.html?id=${c.id}">
      <img src="${c.avatar}" alt="${c.name}" loading="lazy" />
      <span>${c.name}</span>
    </a>`
    )
    .join("");
})();
