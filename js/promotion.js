// <강림: 저승으로 가는 길> 프로모션 · 선행사례 분석 섹션 렌더링
// - 디즈니 문화원형 선행사례(모아나 · 코코 · 엔칸토) 분석 및 <강림> 적용 포인트
(() => {
  const PRECEDENT_CASES = [
    {
      id: "moana",
      num: "01",
      film: "모아나",
      en: "Moana (2016)",
      region: "뉴질랜드 · 폴리네시아",
      img: "assets/ppt/s18_58.webp",
      imgAlt: "모아나 뉴질랜드 프리미어 현지 성우·창작진",
      caption: "오클랜드 뉴질랜드 프리미어 현장 (사진 출처: Woman's Day NZ, 2016.12)",
      strategyTitle: "현지 프리미어 · 원어(마오리어) 현지화 협업",
      points: [
        "배경 문화권인 뉴질랜드 오클랜드에서 현지 성우·창작진이 참여한 레드카펫 프리미어를 열어 지역 관객과의 첫 접점을 구축했습니다.",
        "마오리어(Te Reo Māori) 더빙판 제작·상영 등 문화권 내부와의 긴밀한 협업으로 문화적 존중과 신뢰를 확보했습니다."
      ],
      takeaway: "서울 월드 프리미어 및 국립중앙박물관 특별 시사회를 통해 한국 고증의 진정성을 원천 문화권에서 먼저 검증받는 전략으로 연결합니다.",
      links: []
    },
    {
      id: "coco",
      num: "02",
      film: "코코",
      en: "Coco (2017)",
      region: "멕시코 · Día de los Muertos",
      img: "assets/ppt/s18_59.webp",
      imgAlt: "코코 멕시코시티 팔라시오 데 베야스 아르테스 프리미어",
      caption: "멕시코시티 팔라시오 데 베야스 아르테스 프리미어 (사진 출처: Laughing Place, 2017.10)",
      primaryUrl: "https://variety.com/2017/film/news/morelia-disney-pixar-coco-opens-mexico-before-us-world-1202594154/",
      primaryLabel: "Variety 선행 개봉 기사 보기 ↗",
      strategyTitle: "현지 선행 개봉 · 다각도 브랜드 협업 캠페인",
      points: [
        "2017년 10월 20일 멕시코 모렐리아 국제영화제 개막작으로 처음 공개하고, 미국(11/22)보다 앞선 10월 27일 멕시코에서 선행 개봉했습니다.",
        "Ancestry 가족사 캠페인을 비롯해 Airbnb·Southwest Airlines·Subway 등 일상 브랜드 협업으로 가족·뿌리 테마의 화제성을 확장했습니다."
      ],
      takeaway: "한국 선행 개봉과 더불어 전통 다과·생활한복 등 로컬 브랜드 협업으로 작품의 정서를 일상의 소비 경험으로 자연스럽게 연결합니다.",
      links: [
        {
          label: "Variety (2017) · 멕시코 선행 개봉 기사 ↗",
          href: "https://variety.com/2017/film/news/morelia-disney-pixar-coco-opens-mexico-before-us-world-1202594154/"
        },
        {
          label: "The Drum (2017) · Ancestry 캠페인 기사 ↗",
          href: "https://www.thedrum.com/news/2017/11/08/pixar-promotes-finding-your-roots-through-ancestry-video-new-coco-film"
        }
      ]
    },
    {
      id: "encanto",
      num: "03",
      film: "엔칸토",
      en: "Encanto (2021)",
      region: "콜롬비아 · 보고타",
      visualBadge: "BOGOTÁ PREMIERE · TEATRO COLÓN",
      visualTitle: "콜롬비아 보고타 콜론 극장 현지 프리미어",
      visualSub: "할리우드 월드 프리미어 이후 배경 국가의 대표 역사 극장에서 연 현지 축하 행사",
      primaryUrl: "https://www.youtube.com/watch?v=gmoZD6Qz24I",
      primaryLabel: "Disney 공식 영상 보기 ↗",
      strategyTitle: "현지 상징 공간 프리미어 · 음악 정체성 강조",
      points: [
        "2021년 11월 3일 할리우드 엘 캐피탄 극장 월드 프리미어에 이어, 작품의 배경이 된 콜롬비아 보고타 콜론 극장(Teatro Colón)에서 현지 프리미어를 열었습니다.",
        "카를로스 비베스 등 현지 아티스트와 성우진이 무대에 올라 작품의 음악적·문화적 정통성을 각인했습니다."
      ],
      takeaway: "국립중앙박물관 특별 시사회와 뮤지컬 넘버 싱어롱 상영을 결합해, 전통 문화 고증과 음악적 매력을 글로벌 팬덤으로 확장합니다.",
      links: [
        {
          label: "Disney 공식 영상 · 보고타 프리미어 ↗",
          href: "https://www.youtube.com/watch?v=gmoZD6Qz24I"
        }
      ]
    }
  ];

  const casesEl = document.getElementById("promoCasesGrid");
  if (!casesEl) return;

  casesEl.innerHTML = PRECEDENT_CASES.map((c) => {
    const mediaHtml = c.img
      ? c.primaryUrl
        ? `<a class="promo-media-link" href="${c.primaryUrl}" target="_blank" rel="noopener noreferrer" aria-label="${c.film} 실제 기사 열기 (새 탭)">
             <img src="${c.img}" alt="${c.imgAlt}" loading="lazy" />
             <span class="promo-media-chip">${c.primaryLabel}</span>
           </a>`
        : `<div class="promo-media-static">
             <img src="${c.img}" alt="${c.imgAlt}" loading="lazy" />
             <span class="promo-media-source">보도 사진 참조</span>
           </div>`
      : `<a class="promo-media-editorial" href="${c.primaryUrl}" target="_blank" rel="noopener noreferrer" aria-label="${c.film} 공식 프리미어 영상 보기 (새 탭)">
           <span class="promo-ed-badge">${c.visualBadge}</span>
           <strong class="promo-ed-title">${c.visualTitle}</strong>
           <span class="promo-ed-sub">${c.visualSub}</span>
           <span class="promo-media-chip">${c.primaryLabel}</span>
         </a>`;

    const linksHtml = c.links.length
      ? `<div class="promo-links">
           ${c.links
             .map(
               (l) =>
                 `<a class="promo-ext-link" href="${l.href}" target="_blank" rel="noopener noreferrer">${l.label}</a>`
             )
             .join("")}
         </div>`
      : "";

    return `
      <article class="promo-case-card reveal-item" id="promo-${c.id}">
        <div class="promo-case-media">${mediaHtml}</div>
        <div class="promo-case-body">
          <div class="promo-case-meta">
            <span class="promo-case-num">${c.num}</span>
            <span class="promo-case-region">${c.region}</span>
          </div>
          <h3 class="promo-case-title">${c.film} <span class="promo-case-en">${c.en}</span></h3>
          ${c.caption ? `<p class="promo-case-caption">${c.caption}</p>` : ""}
          <div class="promo-case-sub">${c.strategyTitle}</div>
          <ul class="promo-case-points">
            ${c.points.map((pt) => `<li>${pt}</li>`).join("")}
          </ul>
          <div class="promo-takeaway">
            <strong>&lt;강림&gt; 적용 포인트</strong>
            <p>${c.takeaway}</p>
          </div>
          ${linksHtml}
        </div>
      </article>`;
  }).join("");
})();
