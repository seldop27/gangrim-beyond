// <강림: 저승으로 가는 길> 공식 영화 웹사이트 메인 인터랙션
(function () {
  const D = window.GANGRIM_DATA;
  if (!D) return;

  // 1. Hero Cinematic Backdrop Scene Switcher
  const HERO_SCENES = [
    { label: "저승 고을", desc: "남청빛 밤하늘 아래 붉은 등불이 이어진 차사 본청과 한옥 마을" },
    { label: "갈래길과 헹기못", desc: "빛바랜 안개 속 절벽 길과 도깨비불, 경계의 시험대" },
    { label: "저승왕의 궁궐", desc: "조선 궁중 의례와 단청의 위엄으로 세운 저승왕 라온의 정전" },
    { label: "이승 강림의 집", desc: "가택신의 보살핌 아래 대문이 열려 있어도 따뜻한 사남매의 집" }
  ];
  let currentScene = 0;
  let sceneTimer = null;

  function setHeroScene(idx) {
    currentScene = idx % HERO_SCENES.length;
    document.querySelectorAll(".hero-bg-slide").forEach((el, i) => {
      el.classList.toggle("active", i === currentScene);
    });
    document.querySelectorAll(".scene-thumb-btn").forEach((btn, i) => {
      btn.classList.toggle("active", i === currentScene);
    });
    const cap = document.getElementById("sceneCaption");
    const cnt = document.getElementById("sceneCounter");
    if (cap) {
      const s = HERO_SCENES[currentScene];
      cap.innerHTML = `<strong>${s.label}</strong> — ${s.desc}`;
    }
    if (cnt) cnt.textContent = `0${currentScene + 1} / 0${HERO_SCENES.length}`;
  }

  function initHeroScenes() {
    document.querySelectorAll(".scene-thumb-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        setHeroScene(Number(btn.dataset.scene));
        clearInterval(sceneTimer);
        sceneTimer = setInterval(() => setHeroScene(currentScene + 1), 6500);
      });
    });
    sceneTimer = setInterval(() => setHeroScene(currentScene + 1), 6500);
  }

  // 2. 5-Act Cinematic Storyboard Gallery
  function renderStoryboards() {
    const rail = document.getElementById("storyboardRail");
    if (!rail) return;
    rail.innerHTML = D.storyActs.map((a) => `
      <article class="still-card">
        <div class="still-frame" data-zoom-src="${a.img}" data-zoom-caption="[${a.num} ${a.act}] ${a.title} — ${a.caption}">
          <img src="${a.img}" alt="${a.act} ${a.title}" loading="lazy" />
          <span class="still-act-badge">${a.num} · ${a.act}</span>
        </div>
        <div class="still-body">
          <h4>${a.title}</h4>
          <p>${a.caption}</p>
        </div>
      </article>
    `).join("");
  }

  // 3. Meet the Characters — Transparent Cutout Poster Cards
  function getCharTheme(c) {
    if (c.id === "gangrim") return "theme-center";
    if (c.group === "living") return "theme-living";
    if (["seolgi", "siru", "jeolmi"].includes(c.id)) return "theme-dogs";
    if (c.group === "villain") return "theme-villain";
    return "theme-underworld";
  }

  function renderCharacters(filter = "all") {
    const grid = document.getElementById("castPosterGrid");
    if (!grid) return;
    const list = filter === "all" ? D.characters : D.characters.filter((c) => c.group === filter);
    grid.innerHTML = list.map((c) => `
      <a class="cast-poster-card" href="character.html?id=${c.id}">
        <div class="cast-stage ${getCharTheme(c)}">
          <span class="cast-group-tag">${c.groupLabel}</span>
          <span class="cast-2d3d-pill">${c.id === "gangrim" ? "3단계 · 2D↔3D" : "2D ↔ 3D"}</span>
          <img src="${c.imgCutout || c.defaultImg2d}" alt="${c.name}" loading="lazy" />
        </div>
        <div class="cast-info">
          <div class="cast-name-line">
            <h3 class="cast-name">${c.name}</h3>
            <span class="cast-en">${c.enName}</span>
          </div>
          <div class="cast-role">${c.role}</div>
          <p class="cast-tagline">${c.tagline}</p>
          <span class="cast-open-cta">
            <span>2D↔3D 캐릭터 바이블 열기</span>
            <span>→</span>
          </span>
        </div>
      </a>
    `).join("");
  }

  function initCastFilters() {
    document.querySelectorAll("#castFilters .filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#castFilters .filter-pill").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderCharacters(btn.dataset.filter);
      });
    });
  }

  // 4. Interactive Relationship Map
  const REL_LEFT = [
    {
      key: "chiwon",
      name: "치원 원님",
      value: "이해의 부재",
      sub: "능력은 인정하나 마음은 모르는 상사",
      desc: "강림의 실무 능력과 집념을 알아보고 저승행을 허가하지만, 결핍에서 비롯된 외로움까지 헤아리지는 못한다.",
      avatarText: "원님",
      charId: "gangrim"
    },
    {
      key: "gangsuk",
      name: "가택신 강숙 · 강식",
      value: "당연시했던 돌봄",
      sub: "곁을 지켜 온 집의 수호자들",
      desc: "부엌과 대문에서 사남매를 길러 온 남은 가족. 강림은 떠난 뒤에야 두 가택신의 온기와 빈자리를 깨닫는다.",
      avatar: "assets/v24/image-12-2.webp",
      charId: "gangsuk"
    },
    {
      key: "brothers",
      name: "세 오빠",
      value: "잃어버린 가족",
      sub: "옥 윷을 나눠 가진 그리움의 출발점",
      desc: "관리가 되겠다며 떠난 뒤 실종된 세 오빠. 강림을 저승으로 이끈 동력이자, 결말에 저승 새집에서 다시 만나는 가족.",
      avatarText: "세 오빠",
      charId: "gangrim"
    }
  ];

  const REL_RIGHT = [
    {
      key: "raon",
      name: "저승왕 라온",
      value: "이해의 회복",
      sub: "결핍을 알아보고 길을 맡기는 어른",
      desc: "목검 대련으로 강림의 실력을 인정하고 잔치 밤 불안을 위로하며, 끝내 차사이자 저승의 공주로 맞아들인다.",
      avatar: "assets/v24/image-12-4.webp",
      charId: "raon"
    },
    {
      key: "naru",
      name: "선배 차사 나루",
      value: "돌봄의 배움",
      sub: "혼자 일하던 강림에게 보여 준 동료의 일",
      desc: "밀려드는 행정 속에서도 망자 한 사람의 마음을 끝까지 살피는 모습으로, 강림에게 진짜 돌봄을 가르친다.",
      avatar: "assets/v24/image-12-5.webp",
      charId: "naru"
    },
    {
      key: "dogs",
      name: "세 삽살개 (설기·시루·절미)",
      value: "새 가족의 연대",
      sub: "세 오빠의 삶을 대신 산 길동무",
      desc: "흰 떡으로 맺은 인연에서 시작해, 절정부에서 친어머니 가미 부인의 회유를 뿌리치고 강림의 편에 선 진정한 동료.",
      avatar: "assets/v24/image-12-6.webp",
      charId: "seolgi"
    },
    {
      key: "gami",
      name: "가미 부인 (거울상)",
      value: "왜곡된 가족애",
      sub: "같은 그리움, 남을 희생시킨 대적자",
      desc: "가족과 영원히 함께하고 싶다는 소망을 위해 남의 수명을 빼앗은 어머니. 강림이 단호히 거절해야 할 그림자다.",
      avatar: "assets/v24/image-12-10.webp",
      charId: "gami"
    }
  ];

  function selectRelation(item) {
    document.querySelectorAll(".rel-node").forEach((n) => n.classList.toggle("active", n.dataset.relKey === item.key));
    const stage = document.getElementById("relCenterStage");
    if (!stage) return;
    const avatarSrc = item.avatar || "assets/v24/image-12-9.webp";
    stage.innerHTML = `
      <img class="rel-center-avatar" src="${avatarSrc}" alt="${item.name}" />
      <div class="rel-center-badge">${item.value}</div>
      <h4>강림 ↔ ${item.name}</h4>
      <p>${item.desc}</p>
      <a class="rel-center-link" href="character.html?id=${item.charId}">상세 바이블 보기 →</a>
    `;
  }

  function initRelations() {
    const left = document.getElementById("relLeftList");
    const right = document.getElementById("relRightList");
    if (!left || !right) return;

    const makeBtn = (item) => `
      <button type="button" class="rel-node" data-rel-key="${item.key}">
        ${item.avatar
          ? `<img class="rel-avatar" src="${item.avatar}" alt="${item.name}" />`
          : `<span class="rel-avatar-text">${item.avatarText}</span>`}
        <div>
          <strong>${item.name}</strong>
          <span>${item.sub}</span>
        </div>
      </button>
    `;

    left.innerHTML = REL_LEFT.map(makeBtn).join("");
    right.innerHTML = REL_RIGHT.map(makeBtn).join("");

    const all = [...REL_LEFT, ...REL_RIGHT];
    document.querySelectorAll(".rel-node").forEach((btn) => {
      btn.addEventListener("click", () => {
        const found = all.find((x) => x.key === btn.dataset.relKey);
        if (found) selectRelation(found);
      });
    });
    selectRelation(REL_RIGHT[2]); // Default: 세 삽살개
  }

  // 5. Explore the Realms
  function renderRealm(realmId) {
    const realm = D.world.realms.find((r) => r.id === realmId) || D.world.realms[0];
    const box = document.getElementById("realmShowcase");
    if (!box) return;
    const isTwo = realm.images.length > 1;
    box.innerHTML = `
      <div class="realm-art-grid ${isTwo ? "two" : ""}">
        ${realm.images.map((im) => `
          <figure class="realm-art-card" style="margin:0;" data-zoom-src="${im.src}" data-zoom-caption="${im.title} — ${im.caption}">
            <img src="${im.src}" alt="${im.title}" loading="lazy" />
            <figcaption class="realm-art-caption">
              <strong>${im.title}</strong>
              <span>${im.caption}</span>
            </figcaption>
          </figure>
        `).join("")}
      </div>
      <div class="realm-lore-panel">
        <span class="realm-palette-chip">${realm.palette}</span>
        <h3>${realm.name} · <span style="font-family:var(--font-latin); font-size:0.95rem; opacity:0.75;">${realm.en}</span></h3>
        <p>${realm.desc}</p>
        <div class="realm-rule-card">
          <h4>핵심 규칙 · ${realm.ruleTitle}</h4>
          <div style="font-size:0.84rem; color:#ffffff; font-weight:600;">${realm.ruleSummary}</div>
          <ul>
            ${realm.ruleBullets.map((b) => `<li>${b}</li>`).join("")}
          </ul>
        </div>
      </div>
    `;
  }

  function initWorld() {
    renderRealm("living");
    document.querySelectorAll("#realmTabs .realm-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#realmTabs .realm-tab").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderRealm(btn.dataset.realm);
      });
    });

    const customs = document.getElementById("customsStrip");
    if (customs) {
      customs.innerHTML = D.world.customs.map((c) => `
        <div class="custom-tile">
          <div class="custom-tile-tag">${c.tag}</div>
          <h4>${c.title}</h4>
          <p><strong style="color:#F5E7C4;">원형:</strong> ${c.from}<br/>${c.to}</p>
        </div>
      `).join("");
    }
  }

  // 6. Original Soundtrack
  function renderMusic() {
    const leadBox = document.getElementById("ostLeadBox");
    const charBox = document.getElementById("ostCharTracks");
    if (!leadBox || !charBox) return;

    const tl = D.songs.timeline;
    leadBox.innerHTML = `
      <div style="font-size:0.74rem; font-weight:800; letter-spacing:0.14em; color:var(--gold-soft); margin-bottom:12px;">GANGRIM'S TWO LEITMOTIFS</div>
      ${D.songs.gangrim.map((s) => `
        <div class="ost-lead-track">
          <div class="ost-type">${s.type}</div>
          <div class="ost-en">${s.en}</div>
          <div class="ost-ko">${s.ko}</div>
          <p class="ost-desc">${s.desc}</p>
        </div>
      `).join("")}
      <div class="melody-arc-table">
        <div style="font-size:0.76rem; font-weight:700; color:rgba(255,255,255,0.8);">두 선율이 극에 놓이는 자리</div>
        <div class="melody-arc-row">
          <div></div>
          ${tl.map((t) => `<div style="text-align:center; color:rgba(255,255,255,0.72); font-weight:700;">${t.act}</div>`).join("")}
        </div>
        <div class="melody-arc-row">
          <div style="font-weight:700;">I Want Song</div>
          ${tl.map((t) => `<div class="melody-cell ${t.iwant ? "hit-iwant" : ""}">${t.iwant || "·"}</div>`).join("")}
        </div>
        <div class="melody-arc-row">
          <div style="font-weight:700;">Main Theme</div>
          ${tl.map((t) => `<div class="melody-cell ${t.main ? "hit-main" : ""}">${t.main || "·"}</div>`).join("")}
        </div>
      </div>
    `;

    const v24Avatars = {
      gami: "assets/v24/image-9-2.webp",
      naru: "assets/v24/image-9-3.webp",
      seolgi: "assets/v24/image-9-4.webp",
      raon: "assets/v24/image-9-5.webp"
    };
    charBox.innerHTML = D.songs.characters.map((s) => `
      <article class="track-card">
        <div class="track-top">
          <img class="track-avatar" src="${v24Avatars[s.charId] || s.avatar}" alt="${s.singer}" loading="lazy" />
          <div>
            <div style="font-size:0.72rem; font-weight:800; color:var(--crimson);">${s.type} · ${s.singer}</div>
            <h4>${s.en}</h4>
            <div class="track-ko">${s.ko}</div>
          </div>
        </div>
        <p>${s.desc}</p>
        <a href="character.html?id=${s.charId}" style="font-size:0.78rem; font-weight:700; color:var(--navy); margin-top:auto;">${s.singer} 바이블 보기 →</a>
      </article>
    `).join("");
  }

  // 7. Behind the Craft (3 Archive Tabs)
  function renderCraft() {
    const origin = document.getElementById("craft-origin");
    const history = document.getElementById("craft-history");
    const ip = document.getElementById("craft-ip");

    if (origin) {
      const r = D.research;
      origin.innerHTML = `
        <div class="craft-grid-2" style="margin-bottom:20px;">
          <div class="craft-card">
            <h3>한국 신화 4종 가족 서사 비교</h3>
            <div style="display:grid; gap:10px;">
              ${r.mythComparison.map((m) => `
                <div style="padding:12px 14px; border-radius:12px; border:1px solid ${m.isOurs ? "var(--navy)" : "var(--border)"}; background:${m.isOurs ? "var(--surface-tint)" : "var(--surface-soft)"};">
                  <div style="display:flex; justify-content:space-between; gap:8px; margin-bottom:3px;">
                    <strong style="color:${m.isOurs ? "var(--navy)" : "var(--ink)"};">${m.name}</strong>
                    <span style="font-size:0.74rem; font-weight:800; color:${m.isOurs ? "var(--crimson)" : "var(--ink-muted)"};">${m.barrier}</span>
                  </div>
                  <div style="font-size:0.83rem; color:var(--ink-body);">${m.original}</div>
                </div>
              `).join("")}
            </div>
          </div>

          <div class="craft-card">
            <h3>〈차사본풀이〉 9개 판본 단락 비교</h3>
            <p style="margin:0 0 12px; font-size:0.83rem; color:var(--ink-body);">
              두 후일담과 장례 의식 묘사를 모두 갖춘 <strong>안사인본 · 김덕삼본</strong>을 기초 판본으로 선정했습니다.
            </p>
            <div class="matrix-wrap">
              <table class="variant-table">
                <thead>
                  <tr>
                    <th>서사 단락</th>
                    ${r.variants.map((v, i) => `<th class="${r.featuredVariants.includes(i) ? "featured" : ""}">${v}</th>`).join("")}
                  </tr>
                </thead>
                <tbody>
                  ${r.variantRows.map((row) => `
                    <tr>
                      <td>${row.label}</td>
                      ${row.vals.map((val, i) => {
                        const feat = r.featuredVariants.includes(i);
                        return `<td class="${feat ? "featured" : ""}">${val ? `<span class="dot-on ${feat ? "red" : ""}"></span>` : `<span class="dot-off">–</span>`}</td>`;
                      }).join("")}
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
            <div style="margin-top:8px; font-size:0.74rem; color:var(--ink-faint);">${r.variantSource}</div>
          </div>
        </div>

        <div class="craft-grid-3">
          ${r.disneyCases.map((dc) => `
            <div class="craft-card" style="${dc.highlight ? "border-color:var(--navy); background:var(--surface-tint);" : ""}">
              <div style="font-size:0.74rem; font-weight:800; color:var(--crimson); margin-bottom:2px;">${dc.year}</div>
              <h3 style="margin-bottom:10px;">${dc.title}</h3>
              <ol style="margin:0; padding-left:18px; font-size:0.84rem; color:var(--ink-body); display:grid; gap:5px;">
                ${dc.steps.map((st) => `<li>${st}</li>`).join("")}
              </ol>
            </div>
          `).join("")}
        </div>
      `;
    }

    if (history) {
      history.innerHTML = `
        <div class="hist-grid">
          ${D.world.historicalRecords.map((h) => `
            <article class="hist-card">
              <div class="hist-thumb" data-zoom-src="${h.img}" data-zoom-caption="${h.title} — ${h.source}">
                <img src="${h.img}" alt="${h.title}" loading="lazy" />
              </div>
              <div class="hist-body">
                <div style="font-size:0.72rem; font-weight:800; color:var(--ink-faint);">HISTORICAL RECORD ${h.num}</div>
                <h4>${h.title}</h4>
                <div class="hist-sub">${h.subtitle}</div>
                <p>${h.desc}</p>
                <div class="hist-source">${h.source}</div>
              </div>
            </article>
          `).join("")}
        </div>
      `;
    }

    if (ip) {
      const s = D.ipStrategy;
      ip.innerHTML = `
        <div class="ip-rights-grid">
          ${s.rights.map((rt) => `
            <article class="ip-card">
              <div class="ip-img" data-zoom-src="${rt.img}" data-zoom-caption="${rt.type}: ${rt.title} (${rt.imgNote})">
                <img src="${rt.img}" alt="${rt.title}" loading="lazy" />
              </div>
              <div class="ip-body">
                <div style="font-size:0.74rem; font-weight:800; color:var(--crimson);">${rt.num} · ${rt.type}</div>
                <h4>${rt.title}</h4>
                <p>${rt.desc}</p>
              </div>
            </article>
          `).join("")}
        </div>

        <div class="craft-grid-2">
          <div class="craft-card">
            <h3>한국 로컬 런칭 (모아나 · 코코 선행 전략 계승)</h3>
            <div style="display:grid; gap:10px;">
              ${s.localLaunch.map((item) => `
                <div style="padding:11px 13px; border-radius:10px; background:var(--surface-soft); border:1px solid var(--border);">
                  <strong style="display:block; color:var(--navy); font-size:0.9rem;">${item.title}</strong>
                  <span style="font-size:0.83rem; color:var(--ink-body);">${item.desc}</span>
                </div>
              `).join("")}
            </div>
          </div>
          <div class="craft-card">
            <h3>세 삽살개 마스코트 & 펫 리테일</h3>
            <div style="display:grid; gap:10px;">
              ${s.mascot.map((item) => `
                <div style="padding:11px 13px; border-radius:10px; background:var(--surface-soft); border:1px solid var(--border);">
                  <strong style="display:block; color:var(--navy); font-size:0.9rem;">${item.title}</strong>
                  <span style="font-size:0.83rem; color:var(--ink-body);">${item.desc}</span>
                </div>
              `).join("")}
            </div>
            <div style="margin-top:12px; display:grid; grid-template-columns:1fr 1fr; gap:8px;">
              ${s.precedents.map((p) => `
                <div style="border-radius:10px; overflow:hidden; border:1px solid var(--border); cursor:zoom-in;" data-zoom-src="${p.img}" data-zoom-caption="${p.title} — ${p.desc}">
                  <img src="${p.img}" alt="${p.title}" style="width:100%; aspect-ratio:16/10; object-fit:cover;" loading="lazy" />
                  <div style="padding:6px 8px; font-size:0.75rem; font-weight:700; color:var(--navy);">${p.title}</div>
                </div>
              `).join("")}
            </div>
          </div>
        </div>

        <div class="roadmap-grid">
          ${s.roadmap.map((rm) => `
            <div class="roadmap-card">
              <span>${rm.num} · ${rm.phase}</span>
              <h4>${rm.title}</h4>
              <p>${rm.desc}</p>
            </div>
          `).join("")}
        </div>
      `;
    }

    document.querySelectorAll("#craftTabs .craft-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#craftTabs .craft-tab").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        document.querySelectorAll(".craft-panel").forEach((p) => p.classList.remove("active"));
        const panel = document.getElementById(`craft-${btn.dataset.craft}`);
        if (panel) panel.classList.add("active");
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initHeroScenes();
    renderStoryboards();
    renderCharacters("all");
    initCastFilters();
    initRelations();
    initWorld();
    renderMusic();
    renderCraft();
  });
})();
