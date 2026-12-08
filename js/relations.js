// <강림: 저승으로 가는 길> 게임 스타일 인터랙티브 캐릭터 관계도
// - 8개 서사 핵심 노드 (이승 · 갈래길 · 저승) + 13개 방향성 관계선
// - 캐릭터 클릭 시 노드 확대 · 연관 화살표 하이라이트 · 서사 변화 인스펙터 표시
(() => {
  const REL_TYPES = {
    bond: { label: "돌봄 · 연대", color: "#DFB977", dash: "" },
    growth: { label: "성장 · 권한", color: "#5BC0BE", dash: "" },
    conflict: { label: "대립 · 집착", color: "#E06363", dash: "" },
    twist: { label: "진실 · 대비", color: "#B88CE8", dash: "6 5" }
  };

  // 1120 x 660 기준 좌표 (이승 좌측 · 경계 중앙 · 저승 우측)
  const NODES = [
    {
      id: "gangrim",
      name: "강림",
      sub: "포교 장교 → 저승 차사",
      realm: "이승 → 저승",
      realmKey: "center",
      x: 560,
      y: 315,
      size: "lg",
      ring: "#DFB977",
      avatar: "assets/cast/gangrim-avatar.webp",
      portrait: "assets/characters/gangrim-3-2d.webp",
      bibleUrl: "character.html?id=gangrim",
      quote: '"오빠들을 위해서라면 나는 뭐든지 할 수 있어."',
      before: "세 오빠를 잃은 결핍을 단련으로 메우며, 곁의 돌봄마저 외면한 채 홀로 버티던 고압적 관리",
      after: "동료와의 연대와 가택신의 마음을 깨닫고, 타인의 가족까지 지키는 저승의 차사이자 공주로 좌정"
    },
    {
      id: "brothers",
      name: "세 오빠",
      sub: "강산 · 강해 · 강천",
      realm: "이승 → 저승",
      realmKey: "living",
      x: 310,
      y: 112,
      size: "sm",
      ring: "#7ED3C6",
      emblem: "yut",
      quote: '"옥 윷 한 가락씩 나누어 가진 사남매의 약속"',
      before: "관리가 되겠다며 길을 떠났다가 가미 부인의 대신살이 희생양이 되어 실종된 세 오빠",
      after: "이승 복귀는 불가능하지만, 결말에 저승 관리가 되어 저승 새집에서 강림·가택신과 재회"
    },
    {
      id: "gataek",
      name: "가택신 부부",
      sub: "부엌 할멈 · 문짝 할아범",
      realm: "이승의 집",
      realmKey: "living",
      x: 138,
      y: 288,
      size: "md",
      ring: "#DFB977",
      avatar: "assets/cast/gataek-avatar.webp",
      portrait: "assets/cast/gataek-duo.webp",
      bibleUrl: "character.html?id=gataek",
      quote: '"문은 항상 열어 두고 있을 테니, 언제든 돌아오거라."',
      before: "그리움을 삼킨 채 집 안팎을 지키며 흰 떡·가위·저승 규율로 강림을 배웅하는 보호자",
      after: "강림이 부재 속에서 가치를 성찰한 뒤, 함께 빈집을 떠나 저승 새집으로 옮겨 재결합"
    },
    {
      id: "chiwon",
      name: "치원 원님",
      sub: "이승 고을 수령",
      realm: "이승 관아",
      realmKey: "living",
      x: 165,
      y: 510,
      size: "sm",
      ring: "#94A3B8",
      emblem: "seal",
      quote: '"저승행 적패지를 내어 준 이승의 상사"',
      before: "강림의 실무 능력만 높이 사되 내면의 상실에는 닿지 못한 채 저승행 적패지를 발급",
      after: "사건 종결 후 저승왕 라온과 함께 강림을 치하하고, 원혼을 위한 노잣돈 마련에 협조"
    },
    {
      id: "gami",
      name: "가미 부인",
      sub: "대적자 · 강림의 거울상",
      realm: "닫힌 이승의 집",
      realmKey: "border",
      x: 432,
      y: 552,
      size: "md",
      ring: "#E06363",
      avatar: "assets/cast/gami-avatar.webp",
      portrait: "assets/characters/gami-2d.webp",
      bibleUrl: "character.html?id=gami",
      quote: '"아들들을 위해서라면 나는 뭐든지 할 수 있단다."',
      before: "앓는 삼형제를 살리려 세 오빠의 수명을 훔치고, 가짜 적패지 바느질로 혼을 끌어들이는 어머니",
      after: "친아들(삽살개)과 강림 모두에게 왜곡된 사랑을 거부당하고 이승·저승 동시 재판에 회부"
    },
    {
      id: "sapsal",
      name: "세 삽살개",
      sub: "설기 · 시루 · 절미",
      realm: "갈래길 → 저승",
      realmKey: "border",
      x: 722,
      y: 534,
      size: "md",
      ring: "#5BC0BE",
      avatar: "assets/cast/sapsal-trio-avatar.webp",
      portrait: "assets/cast/sapsal-trio.webp",
      bibleUrl: "character.html?id=sapsal",
      quote: '"멍! / 킁! / 에취-!"',
      before: "대신살이의 대가로 짐승이 된 가미 부인의 삼형제이자, 흰 떡으로 강림을 따르는 코믹 길동무",
      after: "부채감을 넘어 어머니의 회유를 뿌리치고 바느질 바구니를 태워 강림을 구한 뒤 저승 수호동물로 승격"
    },
    {
      id: "naru",
      name: "선배 차사 나루",
      sub: "저승 본청 관리",
      realm: "저승 본청",
      realmKey: "afterlife",
      x: 960,
      y: 196,
      size: "md",
      ring: "#5BC0BE",
      avatar: "assets/cast/naru-avatar.webp",
      portrait: "assets/characters/naru-2d.webp",
      bibleUrl: "character.html?id=naru",
      quote: '"할 일은 산더미에… 저승문 심사 행렬은 구만리…"',
      before: "일손 부족에 찌들어 처음엔 강림에게 어리숙해 보였으나, 우는 아이의 마음을 끝까지 살피는 관리",
      after: "강림에게 협력과 돌봄의 의미를 일깨우고, 귀환길 원혼을 함께 보호하는 든든한 동료로 성장"
    },
    {
      id: "raon",
      name: "저승왕 라온",
      sub: "저승의 통치자",
      realm: "저승 궁궐",
      realmKey: "afterlife",
      x: 966,
      y: 432,
      size: "md",
      ring: "#DFB977",
      avatar: "assets/cast/raon-avatar.webp",
      portrait: "assets/characters/raon-2d.webp",
      bibleUrl: "character.html?id=raon",
      quote: '"삶은 산 자의 것이니 빼앗지 말고, 죽음은 망자의 것이니 넘보지 말 것."',
      before: "저승 법도를 내세워 강림을 가로막지만, 목검 대련으로 실력을 인정해 조사 권한을 맡기는 권위자",
      after: "강림의 불안을 위로하고 자청한 차사의 길을 받아들여 후계자이자 '저승의 공주'로 품음"
    }
  ];

  // 13개 방향성 서사 관계 (curve: 법선 방향 곡률 오프셋, labelT: 라벨 위치 0~1)
  const EDGES = [
    {
      id: "gangrim-brothers",
      from: "gangrim",
      to: "brothers",
      dir: "both",
      type: "bond",
      short: "여정의 동기 · 재회",
      curve: -34,
      labelT: 0.5,
      before: "옥 윷 한 가락만 남긴 채 사라져 강림의 집념과 결핍의 근원이 된 가족",
      trigger: "가미 부인의 집에서 쏟아진 옥 윷 세 가락을 보고 이미 오래전 죽었음을 직면",
      after: "이승으로 되돌리는 유혹을 거절하고, 스스로 차사가 되어 저승 새집에서 다시 한 식구로 재회"
    },
    {
      id: "gataek-gangrim",
      from: "gataek",
      to: "gangrim",
      dir: "both",
      type: "bond",
      short: "당연한 돌봄 → 성찰",
      curve: -36,
      labelT: 0.5,
      before: "강림이 소홀히 여기던 집의 보호자. 밤새 옷과 흰 떡·가위, 저승 규율을 챙겨 배웅",
      trigger: "저승에 닿은 뒤 오히려 커진 빈자리 속에서 보호자의 무게를 뒤늦게 자각",
      after: "소중한 가족으로 다시 품고, 결말에 함께 저승 새집으로 옮겨 여섯 식구 완성"
    },
    {
      id: "chiwon-gangrim",
      from: "chiwon",
      to: "gangrim",
      dir: "one",
      type: "growth",
      short: "실무 인정 · 적패지",
      curve: -24,
      labelT: 0.48,
      before: "유능함은 인정하나 상실에는 공감하지 못한 상사. 강림의 고집에 저승행 적패지를 발급",
      trigger: "강림이 가짜 적패지 사건을 해결하고 갈래길 원혼들의 구제를 요청",
      after: "이승·저승 공동 재판에서 강림을 치하하고 원혼들의 노잣돈 마련을 지원"
    },
    {
      id: "gangrim-gami",
      from: "gangrim",
      to: "gami",
      dir: "both",
      type: "conflict",
      short: "거울상 · 유혹 거절",
      curve: -28,
      labelT: 0.52,
      before: "가족을 잃은 탄원인에게 공감해 여정을 시작했으나, 실은 세 오빠를 빼앗은 장본인",
      trigger: "‘가족을 위해서라면 무엇이든 한다’는 같은 집념이 타인의 희생으로 이어진 파국을 목도",
      after: "세 오빠를 되살려 주겠다는 거래를 단호히 거절하며, 왜곡된 가족애와 완전히 결별"
    },
    {
      id: "gami-brothers",
      from: "gami",
      to: "brothers",
      dir: "one",
      type: "conflict",
      short: "대신살이 희생",
      curve: -52,
      labelT: 0.46,
      before: "앓는 삼형제의 수명을 늘리기 위해 세 오빠의 얼굴을 화장으로 바꾸고 가짜 적패지로 넘김",
      trigger: "가미 부인이 관아에 내민 그림에서 강림이 세 오빠의 얼굴을 알아보며 진실 추적이 시작",
      after: "모든 비극의 출발점이자, 강림이 차사가 되어 같은 일을 막기로 결심하는 근거가 됨"
    },
    {
      id: "gami-sapsal",
      from: "gami",
      to: "sapsal",
      dir: "both",
      type: "twist",
      short: "친모와 아들 · 거부",
      curve: 34,
      labelT: 0.5,
      before: "남의 수명을 훔쳐 살려 낸 친아들 삼형제. 대가로 저승에 들지 못한 채 삽살개가 됨",
      trigger: "절정부에서 어머니가 정체를 알아보고 회유하지만, 삼형제는 부채감과 동료애 사이에서 선택",
      after: "어머니의 왜곡된 사랑을 거부하고 바느질 바구니를 아궁이에 던져 주술의 굴레를 끊음"
    },
    {
      id: "gataek-gami",
      from: "gataek",
      to: "gami",
      dir: "both",
      type: "twist",
      short: "돌봄 vs 집착의 바느질",
      curve: 38,
      labelT: 0.5,
      before: "부엌 할멈의 주머니·옷 수선(헌신)과 가미 부인의 가짜 적패지(집착)가 거울처럼 대비",
      trigger: "강림이 부엌 할멈이 준 가위로 가미 부인의 원혼 결박을 끊어 내며 두 가족애가 정면 충돌",
      after: "상대를 지키는 돌봄이 타인을 해치는 집착을 이긴다는 작품의 시각적 핵심 대비 완성"
    },
    {
      id: "gangrim-sapsal",
      from: "gangrim",
      to: "sapsal",
      dir: "both",
      type: "bond",
      short: "길동무 → 연대",
      curve: 24,
      labelT: 0.52,
      before: "흰 떡 한 조각으로 맺은 갈래길 길동무. 강림이 관리의 권위를 풀고 그리움을 털어놓는 대상",
      trigger: "강물에서 삽살개를 구하며 단서보다 생명을 택하고, 절정부에서 삽살개들이 강림을 구출",
      after: "혼자 감당하던 강림에게 협력의 가치를 깨닫게 하고, 저승 수호동물로 계속 동행"
    },
    {
      id: "naru-gangrim",
      from: "naru",
      to: "gangrim",
      dir: "both",
      type: "growth",
      short: "마음 돌봄의 동료",
      curve: -32,
      labelT: 0.5,
      before: "일손에 쫓겨 허둥대는 어리숙한 관리로 보였으나, 우는 아이를 달래는 모습으로 강림을 일깨움",
      trigger: "현몽 심사와 노잣돈 호위를 함께 수행하며 실무 능력과 ‘마음을 돌보는 일’의 차이를 배움",
      after: "독선을 내려놓은 강림과 귀환길 원혼을 함께 지키며 평생 일할 저승 본청 동료로 발전"
    },
    {
      id: "raon-gangrim",
      from: "raon",
      to: "gangrim",
      dir: "both",
      type: "growth",
      short: "권위자 → 후계자 임명",
      curve: -42,
      labelT: 0.44,
      before: "저승 법도를 내세워 즉답을 미루는 엄격한 왕. 연무장 목검 대련으로 강림의 실력을 인정",
      trigger: "잔치 밤 강림의 불안을 위로하고, 사건 해결 후 스스로 차사의 길을 청하는 성장을 목도",
      after: "차사 임명과 함께 저승의 차기 지도자이자 ‘저승의 공주’로 맞아들이는 어른"
    },
    {
      id: "naru-sapsal",
      from: "naru",
      to: "sapsal",
      dir: "both",
      type: "bond",
      short: "현장 수호 팀워크",
      curve: 38,
      labelT: 0.36,
      before: "우는 아이를 함께 달래고 까마귀 습격과 노잣돈 배달에서 손발을 맞추는 현장 동료",
      trigger: "저승 본청과 갈래길 위기를 함께 넘기며 강림 일행의 따뜻한 팀워크를 형성",
      after: "결말 이후에도 차사 본청과 저승 수호동물로 망자들의 길을 함께 지킴"
    },
    {
      id: "raon-naru",
      from: "raon",
      to: "naru",
      dir: "one",
      type: "growth",
      short: "저승 행정 체계",
      curve: 24,
      labelT: 0.5,
      before: "명부의 질서를 수호하는 통치자와 일선에서 현몽·노잣돈을 떠받치는 충직한 실무자",
      trigger: "가짜 적패지로 저승 행정이 마비되자 강림에게 조사 권한을 맡겨 위기를 공동 돌파",
      after: "강림과 세 오빠가 합류하며 더욱 탄탄한 저승 행정 체계로 재편"
    },
    {
      id: "brothers-sapsal",
      from: "brothers",
      to: "sapsal",
      dir: "both",
      type: "twist",
      short: "엇갈린 수명 · 반전 축",
      curve: 120,
      labelT: 0.34,
      before: "강림과 관객은 삽살개들을 세 오빠로 짐작하지만, 실은 세 오빠의 수명을 대신 산 삼형제",
      trigger: "저승 본청에서 강림이 꺼낸 그림 속 얼굴을 보고 삽살개들이 대신살이의 진실을 자각",
      after: "부채감을 씻기 위해 스스로 옳은 선택을 내림으로써, 강림이 유혹을 이기는 결정적 근거가 됨"
    }
  ];

  const nodeMap = new Map(NODES.map((n) => [n.id, n]));
  const edgeMap = new Map(EDGES.map((e) => [e.id, e]));

  let activeFilter = "all";
  let selectedNodeId = null;
  let selectedEdgeId = null;

  const boardEl = document.getElementById("relBoard");
  const svgEl = document.getElementById("relSvg");
  const nodesLayer = document.getElementById("relNodesLayer");
  const inspectorEl = document.getElementById("relInspector");
  const filterBar = document.getElementById("relFilterBar");
  const resetBtn = document.getElementById("relResetBtn");
  const quickPickEl = document.getElementById("relQuickPick");

  if (!boardEl || !svgEl || !nodesLayer || !inspectorEl) return;

  const SVG_NS = "http://www.w3.org/2000/svg";
  const RADIUS_BY_SIZE = { lg: 52, md: 41, sm: 35 };

  function elSvg(tag, attrs) {
    const el = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, String(v)));
    }
    return el;
  }

  function computeCurve(edge) {
    const a = nodeMap.get(edge.from);
    const b = nodeMap.get(edge.to);
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const dist = Math.hypot(dx, dy) || 1;
    const ux = dx / dist;
    const uy = dy / dist;
    // 법선 벡터
    const nx = -uy;
    const ny = ux;
    const mx = (a.x + b.x) / 2 + nx * edge.curve;
    const my = (a.y + b.y) / 2 + ny * edge.curve;

    const rA = (RADIUS_BY_SIZE[a.size] || 40) + 7;
    const rB = (RADIUS_BY_SIZE[b.size] || 40) + 7;

    // 시작·끝 접선 방향 보정
    const sdx = mx - a.x;
    const sdy = my - a.y;
    const sLen = Math.hypot(sdx, sdy) || 1;
    const sx = a.x + (sdx / sLen) * rA;
    const sy = a.y + (sdy / sLen) * rA;

    const edx = mx - b.x;
    const edy = my - b.y;
    const eLen = Math.hypot(edx, edy) || 1;
    const ex = b.x + (edx / eLen) * rB;
    const ey = b.y + (edy / eLen) * rB;

    // 라벨 좌표 (2차 베지어 곡선 t 지점)
    const t = edge.labelT || 0.5;
    const mt = 1 - t;
    const lx = mt * mt * sx + 2 * mt * t * mx + t * t * ex;
    const ly = mt * mt * sy + 2 * mt * t * my + t * t * ey;

    return {
      d: `M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`,
      lx,
      ly
    };
  }

  function buildEmblemSvg(kind) {
    if (kind === "yut") {
      return `
        <svg class="rel-emblem-svg" viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <rect x="13" y="12" width="7" height="40" rx="3.5" fill="#7ED3C6" fill-opacity="0.92" />
          <rect x="24" y="10" width="7" height="44" rx="3.5" fill="#A6E8DC" />
          <rect x="35" y="10" width="7" height="44" rx="3.5" fill="#7ED3C6" fill-opacity="0.92" />
          <rect x="46" y="12" width="7" height="40" rx="3.5" fill="#5BB5A8" />
          <path d="M16.5 22v20M27.5 22v20M38.5 22v20M49.5 22v20" stroke="#0E2A2B" stroke-width="1.3" stroke-linecap="round" stroke-dasharray="2 4"/>
        </svg>`;
    }
    return `
      <svg class="rel-emblem-svg" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <rect x="15" y="11" width="34" height="42" rx="4" fill="#1C273D" stroke="#DFB977" stroke-width="2" />
        <path d="M23 22h18M23 30h18M23 38h11" stroke="#CBD5E1" stroke-width="2.2" stroke-linecap="round" />
        <rect x="35" y="36" width="9" height="9" rx="1.5" fill="#C94A4A" />
      </svg>`;
  }

  function renderSvgGraph() {
    svgEl.innerHTML = "";

    // 1. 화살촉 마커 정의
    const defs = elSvg("defs");
    Object.entries(REL_TYPES).forEach(([key, cfg]) => {
      const mEnd = elSvg("marker", {
        id: `arrow-end-${key}`,
        viewBox: "0 0 10 10",
        refX: "8.2",
        refY: "5",
        markerWidth: "6.5",
        markerHeight: "6.5",
        orient: "auto"
      });
      mEnd.appendChild(elSvg("path", { d: "M 0 1.4 L 9 5 L 0 8.6 z", fill: cfg.color }));
      defs.appendChild(mEnd);

      const mStart = elSvg("marker", {
        id: `arrow-start-${key}`,
        viewBox: "0 0 10 10",
        refX: "1.8",
        refY: "5",
        markerWidth: "6.5",
        markerHeight: "6.5",
        orient: "auto"
      });
      mStart.appendChild(elSvg("path", { d: "M 10 1.4 L 1 5 L 10 8.6 z", fill: cfg.color }));
      defs.appendChild(mStart);
    });
    svgEl.appendChild(defs);

    // 2. 세 층의 세계 구획 배경 (이승 / 갈래길 / 저승)
    const zonesG = elSvg("g", { class: "rel-zones" });
    const zoneSpecs = [
      { x: 18, w: 344, fill: "rgba(223, 185, 119, 0.04)", label: "이승 · THE LIVING" },
      { x: 374, w: 372, fill: "rgba(184, 140, 232, 0.035)", label: "경계 · 갈래길" },
      { x: 758, w: 344, fill: "rgba(91, 192, 190, 0.045)", label: "저승 · THE AFTERLIFE" }
    ];
    zoneSpecs.forEach((z) => {
      zonesG.appendChild(
        elSvg("rect", {
          x: z.x,
          y: 16,
          width: z.w,
          height: 628,
          rx: 14,
          fill: z.fill,
          stroke: "rgba(203, 213, 225, 0.07)",
          "stroke-width": 1
        })
      );
      const t = elSvg("text", {
        x: z.x + z.w / 2,
        y: 42,
        "text-anchor": "middle",
        fill: "rgba(183, 195, 211, 0.42)",
        "font-size": 11,
        "font-weight": 600,
        "letter-spacing": "0.08em"
      });
      t.textContent = z.label;
      zonesG.appendChild(t);
    });
    svgEl.appendChild(zonesG);

    // 3. 관계 화살표 그룹
    const edgesG = elSvg("g", { class: "rel-edges-group" });
    const labelsG = elSvg("g", { class: "rel-edge-labels-group" });

    EDGES.forEach((edge) => {
      const cfg = REL_TYPES[edge.type];
      const geom = computeCurve(edge);

      const g = elSvg("g", {
        class: "rel-edge",
        "data-edge-id": edge.id,
        "data-type": edge.type,
        "data-from": edge.from,
        "data-to": edge.to
      });

      // 클릭하기 편한 투명 히트 패스
      const hit = elSvg("path", {
        d: geom.d,
        fill: "none",
        stroke: "transparent",
        "stroke-width": 18,
        class: "rel-edge-hit"
      });

      const lineAttrs = {
        d: geom.d,
        fill: "none",
        stroke: cfg.color,
        "stroke-width": 2.1,
        "stroke-linecap": "round",
        "marker-end": `url(#arrow-end-${edge.type})`,
        class: "rel-edge-path"
      };
      if (edge.dir === "both") {
        lineAttrs["marker-start"] = `url(#arrow-start-${edge.type})`;
      }
      if (cfg.dash) {
        lineAttrs["stroke-dasharray"] = cfg.dash;
      }
      const path = elSvg("path", lineAttrs);

      g.appendChild(hit);
      g.appendChild(path);
      g.addEventListener("click", (e) => {
        e.stopPropagation();
        selectEdge(edge.id);
      });
      edgesG.appendChild(g);

      // 화살표 위 마이크로 라벨 칩
      const lg = elSvg("g", {
        class: "rel-edge-label",
        "data-edge-id": edge.id,
        "data-type": edge.type,
        "data-from": edge.from,
        "data-to": edge.to,
        transform: `translate(${geom.lx.toFixed(1)}, ${geom.ly.toFixed(1)})`
      });

      const approxW = Math.max(76, edge.short.length * 7.8 + 18);
      lg.appendChild(
        elSvg("rect", {
          x: (-approxW / 2).toFixed(1),
          y: -11,
          width: approxW.toFixed(1),
          height: 22,
          rx: 11,
          fill: "#0D1526",
          stroke: cfg.color,
          "stroke-opacity": 0.65,
          "stroke-width": 1
        })
      );

      const txt = elSvg("text", {
        x: 0,
        y: 3.5,
        "text-anchor": "middle",
        fill: "#E8EDF4",
        "font-size": 10.5,
        "font-weight": 500
      });
      txt.textContent = edge.short;
      lg.appendChild(txt);

      lg.addEventListener("click", (e) => {
        e.stopPropagation();
        selectEdge(edge.id);
      });
      labelsG.appendChild(lg);
    });

    svgEl.appendChild(edgesG);
    svgEl.appendChild(labelsG);
  }

  function renderNodes() {
    nodesLayer.innerHTML = "";
    NODES.forEach((node) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `rel-node size-${node.size}`;
      btn.dataset.nodeId = node.id;
      btn.style.left = `${(node.x / 1120) * 100}%`;
      btn.style.top = `${(node.y / 660) * 100}%`;
      btn.style.setProperty("--node-ring", node.ring);
      btn.setAttribute("aria-label", `${node.name} 관계 보기`);

      const avatarInner = node.avatar
        ? `<img src="${node.avatar}" alt="${node.name}" loading="lazy" />`
        : buildEmblemSvg(node.emblem);

      btn.innerHTML = `
        <span class="rel-node-ring">${avatarInner}</span>
        <span class="rel-node-tag">
          <strong>${node.name}</strong>
          <em>${node.sub}</em>
        </span>
      `;

      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (selectedNodeId === node.id) {
          resetSelection();
        } else {
          selectNode(node.id);
        }
      });

      nodesLayer.appendChild(btn);
    });
  }

  function renderQuickPicks() {
    if (!quickPickEl) return;
    quickPickEl.innerHTML = NODES.map(
      (n) => `<button type="button" class="rel-quick-btn" data-quick-id="${n.id}">${n.name}</button>`
    ).join("");
    quickPickEl.querySelectorAll(".rel-quick-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.quickId;
        if (selectedNodeId === id) resetSelection();
        else selectNode(id);
      });
    });
  }

  function updateVisualState() {
    const nodeBtns = nodesLayer.querySelectorAll(".rel-node");
    const edgeEls = svgEl.querySelectorAll(".rel-edge");
    const labelEls = svgEl.querySelectorAll(".rel-edge-label");

    let focusedNodes = null;
    let focusedEdges = null;

    if (selectedNodeId) {
      focusedNodes = new Set([selectedNodeId]);
      focusedEdges = new Set();
      EDGES.forEach((e) => {
        if (activeFilter !== "all" && e.type !== activeFilter) return;
        if (e.from === selectedNodeId || e.to === selectedNodeId) {
          focusedEdges.add(e.id);
          focusedNodes.add(e.from);
          focusedNodes.add(e.to);
        }
      });
    } else if (selectedEdgeId) {
      const edge = edgeMap.get(selectedEdgeId);
      if (edge) {
        focusedNodes = new Set([edge.from, edge.to]);
        focusedEdges = new Set([edge.id]);
      }
    } else if (activeFilter !== "all") {
      focusedNodes = new Set();
      focusedEdges = new Set();
      EDGES.forEach((e) => {
        if (e.type === activeFilter) {
          focusedEdges.add(e.id);
          focusedNodes.add(e.from);
          focusedNodes.add(e.to);
        }
      });
    }

    nodeBtns.forEach((btn) => {
      const id = btn.dataset.nodeId;
      const isSelected = id === selectedNodeId;
      const isConnected = focusedNodes ? focusedNodes.has(id) : true;
      btn.classList.toggle("is-selected", isSelected);
      btn.classList.toggle("is-related", Boolean(focusedNodes && isConnected && !isSelected));
      btn.classList.toggle("is-dim", Boolean(focusedNodes && !isConnected));
      btn.setAttribute("aria-pressed", isSelected ? "true" : "false");
    });

    edgeEls.forEach((el) => {
      const id = el.dataset.edgeId;
      const isActive = focusedEdges ? focusedEdges.has(id) : true;
      const isFocused = Boolean(focusedEdges && isActive);
      el.classList.toggle("is-active", isFocused);
      el.classList.toggle("is-dim", Boolean(focusedEdges && !isActive));
    });

    labelEls.forEach((el) => {
      const id = el.dataset.edgeId;
      const isActive = focusedEdges ? focusedEdges.has(id) : true;
      const isFocused = Boolean(focusedEdges && isActive);
      el.classList.toggle("is-active", isFocused);
      el.classList.toggle("is-dim", Boolean(focusedEdges && !isActive));
    });

    if (quickPickEl) {
      quickPickEl.querySelectorAll(".rel-quick-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.quickId === selectedNodeId);
      });
    }

    if (resetBtn) {
      resetBtn.hidden = !selectedNodeId && !selectedEdgeId && activeFilter === "all";
    }
  }

  function renderDefaultInspector() {
    inspectorEl.innerHTML = `
      <div class="rel-insp-empty">
        <div class="rel-insp-kicker">서사 관계망 안내</div>
        <h3 class="rel-insp-title">인물이나 화살표를 눌러 보세요</h3>
        <p class="rel-insp-desc">
          캐릭터를 누르면 해당 인물이 확대되고 연결된 관계선만 밝아지며,
          서로 어떤 영향을 주고받아 어떻게 변화하는지 한눈에 볼 수 있습니다.
        </p>

        <div class="rel-axis-list">
          <div class="rel-axis-item">
            <span class="rel-axis-dot" style="background:#DFB977;"></span>
            <div>
              <strong>이승의 결핍과 돌봄</strong>
              <span>잃어버린 세 오빠와 당연시하던 가택신의 헌신</span>
            </div>
          </div>
          <div class="rel-axis-item">
            <span class="rel-axis-dot" style="background:#E06363;"></span>
            <div>
              <strong>갈래길의 거울상과 반전</strong>
              <span>가미 부인의 집착과 대신살이 삼형제(세 삽살개)의 선택</span>
            </div>
          </div>
          <div class="rel-axis-item">
            <span class="rel-axis-dot" style="background:#5BC0BE;"></span>
            <div>
              <strong>저승의 연대와 성장</strong>
              <span>선배 차사 나루의 돌봄과 저승왕 라온의 후계자 임명</span>
            </div>
          </div>
        </div>

        <button type="button" class="rel-start-btn" data-pick-node="gangrim">
          주인공 강림부터 보기 →
        </button>
      </div>
    `;
    const startBtn = inspectorEl.querySelector("[data-pick-node]");
    if (startBtn) {
      startBtn.addEventListener("click", () => selectNode("gangrim"));
    }
  }

  function renderNodeInspector(nodeId) {
    const node = nodeMap.get(nodeId);
    if (!node) return;

    const connectedEdges = EDGES.filter((e) => {
      if (activeFilter !== "all" && e.type !== activeFilter) return false;
      return e.from === nodeId || e.to === nodeId;
    });

    const portraitHtml = node.portrait
      ? `<img src="${node.portrait}" alt="${node.name}" class="rel-insp-portrait-img" />`
      : node.avatar
      ? `<img src="${node.avatar}" alt="${node.name}" class="rel-insp-portrait-img" />`
      : `<div class="rel-insp-emblem">${buildEmblemSvg(node.emblem)}</div>`;

    const relCardsHtml = connectedEdges.length
      ? connectedEdges
          .map((e) => {
            const otherId = e.from === nodeId ? e.to : e.from;
            const other = nodeMap.get(otherId);
            const cfg = REL_TYPES[e.type];
            const miniAvatar = other.avatar
              ? `<img src="${other.avatar}" alt="${other.name}" class="rel-mini-avatar" />`
              : `<span class="rel-mini-emblem">${buildEmblemSvg(other.emblem)}</span>`;
            const dirSymbol = e.dir === "both" ? "↔" : e.from === nodeId ? "→" : "←";

            return `
              <button type="button" class="rel-conn-card" data-jump-node="${other.id}">
                <div class="rel-conn-head">
                  <div class="rel-conn-who">
                    ${miniAvatar}
                    <div>
                      <strong>${other.name}</strong>
                      <span class="rel-conn-dir">${dirSymbol} ${e.short}</span>
                    </div>
                  </div>
                  <span class="rel-type-pill" style="--pill-c:${cfg.color};">${cfg.label}</span>
                </div>
                <div class="rel-conn-flow">
                  <p><em>출발</em> ${e.before}</p>
                  <p><em>변화</em> ${e.after}</p>
                </div>
              </button>
            `;
          })
          .join("")
      : `<p class="rel-insp-empty-note">선택한 관계 필터에 해당하는 연결이 없습니다. 상단에서 ‘전체’를 눌러 보세요.</p>`;

    inspectorEl.innerHTML = `
      <div class="rel-insp-card">
        <div class="rel-insp-top">
          <div class="rel-insp-portrait" style="--node-ring:${node.ring};">
            ${portraitHtml}
          </div>
          <div class="rel-insp-meta">
            <span class="rel-realm-pill">${node.realm}</span>
            <h3 class="rel-insp-name">${node.name}</h3>
            <div class="rel-insp-sub">${node.sub}</div>
          </div>
        </div>

        <p class="rel-insp-quote">${node.quote}</p>

        <div class="rel-arc-box">
          <div class="rel-arc-row">
            <span class="rel-arc-tag">여정 전</span>
            <p>${node.before}</p>
          </div>
          <div class="rel-arc-arrow" aria-hidden="true">↓</div>
          <div class="rel-arc-row is-after">
            <span class="rel-arc-tag">변화 후</span>
            <p>${node.after}</p>
          </div>
        </div>

        <div class="rel-conn-head-row">
          <h4>연결된 관계와 변화 (${connectedEdges.length})</h4>
          <span>인물 클릭 시 이동</span>
        </div>
        <div class="rel-conn-list">
          ${relCardsHtml}
        </div>

        <div class="rel-insp-footer">
          ${
            node.bibleUrl
              ? `<a href="${node.bibleUrl}" class="rel-bible-cta">캐릭터 바이블 자세히 보기 →</a>`
              : ""
          }
          <button type="button" class="rel-close-cta" data-reset-rel>전체 관계도 보기</button>
        </div>
      </div>
    `;

    inspectorEl.querySelectorAll("[data-jump-node]").forEach((btn) => {
      btn.addEventListener("click", () => selectNode(btn.dataset.jumpNode));
    });
    const closeCta = inspectorEl.querySelector("[data-reset-rel]");
    if (closeCta) closeCta.addEventListener("click", resetSelection);
  }

  function renderEdgeInspector(edgeId) {
    const edge = edgeMap.get(edgeId);
    if (!edge) return;
    const fromNode = nodeMap.get(edge.from);
    const toNode = nodeMap.get(edge.to);
    const cfg = REL_TYPES[edge.type];
    const dirSymbol = edge.dir === "both" ? "↔" : "→";

    const renderMini = (n) =>
      n.avatar
        ? `<img src="${n.avatar}" alt="${n.name}" class="rel-pair-avatar" />`
        : `<span class="rel-pair-emblem">${buildEmblemSvg(n.emblem)}</span>`;

    inspectorEl.innerHTML = `
      <div class="rel-insp-card">
        <span class="rel-type-pill" style="--pill-c:${cfg.color};">${cfg.label}</span>
        <h3 class="rel-insp-name" style="margin-top:8px;">${edge.short}</h3>

        <div class="rel-pair-row">
          <button type="button" class="rel-pair-btn" data-jump-node="${fromNode.id}">
            ${renderMini(fromNode)}
            <strong>${fromNode.name}</strong>
          </button>
          <span class="rel-pair-arrow" style="color:${cfg.color};">${dirSymbol}</span>
          <button type="button" class="rel-pair-btn" data-jump-node="${toNode.id}">
            ${renderMini(toNode)}
            <strong>${toNode.name}</strong>
          </button>
        </div>

        <div class="rel-arc-box">
          <div class="rel-arc-row">
            <span class="rel-arc-tag">초반 관계</span>
            <p>${edge.before}</p>
          </div>
          <div class="rel-arc-arrow" aria-hidden="true">↓</div>
          <div class="rel-arc-row">
            <span class="rel-arc-tag">전환 계기</span>
            <p>${edge.trigger}</p>
          </div>
          <div class="rel-arc-arrow" aria-hidden="true">↓</div>
          <div class="rel-arc-row is-after">
            <span class="rel-arc-tag">관계 변화</span>
            <p>${edge.after}</p>
          </div>
        </div>

        <div class="rel-insp-footer">
          <button type="button" class="rel-close-cta" data-reset-rel>전체 관계도 보기</button>
        </div>
      </div>
    `;

    inspectorEl.querySelectorAll("[data-jump-node]").forEach((btn) => {
      btn.addEventListener("click", () => selectNode(btn.dataset.jumpNode));
    });
    const closeCta = inspectorEl.querySelector("[data-reset-rel]");
    if (closeCta) closeCta.addEventListener("click", resetSelection);
  }

  function selectNode(nodeId) {
    selectedNodeId = nodeId;
    selectedEdgeId = null;
    updateVisualState();
    renderNodeInspector(nodeId);
  }

  function selectEdge(edgeId) {
    selectedEdgeId = edgeId;
    selectedNodeId = null;
    updateVisualState();
    renderEdgeInspector(edgeId);
  }

  function resetSelection() {
    selectedNodeId = null;
    selectedEdgeId = null;
    updateVisualState();
    renderDefaultInspector();
  }

  // 필터 바 바인딩
  if (filterBar) {
    filterBar.querySelectorAll("[data-rel-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.dataset.relFilter;
        filterBar.querySelectorAll("[data-rel-filter]").forEach((b) => {
          b.classList.toggle("active", b === btn);
        });
        if (selectedEdgeId) {
          const curEdge = edgeMap.get(selectedEdgeId);
          if (activeFilter !== "all" && curEdge && curEdge.type !== activeFilter) {
            selectedEdgeId = null;
            renderDefaultInspector();
          }
        } else if (selectedNodeId) {
          renderNodeInspector(selectedNodeId);
        }
        updateVisualState();
      });
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      activeFilter = "all";
      if (filterBar) {
        filterBar.querySelectorAll("[data-rel-filter]").forEach((b) => {
          b.classList.toggle("active", b.dataset.relFilter === "all");
        });
      }
      resetSelection();
    });
  }

  // 빈 캔버스 클릭 시 선택 해제
  boardEl.addEventListener("click", () => {
    if (selectedNodeId || selectedEdgeId) {
      resetSelection();
    }
  });

  // ESC 키로 선택 해제
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && (selectedNodeId || selectedEdgeId)) {
      resetSelection();
    }
  });

  // 초기 렌더링
  renderSvgGraph();
  renderNodes();
  renderQuickPicks();
  renderDefaultInspector();
  updateVisualState();

  // 모바일 가로 스크롤 시 중앙(강림)으로 자연스럽게 정렬
  const scroller = boardEl.closest(".rel-canvas-scroll");
  if (scroller && scroller.scrollWidth > scroller.clientWidth) {
    scroller.scrollLeft = Math.round((scroller.scrollWidth - scroller.clientWidth) / 2);
  }
})();
