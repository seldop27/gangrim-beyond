// 발표 슬라이드(1~20장) 클릭 인터랙션 & HTML 간 연결 레지스트리
// - 3장: 아홉 판본 서사 단락 비교 → 전체 비교표([표 1] 12단락×9판본) + [부록 1] 안사인 구연본 20단계 팝업
// - 6·7·9·10·11·17장: 강림 및 주요 캐릭터 클릭 → 해당 캐릭터 바이블(단계·멤버 자동 선택) 이동
// - 12장: 인물 관계도 → 인터랙티브 인물 관계도(#relations) 섹션 이동
// - 18장: 선행사례 사진 → 실제 기사(코코 Variety) / 상세 분석 및 프로모션 섹션(#promotion) · MD(#goods) 연결
(() => {
  const VERSION_NAMES = [
    { name: "박봉춘", rep: false },
    { name: "고대중", rep: false },
    { name: "이영주", rep: false },
    { name: "김해춘", rep: false },
    { name: "안사인", rep: true },
    { name: "김덕삼", rep: true },
    { name: "문창헌", rep: false },
    { name: "강순선", rep: false },
    { name: "이정자", rep: false }
  ];

  const VERSION_GROUPS = [
    {
      group: "I. 버무왕 3아들의 서사",
      rows: [
        { label: "1. 삼형제가 단명 선고 후 수행", vals: [1, 1, 1, 1, 1, 1, 1, 1, 1] },
        { label: "2. 과양생처에게 죽임을 당함", vals: [1, 1, 1, 1, 1, 1, 1, 1, 1] }
      ]
    },
    {
      group: "II. 과양생처의 서사",
      rows: [
        { label: "3. 구슬을 삼키고 삼형제 낳음", vals: [1, 1, 1, 1, 1, 1, 1, 1, 1] },
        { label: "4. 과거급제해 돌아온 날 죽음", vals: [1, 1, 1, 1, 1, 1, 1, 1, 1] }
      ]
    },
    {
      group: "III. 강림의 서사",
      rows: [
        { label: "5. 염라대왕 잡아오라 지시", vals: [1, 1, 1, 1, 1, 1, 1, 1, 1] },
        { label: "6. 큰부인이 저승행 준비함", vals: [1, 1, 1, 1, 1, 1, 1, 1, 1] },
        { label: "7. 가택신 등 도움으로 저승행", vals: [1, 1, 1, 1, 1, 1, 1, 1, 1] },
        { label: "8. 염라대왕 잡고 이승행 약속", vals: [1, 1, 1, 1, 1, 1, 1, 1, 1] },
        { label: "9. 염라대왕이 문제 해결", vals: [1, 1, 1, 1, 1, 1, 1, 1, 1] },
        { label: "10. 강림의 혼을 뺏어 저승으로", vals: [1, 1, 1, 1, 1, 1, 1, 1, 1] }
      ]
    },
    {
      group: "IV. 후일담",
      rows: [
        { label: "11. 까마귀가 적패지 배달 실수", vals: [0, 1, 0, 1, 1, 1, 0, 1, 1] },
        { label: "12. 강림의 동방삭 포획", vals: [0, 0, 0, 0, 1, 1, 1, 0, 0] }
      ]
    }
  ];

  const ANSAIN_APPENDIX = [
    {
      group: "I. 버무왕 3아들의 서사",
      items: [
        ["1", "3형제의 단명이 예시된다."],
        ["2", "3형제의 연명을 위한 노력이 실행된다."],
        ["3", "3형제가 금기를 위반하여 연명이 좌절된다. (과양생처에게 피살)"],
        ["4", "3형제의 원혼이 환생을 거듭한다."]
      ]
    },
    {
      group: "II. 과양생처의 서사",
      items: [
        ["5", "과양생처가 세 아들을 낳다."],
        ["6", "과양생의 세 아들이 과거급제하고 돌아와 급작스럽게 죽는다."],
        ["7", "과양생처가 김치원님에게 석달열흘간 원정소지를 올린다."],
        ["8", "김치원님의 고민이 깊어지자 강림이 천거된다."]
      ]
    },
    {
      group: "III. 강림의 서사",
      items: [
        ["9", "강림은 염라왕을 잡아와야 하는 임무를 맡고 절망한다."],
        ["10", "방황하던 강림은 첫날밤 소박했던 큰부인 집을 찾아가다."],
        ["11", "강림의 큰부인이 저승여행을 준비하다."],
        ["12", "강림이 가신들의 안내를 받아 78갈림길에 이르다."],
        ["13", "질토래비의 도움으로 저승 연추문 앞에 도달하다."],
        ["14", "염라왕을 포박한 강림은 염라왕과 함께 전새남 현장에 동행하다."],
        ["15", "심방을 결박하여 신청궤에 초대받다."],
        ["16", "변신한 염라왕의 정체를 밝히고 염라왕으로부터 이승방문을 약속받다."],
        ["17", "귀환한 강림은 아내와 화합한다."],
        ["18", "염라왕의 재판으로 삼형제는 재생하고 처형당한 과양생부부는 물것으로 환생하다."],
        ["19", "강림의 능력을 탐낸 염라왕이 강림을 저승으로 데려가다."],
        ["20", "강림이 저승차사로 좌정하다."]
      ]
    }
  ];

  function buildNineVersionsHtml() {
    const thead = `<tr><th>서사 단락</th>${VERSION_NAMES.map(
      (v) => `<th class="${v.rep ? "is-rep" : ""}">${v.name}${v.rep ? "<br><small>대표</small>" : ""}</th>`
    ).join("")}</tr>`;

    const tbody = VERSION_GROUPS.map((g) => {
      const groupRow = `<tr class="is-group"><td colspan="10">${g.group}</td></tr>`;
      const dataRows = g.rows
        .map((r) => {
          const cells = r.vals
            .map((val, i) => {
              const isRep = VERSION_NAMES[i].rep;
              const mark = val
                ? `<span class="vtable-dot${isRep ? " is-rep" : ""}" aria-label="포함">+</span>`
                : `<span class="vtable-miss" aria-label="미포함">—</span>`;
              return `<td class="${isRep ? "is-rep" : ""}">${mark}</td>`;
            })
            .join("");
          return `<tr><td>${r.label}</td>${cells}</tr>`;
        })
        .join("");
      return groupRow + dataRows;
    }).join("");

    const appendixHtml = ANSAIN_APPENDIX.map(
      (g) => `
      <div class="vappendix-group">
        <div class="vappendix-head">${g.group}</div>
        <ol class="vappendix-list">
          ${g.items
            .map(([n, txt]) => `<li><span class="vappendix-num">${String(n).padStart(2, "0")}</span><span>${txt}</span></li>`)
            .join("")}
        </ol>
      </div>`
    ).join("");

    return `
      <div class="vtab-bar" role="tablist" aria-label="비교표 보기 전환">
        <button type="button" class="vtab-btn active" data-vtab="matrix" aria-selected="true">[표 1] 아홉 판본 비교표 (12단락)</button>
        <button type="button" class="vtab-btn" data-vtab="appendix" aria-selected="false">[부록 1] 안사인 구연본 상세 (20단락)</button>
      </div>
      <div data-vpanel="matrix">
        <div class="vtable-scroll">
          <table class="vtable">
            <thead>${thead}</thead>
            <tbody>${tbody}</tbody>
          </table>
        </div>
        <p class="vtable-note">※ 9개 판본 모두 공통 핵심 서사(1~10단락)를 빠짐없이 포함하며, 두 후일담(11·12단락)과 장례 의식의 유래를 모두 갖춘 <strong>안사인 구연본 · 김덕삼 구연본</strong>을 대표 기초 판본으로 선정했습니다. (출처: 김형근·김헌선, 「제주도 무속신화 &lt;차사본풀이&gt; 연구」, 『정신문화연구』 31권 3호, 2008, 249쪽 표 재구성)</p>
      </div>
      <div data-vpanel="appendix" hidden>
        ${appendixHtml}
        <p class="vtable-note">※ 출처: 강진옥, 「&lt;차사본풀이&gt; 연구 — 강림(姜林)의 저승여행과 존재전환을 중심으로」, 『한국고전연구』 제25집, 2012, 8~9쪽 수록 표 정리</p>
      </div>
    `;
  }

  window.PPT_HOTSPOTS = {
    // 3장: 아홉 판본 서사 단락 비교 → 전체 서사 단락 비교표 팝업
    3: [
      {
        id: "s03-nine-versions",
        left: 468,
        top: 342,
        width: 772,
        height: 316,
        radius: 10,
        hint: "전체 서사 단락 비교표 +",
        chipPos: "top-right",
        ariaLabel: "아홉 판본 전체 서사 단락 비교표 보기",
        action: "popup",
        wide: true,
        tag: "제안서 2장 · [표 1] & [부록 1]",
        title: "<차사본풀이> 아홉 판본 전체 서사 단락 비교표",
        html: buildNineVersionsHtml()
      }
    ],

    // 6장: 강림 행 클릭 → 강림 캐릭터 바이블 이동
    6: [
      {
        id: "s06-gangrim",
        left: 44,
        top: 454,
        width: 382,
        height: 86,
        radius: 10,
        hint: "강림 바이블 ↗",
        ariaLabel: "강림 캐릭터 바이블로 이동",
        action: "link",
        href: "character.html?id=gangrim"
      }
    ],

    // 7장: 그 길의 동행(삽살개 · 선배 차사 나루) → 캐릭터 바이블 이동
    7: [
      {
        id: "s07-sapsal",
        left: 822,
        top: 386,
        width: 238,
        height: 246,
        radius: 10,
        hint: "바이블 ↗",
        ariaLabel: "설기·시루·절미 캐릭터 바이블로 이동",
        action: "link",
        href: "character.html?id=sapsal"
      },
      {
        id: "s07-naru",
        left: 1072,
        top: 268,
        width: 164,
        height: 364,
        radius: 10,
        hint: "바이블 ↗",
        ariaLabel: "선배 차사 나루 캐릭터 바이블로 이동",
        action: "link",
        href: "character.html?id=naru"
      }
    ],

    // 9장: 인물의 노래 4카드 → 각 캐릭터 바이블 이동
    9: [
      {
        id: "s09-gami",
        left: 657.6,
        top: 211.2,
        width: 277.6,
        height: 201.6,
        radius: 10,
        hint: "가미 부인 ↗",
        ariaLabel: "가미 부인 캐릭터 바이블로 이동",
        action: "link",
        href: "character.html?id=gami"
      },
      {
        id: "s09-naru",
        left: 954.4,
        top: 211.2,
        width: 277.6,
        height: 201.6,
        radius: 10,
        hint: "나루 ↗",
        ariaLabel: "선배 차사 나루 캐릭터 바이블로 이동",
        action: "link",
        href: "character.html?id=naru"
      },
      {
        id: "s09-sapsal",
        left: 657.6,
        top: 432.0,
        width: 277.6,
        height: 201.6,
        radius: 10,
        hint: "세 삽살개 ↗",
        ariaLabel: "세 삽살개 캐릭터 바이블로 이동",
        action: "link",
        href: "character.html?id=sapsal"
      },
      {
        id: "s09-raon",
        left: 954.4,
        top: 432.0,
        width: 277.6,
        height: 201.6,
        radius: 10,
        hint: "저승왕 라온 ↗",
        ariaLabel: "저승왕 라온 캐릭터 바이블로 이동",
        action: "link",
        href: "character.html?id=raon"
      }
    ],

    // 10장: 강림 프로필 + 3단계 성장 → 강림 캐릭터 바이블(단계 자동 선택) 이동
    10: [
      {
        id: "s10-gangrim-profile",
        left: 48.0,
        top: 153.6,
        width: 360.0,
        height: 480.0,
        radius: 12,
        hint: "강림 바이블 ↗",
        ariaLabel: "강림 캐릭터 바이블로 이동",
        action: "link",
        href: "character.html?id=gangrim"
      },
      {
        id: "s10-gangrim-stage1",
        left: 438,
        top: 148,
        width: 256,
        height: 486,
        radius: 10,
        hint: "01 바이블 ↗",
        chipPos: "top-right",
        ariaLabel: "강림 1단계 포교 장교 바이블로 이동",
        action: "link",
        href: "character.html?id=gangrim&stage=stage1"
      },
      {
        id: "s10-gangrim-stage2",
        left: 706,
        top: 148,
        width: 256,
        height: 486,
        radius: 10,
        hint: "02 바이블 ↗",
        chipPos: "top-right",
        ariaLabel: "강림 2단계 저승 여행 바이블로 이동",
        action: "link",
        href: "character.html?id=gangrim&stage=stage2"
      },
      {
        id: "s10-gangrim-stage3",
        left: 972,
        top: 148,
        width: 260,
        height: 486,
        radius: 10,
        hint: "03 바이블 ↗",
        chipPos: "top-right",
        ariaLabel: "강림 3단계 차사 좌정 바이블로 이동",
        action: "link",
        href: "character.html?id=gangrim&stage=stage3"
      }
    ],

    // 11장: 조연 6카드 → 각 캐릭터 바이블 이동
    11: [
      {
        id: "s11-gangsuk",
        left: 48.0,
        top: 153.6,
        width: 168.7,
        height: 480.0,
        radius: 10,
        hint: "바이블 ↗",
        ariaLabel: "부엌 할멈 강숙 캐릭터 바이블로 이동",
        action: "link",
        href: "character.html?id=gangsuk"
      },
      {
        id: "s11-gangsik",
        left: 228.2,
        top: 153.6,
        width: 168.7,
        height: 480.0,
        radius: 10,
        hint: "바이블 ↗",
        ariaLabel: "문짝 할아범 강식 캐릭터 바이블로 이동",
        action: "link",
        href: "character.html?id=gangsik"
      },
      {
        id: "s11-sapsal",
        left: 408.5,
        top: 153.6,
        width: 282.7,
        height: 480.0,
        radius: 10,
        hint: "세 삽살개 바이블 ↗",
        ariaLabel: "설기·시루·절미 캐릭터 바이블로 이동",
        action: "link",
        href: "character.html?id=sapsal"
      },
      {
        id: "s11-naru",
        left: 702.7,
        top: 153.6,
        width: 168.7,
        height: 480.0,
        radius: 10,
        hint: "바이블 ↗",
        ariaLabel: "선배 차사 나루 캐릭터 바이블로 이동",
        action: "link",
        href: "character.html?id=naru"
      },
      {
        id: "s11-raon",
        left: 883.0,
        top: 153.6,
        width: 168.7,
        height: 480.0,
        radius: 10,
        hint: "바이블 ↗",
        ariaLabel: "저승왕 라온 캐릭터 바이블로 이동",
        action: "link",
        href: "character.html?id=raon"
      },
      {
        id: "s11-gami",
        left: 1063.2,
        top: 153.6,
        width: 168.7,
        height: 480.0,
        radius: 10,
        hint: "바이블 ↗",
        ariaLabel: "가미 부인 캐릭터 바이블로 이동",
        action: "link",
        href: "character.html?id=gami"
      }
    ],

    // 12장: 인물 관계도 → 인터랙티브 인물 관계도(#relations) 섹션으로 바로 이동
    12: [
      {
        id: "s12-relations",
        left: 88,
        top: 138,
        width: 1104,
        height: 508,
        radius: 12,
        hint: "인터랙티브 인물 관계도 보기 ↓",
        ariaLabel: "인터랙티브 인물 관계도 섹션으로 이동",
        action: "link",
        href: "#relations"
      }
    ],

    // 17장: 02 미술저작물(강림 3단계 디자인) → 강림 캐릭터 바이블 이동
    17: [
      {
        id: "s17-gangrim-art",
        left: 450.3,
        top: 153.6,
        width: 379.3,
        height: 392.0,
        radius: 10,
        hint: "강림 바이블 ↗",
        ariaLabel: "강림 캐릭터 바이블로 이동",
        action: "link",
        href: "character.html?id=gangrim"
      }
    ],

    // 18장: 선행사례 사진 → 실제 기사 연결(코코) / 상세 분석(모아나) + 프로모션/MD 섹션 연결
    18: [
      {
        id: "s18-moana",
        left: 48.0,
        top: 201.6,
        width: 276.8,
        height: 238.0,
        radius: 8,
        hint: "선행사례 분석 +",
        ariaLabel: "모아나 뉴질랜드 프리미어 선행사례 분석 보기",
        action: "popup",
        tag: "선행사례 01 · Moana (2016)",
        title: "모아나 뉴질랜드 현지 프리미어 · 로컬 협업",
        image: "assets/ppt/s18_58.webp",
        body: [
          "2016년 12월 뉴질랜드 오클랜드에서 현지 성우·창작진(제메인 클레멘트, 레이첼 하우스, 테무에라 모리슨 등)이 참여한 레드카펫 프리미어를 개최해 원천 문화권과의 접점을 형성했습니다.",
          "이후 마오리어(Te Reo Māori) 더빙판 특별 개봉 등 지역 언어·문화권과 긴밀히 협업하며 문화적 존중과 초기 신뢰를 확보했습니다. (사진 출처: Woman's Day NZ, 2016.12)"
        ],
        ctaLabel: "프로모션 · 선행사례 섹션 보기 ↓",
        ctaHref: "#promo-moana"
      },
      {
        id: "s18-coco",
        left: 339.2,
        top: 201.6,
        width: 276.8,
        height: 238.0,
        radius: 8,
        hint: "Variety 기사 ↗",
        ariaLabel: "코코 멕시코 선행 개봉 Variety 실제 기사 열기 (새 탭)",
        action: "link",
        newTab: true,
        href: "https://variety.com/2017/film/news/morelia-disney-pixar-coco-opens-mexico-before-us-world-1202594154/"
      },
      {
        id: "s18-local-launch",
        left: 656,
        top: 146,
        width: 580,
        height: 282,
        radius: 10,
        hint: "프로모션 상세 ↓",
        ariaLabel: "프로모션 및 선행사례 분석 섹션으로 이동",
        action: "link",
        href: "#promotion"
      },
      {
        id: "s18-mascot-md",
        left: 656,
        top: 444,
        width: 580,
        height: 198,
        radius: 10,
        hint: "소비상품 · MD ↓",
        ariaLabel: "소비상품 및 MD 섹션으로 이동",
        action: "link",
        href: "#goods"
      }
    ]
  };
})();
