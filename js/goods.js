// <강림: 저승으로 가는 길> 소비상품(MD) 쇼케이스 & 고해상도 상세 확대 모달
// - 제안서 9장 콘텐츠 IP 확장 전략 기반 5종 시안
// - 카테고리 필터 · 3+2 에디토리얼 그리드 · 클릭 시 고해상도 확대창(이전/다음·ESC 지원)
(() => {
  const GOODS_ITEMS = [
    {
      id: "plush-set",
      num: "01",
      category: "mascot",
      badge: "마스코트 MD",
      title: "삽살개 3형제 봉제 인형 세트",
      en: "Sapsaree Trio Plush Set",
      img: "assets/goods/plush-set.webp",
      orientation: "landscape",
      shortDesc: "설기·시루·절미의 고유 외형과 동일한 크림 플러시 질감을 통일한 공식 마스코트 인형 3종",
      pillar: "마스코트 캐릭터 중심 상품화 (9장 2절)",
      target: "가족 관객 · 전 연령 팬덤",
      channel: "디즈니 스토어 · 극장가 테마카페 · 도심 포토존 연계",
      narrative: "붉은 네 발의 설기, 눈을 덮은 붉은 앞머리의 시루, 초록 나뭇잎을 얹은 절미",
      desc: "진중한 분위기의 인물들과 달리 친화적인 화풍으로 설계한 작품 내 유일한 코믹 마스코트 자산입니다. 개봉 전 도심과 극장가 대형 조형물·포토존으로 친근감을 쌓은 뒤, 동일한 크림 원단과 개별 시그니처 디테일을 살린 3종 세트로 일상적 팬덤 접점을 넓힙니다.",
      ctaLabel: "세 삽살개 바이블 보기",
      ctaHref: "character.html?id=sapsal"
    },
    {
      id: "ricecake-gift",
      num: "03",
      category: "heritage",
      badge: "로컬 F&B 협업",
      title: "전통 다과 선물 세트",
      en: "GANGRIM Traditional Rice Cake Gift Set",
      img: "assets/goods/ricecake-gift.webp",
      orientation: "landscape",
      shortDesc: "삽살개 삼형제의 이름(설기·시루·절미)과 흰 떡 서사를 담은 개봉 시즌 한정 전통 다과 패키지",
      pillar: "한국 로컬 문화 연계 개봉 프로모션 (9장 2절)",
      target: "국내 가족 관객 · 방한 외국인 관광객",
      channel: "국내 전통 떡·디저트 브랜드 시즌 한정 협업",
      narrative: "부엌 할멈이 챙겨 준 흰 떡과 삽살개 삼형제(백설기·시루떡·인절미)의 유대",
      desc: "부엌 할멈이 강림에게 건넨 흰 떡을 계기로 삽살개들과 길동무가 되는 서사와 세 마리의 이름을 실제 다과 구성으로 옮겼습니다. 백설기·팥시루떡·인절미 3단 구성과 보자기 포장을 통해 작품의 가족애와 한국적 정서를 일상의 미식·관광 선물 경험으로 연결합니다.",
      ctaLabel: "가택신 부부 바이블 보기",
      ctaHref: "character.html?id=gataek"
    },
    {
      id: "jade-yut",
      num: "04",
      category: "heritage",
      badge: "박물관 문화상품",
      title: "옥 윷 놀이 세트",
      en: "Celadon Jade Yut Nori Set",
      img: "assets/goods/jade-yut.webp",
      orientation: "landscape",
      shortDesc: "사남매가 나누어 가진 작중 시그니처 ‘옥 윷’을 청백옥 질감과 수묵 산수 문양으로 구현한 소장용 윷",
      pillar: "국립중앙박물관 시사회 연계 · 시그니처 디자인권 (9장 1·2절)",
      target: "성인 컬렉터 · 전통 공예 애호가 · 관광 기념품 수요",
      channel: "국립중앙박물관 문화상품 협업 · 입체 조형 디자인권 출원",
      narrative: "강림과 세 오빠(강산·강해·강천)가 한 가락씩 나누어 간직한 가족의 증표",
      desc: "작중 사남매의 유대를 상징하는 핵심 매개체 ‘옥 윷’을 청백옥 색감과 납작한 면의 은은한 수묵 산수 문양으로 구현했습니다. 서울 월드 프리미어 및 국립중앙박물관 특별 시사회와 연계한 문화상품 협업으로 진정성을 높이고, 고유 조형에 대한 배타적 권리를 선점합니다.",
      ctaLabel: "인물 관계도에서 사남매 보기",
      ctaHref: "#relations"
    },
    {
      id: "pet-retail",
      num: "02",
      category: "mascot",
      badge: "펫 리테일",
      title: "반려견 용품 세트",
      en: "Sapsaree Pet Retail Collection",
      img: "assets/goods/pet-retail.webp",
      orientation: "square",
      shortDesc: "한국 토종견 삽살개 정체성을 살린 전통 매듭 목줄·리드줄, 삼형제 자수 반다나, 떡 모양 노즈워크 장난감",
      pillar: "토종견 정체성 기반 일상 펫 리테일 확장 (9장 2절)",
      target: "실제 반려견 보호자 · 펫 라이프스타일 소비자",
      channel: "반려견 편집숍 · 디즈니 펫 라이선싱 라인업",
      narrative: "인간과 교감하는 한국 토종견 삽살개와 부엌 할멈의 떡 모티프",
      desc: "삽살개가 실제 인간과 교감하는 한국 토종견이라는 점에 착안해, 기존 완구 시장을 넘어 반려견 보호자가 일상적으로 구매하는 펫 리테일 상품군으로 확장했습니다. 전통 매듭 참 목줄·리드줄과 자수 반다나, 백설기·인절미 노즈워크 장난감으로 지속적인 소비 접점을 구축합니다.",
      ctaLabel: "세 삽살개 바이블 보기",
      ctaHref: "character.html?id=sapsal"
    },
    {
      id: "hanbok-jacket",
      num: "05",
      category: "heritage",
      badge: "패션 · 로컬 협업",
      title: "강림 모티프 생활한복 랩 재킷",
      en: "Gangrim Motif Modern Hanbok Jacket",
      img: "assets/goods/hanbok-jacket.webp",
      orientation: "portrait",
      shortDesc: "차사로 좌정한 강림의 먹색 무복·진홍 허리끈·연옥 노리개·청록 불꽃 자수를 재해석한 생활한복",
      pillar: "현지화 개봉 프로모션 · 캐릭터 의류 라인업 (9장 2절)",
      target: "2030 패션 소비자 · 방한 한복 체험객 · 아동 코스튬 확장",
      channel: "국내 생활한복·패션 브랜드 협업 캡슐 컬렉션",
      narrative: "저승 차사·공주로 성장한 강림의 불꽃무늬 무복 팔레트",
      desc: "강림의 무복 색채(깊은 먹색 원단, 진홍 안깃과 허리끈, 연옥 구슬 노리개, 소매·밑단 청록 불꽃 자수)를 일상복 실루엣의 랩 재킷으로 재해석했습니다. 디즈니의 주력 분야인 캐릭터 의류·아동 코스튬 시장과 방한 관광객의 한복 체험 수요를 동시에 공략합니다.",
      ctaLabel: "강림 바이블 보기",
      ctaHref: "character.html?id=gangrim"
    }
  ];

  // 모달 내 이전/다음 탐색은 번호순(01 → 02 → 03 → 04 → 05)으로 자연스럽게 이어지도록 정렬
  const ORDERED_FOR_MODAL = [...GOODS_ITEMS].sort((a, b) => Number(a.num) - Number(b.num));

  const gridEl = document.getElementById("goodsGrid");
  const filterBarEl = document.getElementById("goodsFilterBar");
  const modalEl = document.getElementById("goodsModal");

  if (!gridEl) return;

  let activeFilter = "all";
  let modalIdx = 0;

  function getFilteredItems() {
    if (activeFilter === "all") return GOODS_ITEMS;
    return ORDERED_FOR_MODAL.filter((item) => item.category === activeFilter);
  }

  function renderGrid() {
    const items = getFilteredItems();
    const isAll = activeFilter === "all";
    gridEl.classList.toggle("is-filtered", !isAll);
    gridEl.dataset.count = String(items.length);

    gridEl.innerHTML = items
      .map((item) => {
        const isSplit = isAll && (item.orientation === "square" || item.orientation === "portrait");
        const mediaClass = `goods-card-media is-${item.orientation}`;
        return `
        <article class="goods-card${isSplit ? " is-split" : ""}" data-goods-id="${item.id}" tabindex="0" role="button" aria-label="${item.title} 자세히 보기">
          <div class="${mediaClass}">
            <img src="${item.img}" alt="${item.title}" />
            <span class="goods-zoom-chip" aria-hidden="true">확대 보기 +</span>
          </div>
          <div class="goods-card-body">
            <div class="goods-card-top">
              <span class="goods-num">${item.num}</span>
              <span class="goods-badge">${item.badge}</span>
            </div>
            <h3 class="goods-card-title">${item.title}</h3>
            <p class="goods-card-desc">${item.shortDesc}</p>
            ${isSplit ? `<div class="goods-card-extra"><span>유통 · 협업</span>${item.channel}</div>` : ""}
            <div class="goods-card-foot">
              <span class="goods-card-target">${item.target}</span>
              <span class="goods-card-arrow" aria-hidden="true">→</span>
            </div>
          </div>
        </article>`;
      })
      .join("");

    gridEl.querySelectorAll(".goods-card").forEach((card) => {
      const open = () => openModalById(card.dataset.goodsId);
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  // Filter buttons
  if (filterBarEl) {
    filterBarEl.querySelectorAll(".goods-filter-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.dataset.goodsFilter || "all";
        filterBarEl.querySelectorAll(".goods-filter-chip").forEach((b) => {
          const on = b === btn;
          b.classList.toggle("active", on);
          b.setAttribute("aria-selected", on ? "true" : "false");
        });
        renderGrid();
      });
    });
  }

  // Modal rendering & interaction
  const mImg = document.getElementById("goodsModalImg");
  const mCounter = document.getElementById("goodsModalCounter");
  const mBadge = document.getElementById("goodsModalBadge");
  const mTitle = document.getElementById("goodsModalTitle");
  const mEn = document.getElementById("goodsModalEn");
  const mDesc = document.getElementById("goodsModalDesc");
  const mSpecs = document.getElementById("goodsModalSpecs");
  const mCta = document.getElementById("goodsModalCta");
  const mPrev = document.getElementById("goodsModalPrev");
  const mNext = document.getElementById("goodsModalNext");
  const mClose = document.getElementById("goodsModalClose");

  function renderModal(index) {
    if (!modalEl) return;
    modalIdx = (index + ORDERED_FOR_MODAL.length) % ORDERED_FOR_MODAL.length;
    const item = ORDERED_FOR_MODAL[modalIdx];

    if (mImg) {
      mImg.src = item.img;
      mImg.alt = item.title;
    }
    if (mCounter) mCounter.textContent = `${item.num} / 0${ORDERED_FOR_MODAL.length}`;
    if (mBadge) mBadge.textContent = item.badge;
    if (mTitle) mTitle.textContent = item.title;
    if (mEn) mEn.textContent = item.en;
    if (mDesc) mDesc.textContent = item.desc;
    if (mSpecs) {
      mSpecs.innerHTML = `
        <div class="goods-spec-row"><dt>전략 축</dt><dd>${item.pillar}</dd></div>
        <div class="goods-spec-row"><dt>주요 타깃</dt><dd>${item.target}</dd></div>
        <div class="goods-spec-row"><dt>유통 · 협업</dt><dd>${item.channel}</dd></div>
        <div class="goods-spec-row"><dt>서사 연결</dt><dd>${item.narrative}</dd></div>
      `;
    }
    if (mCta) {
      mCta.textContent = `${item.ctaLabel} →`;
      mCta.setAttribute("href", item.ctaHref);
    }
  }

  function openModalById(id) {
    if (!modalEl) return;
    const idx = ORDERED_FOR_MODAL.findIndex((x) => x.id === id);
    renderModal(idx >= 0 ? idx : 0);
    modalEl.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    if (!modalEl) return;
    modalEl.classList.remove("open");
    document.body.style.overflow = "";
  }

  if (modalEl) {
    if (mClose) mClose.addEventListener("click", closeModal);
    if (mPrev) mPrev.addEventListener("click", () => renderModal(modalIdx - 1));
    if (mNext) mNext.addEventListener("click", () => renderModal(modalIdx + 1));
    if (mCta) {
      mCta.addEventListener("click", () => {
        if (mCta.getAttribute("href")?.startsWith("#")) {
          closeModal();
        }
      });
    }
    modalEl.addEventListener("click", (e) => {
      if (e.target === modalEl) closeModal();
    });
    window.addEventListener("keydown", (e) => {
      if (!modalEl.classList.contains("open")) return;
      if (e.key === "Escape") {
        e.preventDefault();
        closeModal();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        renderModal(modalIdx - 1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        renderModal(modalIdx + 1);
      }
    });
  }

  renderGrid();
})();
