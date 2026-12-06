// PPTX v24 기반 20장 네이티브 HTML 발표 슬라이드 렌더러
(function () {
  const D = window.GANGRIM_DATA;
  if (!D) return;

  function frame(num, sectionTag, headline, innerHtml) {
    const pad = String(num).padStart(2, "0");
    return `
      <article class="ppt-slide" id="slide-${pad}" data-slide="${num}">
        <div>
          <div class="ppt-slide-head">
            <span class="ppt-section-tag">${sectionTag}</span>
            <span class="ppt-running-title">강림: 저승으로 가는 길</span>
          </div>
          ${headline ? `<h2 class="ppt-headline">${headline}</h2>` : ""}
        </div>
        <div class="ppt-body">${innerHtml}</div>
        <div class="ppt-foot">
          <span>신화와 콘텐츠 IP 개발 8조</span>
          <span class="ppt-page-num">${pad} / 20</span>
        </div>
      </article>
    `;
  }

  // Build exact 20 slides faithfully from PPTX v24 content + extracted v24 media
  const SLIDE_BUILDERS = [
    // 01 Cover
    () => frame(1, "표지 · 디즈니 장편 애니메이션 기획 제안", "", `
      <div style="padding:18px 8px;">
        <div style="font-family:var(--font-display); font-size:1.02rem; font-weight:700; color:var(--ink-body); margin-bottom:10px;">
          디즈니 장편 애니메이션 기획 제안
        </div>
        <div style="font-family:var(--font-display); font-size:clamp(2.8rem, 7vw, 4.6rem); font-weight:800; color:var(--navy); line-height:1.05; letter-spacing:-0.03em;">
          강림
        </div>
        <div style="font-family:var(--font-display); font-size:clamp(1.35rem, 3vw, 2.05rem); font-weight:700; color:var(--navy); margin:6px 0 24px;">
          저승으로 가는 길
        </div>

        <div style="display:flex; flex-wrap:wrap; align-items:center; gap:8px; margin-bottom:22px;">
          <span style="font-size:0.8rem; font-weight:700; color:var(--ink-muted); margin-right:6px;">장르</span>
          ${["장편 애니메이션", "가족", "뮤지컬", "판타지", "코미디", "어드벤처", "액션"].map((g) => `
            <span style="padding:5px 12px; border-radius:999px; background:var(--surface-tint); color:var(--navy); font-size:0.82rem; font-weight:700;">${g}</span>
          `).join("")}
        </div>

        <div class="ppt-grid-4" style="padding-top:16px; border-top:1px solid var(--border);">
          <div>
            <div style="font-size:0.75rem; color:var(--ink-muted); margin-bottom:3px;">원작</div>
            <strong style="font-size:0.95rem; color:var(--ink);">제주 무속신화 차사본풀이</strong>
          </div>
          <div>
            <div style="font-size:0.75rem; color:var(--ink-muted); margin-bottom:3px;">상영 시간</div>
            <strong style="font-size:0.95rem; color:var(--ink);">105분</strong>
          </div>
          <div>
            <div style="font-size:0.75rem; color:var(--ink-muted); margin-bottom:3px;">핵심 주제</div>
            <strong style="font-size:0.95rem; color:var(--ink);">잃어버린 가족에 대한 그리움</strong>
          </div>
          <div>
            <div style="font-size:0.75rem; color:var(--ink-muted); margin-bottom:3px;">캐치프레이즈</div>
            <strong style="font-size:0.95rem; color:var(--crimson);">가족을 찾아, 세상 너머로</strong>
          </div>
        </div>
      </div>
    `),

    // 02 Overview & R1-R5 Mapping
    () => {
      const rRows = [
        { code: "R1", label: "소재 선정과 합목적성", slides: [3, 4] },
        { code: "R2", label: "보편성과 특수성의 균형", slides: [5, 6, 7] },
        { code: "R3", label: "캐릭터·서사·세계관과 확장성", slides: [8, 9, 10, 11, 12, 13] },
        { code: "R4", label: "문화적 진정성과 각색 전략", slides: [14, 15, 16] },
        { code: "R5", label: "IP 확보·활용 전략", slides: [17, 18, 19] }
      ];
      return frame(2, "기획 제안", "한 장으로 보는 강림: 저승으로 가는 길", `
        <div class="ppt-grid-2" style="align-items:start;">
          <div>
            <div class="ppt-kicker">핵심 주제</div>
            <div style="font-family:var(--font-display); font-size:1.38rem; font-weight:800; color:var(--ink); margin-bottom:6px;">
              잃어버린 가족에 대한 그리움
            </div>
            <div style="font-size:0.8rem; color:var(--ink-muted); margin-bottom:14px;">
              디즈니 프린세스 전환 조건 · 주체적 여성 서사 · 애니메이션과 뮤지컬 연출 · 캐릭터 상품화
            </div>
            <div style="display:grid; gap:10px;">
              <div class="ppt-card">
                <div style="display:flex; justify-content:space-between;"><strong style="color:var(--navy);">서사</strong><span class="ppt-num-ghost">01</span></div>
                <div style="font-weight:700; font-size:0.9rem; margin-top:4px;">혼자 감당하던 주인공이 만남으로 깨닫는 돌봄과 연대</div>
                <div style="font-size:0.8rem; color:var(--ink-body);">세 오빠를 찾아 저승으로, 차사이자 저승의 공주로</div>
              </div>
              <div class="ppt-card">
                <div style="display:flex; justify-content:space-between;"><strong style="color:var(--navy);">세계관</strong><span class="ppt-num-ghost">02</span></div>
                <div style="font-weight:700; font-size:0.9rem; margin-top:4px;">한국 상장례 문화와 설화로 세운 저승</div>
                <div style="font-size:0.8rem; color:var(--ink-body);">이승 · 갈래길 · 저승, 적패지 · 노잣돈 · 현몽</div>
              </div>
              <div class="ppt-card">
                <div style="display:flex; justify-content:space-between;"><strong style="color:var(--navy);">IP 전략</strong><span class="ppt-num-ghost">03</span></div>
                <div style="font-weight:700; font-size:0.9rem; margin-top:4px;">세 삽살개의 펫 리테일과 저승 행정 스핀오프</div>
                <div style="font-size:0.8rem; color:var(--ink-body);">한국 로컬 런칭에서 세대를 아우르는 프랜차이즈로</div>
              </div>
            </div>
          </div>

          <div class="ppt-card white">
            <div class="ppt-kicker">요구사항 대응표 (슬라이드 번호를 눌러 바로 이동)</div>
            <div style="display:grid; gap:10px; margin-top:10px;">
              ${rRows.map((r) => `
                <div style="padding:11px 12px; border-radius:10px; background:var(--surface-soft); border:1px solid var(--border);">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:7px; flex-wrap:wrap;">
                    <div><strong style="color:var(--crimson); margin-right:6px;">${r.code}</strong><strong style="font-size:0.88rem;">${r.label}</strong></div>
                  </div>
                  <div style="display:flex; flex-wrap:wrap; gap:6px;">
                    ${r.slides.map((sn) => `
                      <button type="button" class="snum-btn" data-jump-slide="${sn}" style="width:auto; padding:0 10px; height:28px; background:var(--navy); color:#fff; border-color:var(--navy);">${sn}장</button>
                    `).join("")}
                  </div>
                </div>
              `).join("")}
            </div>
          </div>
        </div>
      `);
    },

    // 03 Origin & 9 Variants
    () => {
      const r = D.research;
      const steps = [
        ["초감제", "모든 신을 청하고 망인의 말을 전함", false],
        ["차사본풀이", "차사의 내력을 노래해 고이 데려가기를 빎", true],
        ["상당숙여 막방광침", "영혼이 가져갈 물건을 내놓고 마지막으로 빎", false],
        ["액막이", "집안의 액을 막음", false],
        ["도진", "모든 신을 보냄", false]
      ];
      return frame(3, "01 · 이야기의 뿌리 | 소재 선정", "망자를 보내는 굿 속 차사의 내력, 차사본풀이", `
        <div style="margin-bottom:14px;">
          <div style="font-size:0.86rem; margin-bottom:8px;">
            <strong style="color:var(--navy); margin-right:8px;">귀양풀이</strong>
            <span style="color:var(--ink-muted);">죽은 영혼을 위로해 저승으로 고이 보내는 굿</span>
          </div>
          <div class="ppt-grid-5">
            ${steps.map(([t, d, hl]) => `
              <div class="ppt-card ${hl ? "tint" : ""}" style="${hl ? "border-color:var(--navy); border-width:2px;" : ""}">
                <strong style="display:block; font-size:0.86rem; color:${hl ? "var(--navy)" : "var(--ink)"}; margin-bottom:3px;">${t}</strong>
                <span style="font-size:0.76rem; color:${hl ? "var(--navy)" : "var(--ink-body)"};">${d}</span>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="ppt-grid-2" style="grid-template-columns:minmax(0,0.8fr) minmax(0,1.2fr); align-items:start;">
          <div style="display:grid; gap:10px;">
            <div style="font-family:var(--font-display); font-weight:800; color:var(--navy); font-size:0.94rem;">선정 이유</div>
            <div class="ppt-card">
              <div style="display:flex; justify-content:space-between; margin-bottom:4px;"><strong style="color:var(--crimson);">이유 01</strong><span class="ppt-num-ghost">01</span></div>
              <div style="font-size:0.88rem; font-weight:600;">이승과 저승을 오가는 모험 서사에 가족을 향한 그리움과 한국의 장례 문화가 함께 담긴 이야기</div>
            </div>
            <div class="ppt-card">
              <div style="display:flex; justify-content:space-between; margin-bottom:4px;"><strong style="color:var(--crimson);">이유 02</strong><span class="ppt-num-ghost">02</span></div>
              <div style="font-size:0.88rem; font-weight:600;">두 후일담과 장례의 유래를 모두 담은 안사인본 · 김덕삼본을 기초 판본으로 선정</div>
            </div>
          </div>

          <div class="ppt-card white">
            <div style="font-family:var(--font-display); font-weight:800; color:var(--navy); font-size:0.94rem; margin-bottom:8px;">아홉 판본의 서사 단락 비교</div>
            <div class="matrix-wrap">
              <table class="variant-table">
                <thead>
                  <tr>
                    <th>단락</th>
                    ${r.variants.map((v, i) => `<th class="${r.featuredVariants.includes(i) ? "featured" : ""}">${v}</th>`).join("")}
                  </tr>
                </thead>
                <tbody>
                  ${r.variantRows.map((row) => `
                    <tr>
                      <td>${row.group}<br/><span style="font-size:0.7rem; color:var(--ink-muted); font-weight:400;">${row.label}</span></td>
                      ${row.vals.map((val, i) => {
                        const feat = r.featuredVariants.includes(i);
                        return `<td class="${feat ? "featured" : ""}">${val ? `<span class="dot-on ${feat ? "red" : ""}"></span>` : `<span class="dot-off">–</span>`}</td>`;
                      }).join("")}
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
            <div style="margin-top:8px; font-size:0.72rem; color:var(--ink-muted);">출처: 김형근 · 김헌선, 「제주도 무속신화 차사본풀이 연구」, 『정신문화연구』 31권 3호, 한국학중앙연구원, 2008의 표를 재구성</div>
          </div>
        </div>
      `);
    },

    // 04 Reading Chasabonpuri through Family
    () => {
      const cols = [
        {
          num: "01", title: "집 안과 밖, 공간의 대비", foot: "집 밖에서 잃고 집 안의 정성으로 여는 길",
          items: [
            ["버무왕 삼형제", "부모가 그리워 집으로 가던 길, 집 밖 과양생땅에서 맞은 죽음"],
            ["강림과 큰부인", "집 밖을 떠돌던 강림, 큰부인의 정성으로 차린 저승길 채비"],
            ["조왕신 · 문전신", "집을 지키는 가택신이 강림의 저승길을 도움"]
          ]
        },
        {
          num: "02", title: "사건을 여는 그리움", foot: "가족을 향한 그리움에서 출발하는 세 이야기",
          items: [
            ["버무왕 삼형제", "부모가 그리워 수행하던 절을 떠남"],
            ["과양생처", "잃은 세 아들의 죽음을 밝혀 달라는 탄원"],
            ["큰부인", "저승길에 오른 남편 강림을 향한 그리움"]
          ]
        },
        {
          num: "03", title: "장례의 유래", foot: "떠난 가족을 잘 보내려는 마음이 의례로",
          items: [
            ["귀양풀이의 목적", "망자를 저승으로 고이 보내는 굿"],
            ["헹기못의 귀신", "제대로 보내지 못한 혼의 굶주림 (안사인본)"],
            ["큰부인의 장례", "혼이 떠난 강림을 위해 치른 장례 — 수의 · 입관 · 봉분 · 기일 제사 (김덕삼본)"]
          ]
        }
      ];
      return frame(4, "01 · 이야기의 뿌리 | 소재 선정", "가족으로 읽는 차사본풀이", `
        <div class="ppt-grid-3">
          ${cols.map((c) => `
            <div class="ppt-card" style="display:flex; flex-direction:column; justify-content:space-between;">
              <div>
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
                  <strong style="font-family:var(--font-display); font-size:1.05rem; color:var(--navy);">${c.title}</strong>
                  <span class="ppt-num-ghost" style="font-size:1.3rem;">${c.num}</span>
                </div>
                <div style="display:grid; gap:12px; margin-bottom:16px;">
                  ${c.items.map(([h, b]) => `
                    <div>
                      <strong style="display:block; font-size:0.9rem; color:var(--ink);">${h}</strong>
                      <span style="font-size:0.82rem; color:var(--ink-body);">${b}</span>
                    </div>
                  `).join("")}
                </div>
              </div>
              <div style="padding:10px 12px; border-radius:10px; background:var(--surface-tint); color:var(--navy); font-weight:700; font-size:0.82rem;">
                ${c.foot}
              </div>
            </div>
          `).join("")}
        </div>
      `);
    },

    // 05 Why Chasabonpuri over other Korean Myths
    () => frame(5, "02 · 모두의 그리움 | 보편성과 특수성", "차사본풀이를 고른 이유, 위계 없이 통하는 가족의 마음", `
      <div class="ppt-grid-2">
        <div class="ppt-card">
          <div style="font-size:0.78rem; font-weight:700; color:var(--ink-muted);">저승 여행 · 가족 재결합을 다룬 다른 한국 신화</div>
          <h3 style="margin:4px 0 14px; font-family:var(--font-display); font-size:1.12rem; color:var(--navy);">수직적 효와 남성 중심의 권위</h3>
          <div style="display:grid; gap:10px;">
            ${[
              ["바리공주", "자신을 버린 부모를 살리려 저승까지 다녀온 딸", "버림받고도 바치는 효"],
              ["세경본풀이", "분명한 사정에도 부모에게 배척당하고 쫓겨난 자청비", "다뤄지지 않는 처분의 부당함"],
              ["제석본풀이", "벌은 당금애기에게만, 아들들은 스님에게 인정받음", "남성 중심의 권위 체계"]
            ].map(([n, s, r]) => `
              <div style="padding:11px 12px; border-radius:10px; background:#fff; border:1px solid var(--border);">
                <div style="display:flex; justify-content:space-between; gap:8px; margin-bottom:3px;">
                  <strong style="color:var(--navy);">${n}</strong>
                  <span style="font-size:0.76rem; font-weight:700; color:var(--ink-muted);">${r}</span>
                </div>
                <div style="font-size:0.82rem; color:var(--ink-body);">${s}</div>
              </div>
            `).join("")}
          </div>
          <div style="margin-top:12px; font-size:0.86rem; font-weight:700; color:var(--navy);">
            → 디즈니 각색에서는 그대로 옮기기 어려운 리스크
          </div>
        </div>

        <div class="ppt-card tint" style="border-color:var(--navy);">
          <div class="ppt-kicker">차사본풀이 (선정)</div>
          <h3 style="margin:4px 0 14px; font-family:var(--font-display); font-size:1.12rem; color:var(--navy);">떠난 가족을 아끼고 끝까지 배웅하는 마음</h3>
          <div style="display:grid; gap:12px;">
            <div style="padding:12px 14px; border-radius:10px; background:#fff;">
              <strong style="color:var(--navy); display:block; margin-bottom:3px;">가정의 가치를 깨닫는 강림</strong>
              <span style="font-size:0.83rem; color:var(--ink-body);">큰부인의 책망과 가택신의 질책이 강림의 소홀함을 짚음. 큰부인의 도움으로 다녀온 저승길에서 아내와 가정을 다시 봄.</span>
            </div>
            <div style="padding:12px 14px; border-radius:10px; background:#fff;">
              <strong style="color:var(--navy); display:block; margin-bottom:3px;">진상을 밝히는 여정</strong>
              <span style="font-size:0.83rem; color:var(--ink-body);">억울한 죽음의 진상을 밝히라는 명에서 출발한 저승행.</span>
            </div>
            <div style="padding:12px 14px; border-radius:10px; background:#fff;">
              <strong style="color:var(--navy); display:block; margin-bottom:3px;">누구나 이해하는 그리움과 애도</strong>
              <span style="font-size:0.83rem; color:var(--ink-body);">부모를 보러 가던 삼형제, 장례와 제사로 남편을 기억한 큰부인.</span>
            </div>
          </div>
        </div>
      </div>
    `),

    // 06 Disney Precedents 4-Stage Structure
    () => frame(6, "02 · 모두의 그리움 | 보편성과 특수성", "디즈니 선행 사례로 확정한 주제, 가족을 향한 그리움", `
      <div style="display:grid; gap:12px;">
        <div class="ppt-grid-5" style="text-align:center;">
          <div style="font-size:0.8rem; font-weight:700; color:var(--ink-muted); padding:8px;">작품</div>
          <div class="ppt-card tint" style="padding:8px; font-weight:800; font-size:0.82rem; color:var(--navy);">1. 가족과의 이별</div>
          <div class="ppt-card tint" style="padding:8px; font-weight:800; font-size:0.82rem; color:var(--navy);">2. 길을 나서는 주인공</div>
          <div class="ppt-card navy" style="padding:8px; font-weight:800; font-size:0.82rem;">3. 길 위에서 맺는 유대</div>
          <div class="ppt-card navy" style="padding:8px; font-weight:800; font-size:0.82rem;">4. 새로 정립된 가족 관계</div>
        </div>

        ${[
          { name: "니모를 찾아서", img: "assets/v24/image-6-2.webp", steps: ["사라진 하나 남은 아들 니모", "바다를 두려워하던 말린의 출발", "길동무 도리", "아들을 믿고 놓아주는 아버지"], hl: false },
          { name: "겨울왕국", img: "assets/v24/image-6-3.webp", steps: ["닫힌 문 너머, 왕국을 떠난 언니", "그리움과 사랑으로 나선 안나", "올라프 · 크리스토프", "다시 열린 성문, 자매의 사랑"], hl: false },
          { name: "강림: 저승으로 가는 길", img: "assets/v24/image-12-9.webp", steps: ["실종된 세 오빠", "저승행을 자청한 강림", "세 삽살개 · 선배 차사", "저승에서 얻는 새 가족"], hl: true }
        ].map((row) => `
          <div class="ppt-grid-5" style="align-items:center;">
            <div class="ppt-card ${row.hl ? "tint" : "white"}" style="display:flex; align-items:center; gap:10px; padding:10px; ${row.hl ? "border-color:var(--navy);" : ""}">
              <img src="${row.img}" alt="${row.name}" style="width:46px; height:46px; border-radius:8px; object-fit:cover; flex-shrink:0;" />
              <strong style="font-size:0.86rem; color:var(--navy);">${row.name}</strong>
            </div>
            ${row.steps.map((st) => `
              <div class="ppt-card ${row.hl ? "tint" : ""}" style="padding:12px; font-size:0.84rem; font-weight:${row.hl ? "700" : "500"}; text-align:center;">${st}</div>
            `).join("")}
          </div>
        `).join("")}
      </div>
      <div class="ppt-banner-navy">
        <span>주제 · 가족을 향한 그리움</span>
        <span style="font-weight:500; font-size:0.84rem; color:#D9E0F2;">가족과의 이별을 모험의 출발점으로 삼아 온 디즈니의 흐름</span>
      </div>
    `),

    // 07 Opening 5 Minutes Compression
    () => frame(7, "02 · 모두의 그리움 | 보편성과 특수성", "두 이야기를 오프닝 5분으로, 강림의 그리움에 먼저 공감", `
      <div class="ppt-grid-3">
        <div class="ppt-card">
          <div style="display:flex; justify-content:space-between; margin-bottom:4px;">
            <strong style="color:var(--navy);">원전의 앞 두 서사</strong><span class="ppt-num-ghost">01</span>
          </div>
          <div style="font-size:0.78rem; color:var(--ink-muted); margin-bottom:10px;">버무왕 삼형제와 과양생처 이야기</div>
          <ol style="margin:0; padding-left:18px; display:grid; gap:6px; font-size:0.84rem;">
            <li>단명 선고</li>
            <li>절에서 수행</li>
            <li>과양생처에게 살해</li>
            <li>꽃과 구슬로 환생</li>
            <li>과양생처의 세 아들로 출생</li>
            <li>과거 급제한 날 죽음</li>
            <li>과양생처의 탄원</li>
            <li style="color:var(--navy); font-weight:800;">강림의 저승행</li>
          </ol>
        </div>

        <div class="ppt-card tint" style="border-color:var(--navy);">
          <div style="display:flex; justify-content:space-between; margin-bottom:4px;">
            <strong style="color:var(--navy);">오프닝 5분</strong><span class="ppt-num-ghost">02</span>
          </div>
          <div style="font-size:0.82rem; font-weight:700; margin-bottom:12px;">강림과 세 오빠의 생이별로 압축</div>
          <div style="display:grid; gap:8px;">
            ${[
              ["01", "사남매의 성장, 옥 윷 나눔", false],
              ["02", "오빠들의 출발", false],
              ["03", "홀로 남은 강림", false],
              ["04", "세월이 흐른 뒤, I Want Song", true],
              ["05", "저승행 결심", false]
            ].map(([n, t, hl]) => `
              <div style="padding:9px 12px; border-radius:10px; background:#fff; border:1px solid ${hl ? "var(--crimson)" : "var(--border)"}; display:flex; gap:10px; align-items:center;">
                <strong style="color:${hl ? "var(--crimson)" : "#B7BDC8"};">${n}</strong>
                <span style="font-size:0.86rem; font-weight:${hl ? "800" : "600"}; color:${hl ? "var(--navy)" : "var(--ink)"};">${t}</span>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="ppt-card white" style="display:flex; flex-direction:column; justify-content:space-between;">
          <div>
            <div style="display:flex; justify-content:space-between; margin-bottom:4px;">
              <strong style="color:var(--navy);">그 길의 동행</strong><span class="ppt-num-ghost">03</span>
            </div>
            <div style="font-size:0.78rem; color:var(--ink-muted); margin-bottom:12px;">여정의 끝, 저승에서 얻는 새 가족</div>
          </div>
          <div style="display:flex; align-items:flex-end; justify-content:center; gap:6px; min-height:190px; padding:10px 4px; background:var(--surface-soft); border-radius:12px;">
            <img src="assets/v24/image-7-2.webp" alt="설기" style="height:105px; object-fit:contain;" />
            <img src="assets/v24/image-7-4.webp" alt="절미" style="height:92px; object-fit:contain;" />
            <img src="assets/v24/image-7-3.webp" alt="시루" style="height:105px; object-fit:contain;" />
            <img src="assets/v24/image-7-5.webp" alt="선배 차사 나루" style="height:175px; object-fit:contain;" />
          </div>
          <div style="display:flex; justify-content:space-between; margin-top:10px; font-size:0.82rem; font-weight:700; color:var(--navy);">
            <span>설기 · 시루 · 절미</span>
            <span>선배 차사</span>
          </div>
        </div>
      </div>
    `),

    // 08 5-Act Synopsis & Storyboard
    () => {
      const acts = [
        { act: "발단", title: "세 오빠의 실종", img: "assets/v24/image-8-2.webp", pts: ["옥 윷을 나눈 사남매", "가짜 적패지로 오빠들을 대신 바친 가미 부인", "그림 속 오빠의 얼굴, 강림의 저승행 자청"] },
        { act: "전개", title: "갈래길과 저승 본청", img: "assets/v24/image-8-3.webp", pts: ["흰 떡으로 맺은 세 삽살개", "적패지를 노리는 원혼의 초가집", "일손 부족한 저승 본청, 혼자일 때 놓친 것"] },
        { act: "위기", title: "명부의 모순", img: "assets/v24/image-8-4.webp", pts: ["몸째 끌려간 세 사람, 맞지 않는 명부", "저승왕과의 목검 대련, 조사 임무", "까마귀를 쫓아 찾은 이승의 한 여인"] },
        { act: "절정", title: "옥 윷 세 가락", img: "assets/v24/image-8-5.webp", pts: ["쏟아진 오빠들의 옥 윷, 무너진 강림", "어머니의 회유를 뿌리친 삽살개들", "되살려 주겠다는 유혹의 거절"] },
        { act: "결말", title: "저승의 새 식구", img: "assets/v24/image-8-6.webp", pts: ["깨어난 고을 사람들", "같은 비극을 막으려 스스로 청한 차사의 길", "저승의 공주, 가택신 · 세 오빠와 한 식구"] }
      ];
      return frame(8, "03 · 강림의 세계 | 서사 · 인물 · 세계관", "세 오빠를 찾아 저승으로 떠난 강림", `
        <div class="ppt-grid-5">
          ${acts.map((a, idx) => `
            <div class="ppt-card white" style="display:flex; flex-direction:column; justify-content:space-between; padding:13px;">
              <div>
                <div class="ppt-kicker">${a.act}</div>
                <strong style="display:block; font-family:var(--font-display); font-size:0.96rem; color:var(--navy); margin-bottom:10px;">${a.title}</strong>
                <ul style="margin:0 0 12px; padding-left:15px; font-size:0.79rem; color:var(--ink-body); display:grid; gap:6px;">
                  ${a.pts.map((p) => `<li>${p}</li>`).join("")}
                </ul>
              </div>
              <img class="ppt-zoomable" src="${a.img}" alt="${a.act} 스토리보드" data-zoom-src="${a.img}" data-zoom-caption="[0${idx+1} ${a.act}] ${a.title}" style="width:100%; aspect-ratio:16/9; object-fit:cover; border-radius:8px; border:1px solid var(--border);" />
            </div>
          `).join("")}
        </div>
      `);
    },

    // 09 Music & Two Melodies
    () => frame(9, "03 · 강림의 세계 | 서사 · 인물 · 세계관", "강림의 두 선율과 인물의 노래", `
      <div class="ppt-grid-2">
        <div style="display:grid; gap:12px;">
          <div style="font-family:var(--font-display); font-weight:800; color:var(--navy);">강림의 노래</div>
          <div class="ppt-card">
            <div style="display:flex; justify-content:space-between;"><span class="ppt-kicker">I Want Song</span><span style="font-size:0.8rem; color:var(--ink-muted);">저 너머 어딘가에</span></div>
            <div style="font-family:var(--font-latin); font-size:1.15rem; font-weight:700; color:var(--navy);">Somewhere Beyond</div>
            <div style="font-size:0.84rem; color:var(--ink-body); margin-top:4px;">오빠들이 있는 곳으로 가고 싶은 마음</div>
          </div>
          <div class="ppt-card">
            <div style="display:flex; justify-content:space-between;"><span class="ppt-kicker">Main Theme</span><span style="font-size:0.8rem; color:var(--ink-muted);">다시 만날 거야</span></div>
            <div style="font-family:var(--font-latin); font-size:1.15rem; font-weight:700; color:var(--navy);">We Will Meet Again</div>
            <div style="font-size:0.84rem; color:var(--ink-body); margin-top:4px;">여정을 끝까지 해내려는 의지, 작품의 주선율</div>
          </div>
          <div class="ppt-card tint">
            <strong style="display:block; font-size:0.86rem; color:var(--navy); margin-bottom:8px;">두 선율이 놓이는 자리</strong>
            <div class="melody-arc-row" style="color:var(--ink);">
              <div></div><div style="text-align:center;">발단</div><div style="text-align:center;">갈래길</div><div style="text-align:center;">저승 도착</div><div style="text-align:center;">위기 끝</div><div style="text-align:center;">결말</div>
            </div>
            <div class="melody-arc-row" style="color:var(--navy);">
              <div style="font-weight:700;">I Want</div>
              <div class="melody-cell hit-iwant">노래</div><div class="melody-cell hit-iwant">흥얼거림</div><div class="melody-cell">·</div><div class="melody-cell">·</div><div class="melody-cell">·</div>
            </div>
            <div class="melody-arc-row" style="color:var(--navy);">
              <div style="font-weight:700;">Main</div>
              <div class="melody-cell">·</div><div class="melody-cell">·</div><div class="melody-cell hit-main">연주</div><div class="melody-cell hit-main">노래</div><div class="melody-cell hit-main">다시</div>
            </div>
          </div>
        </div>

        <div>
          <div style="font-family:var(--font-display); font-weight:800; color:var(--navy); margin-bottom:12px;">인물의 노래</div>
          <div class="ppt-grid-2">
            ${[
              ["Villain Song", "Anything for You", "너흴 위해서라면 무엇이든 할 수 있어", "가미 부인 · 앓는 세 아들 곁에서 가짜 적패지를 꿰매는 어머니", "assets/v24/image-9-2.webp"],
              ["Character Song", "The Work Never Ends", "일이 끝나질 않아", "선배 차사 · 지게를 멘 채 한숨으로 읊는 끝없는 일감", "assets/v24/image-9-3.webp"],
              ["Comic Song", "Safe and Sound Today", "오늘도 무사히", "강림과 세 삽살개 · 가사는 강림만, 후렴은 짖음과 재채기", "assets/v24/image-9-4.webp"],
              ["Entrance Song", "Make Way for Raon", "라온 납시오", "저승왕 · 궁궐에 모습을 드러내는 저승의 권위", "assets/v24/image-9-5.webp"]
            ].map(([t, en, ko, desc, av]) => `
              <div class="ppt-card white">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:6px;">
                  <span class="ppt-kicker" style="margin:0;">${t}</span>
                  <img src="${av}" alt="${en}" style="width:40px; height:40px; border-radius:50%; object-fit:cover; background:var(--surface-tint);" />
                </div>
                <strong style="display:block; font-family:var(--font-latin); color:var(--navy); font-size:0.95rem;">${en}</strong>
                <div style="font-size:0.78rem; color:var(--ink-muted); margin-bottom:6px;">${ko}</div>
                <div style="font-size:0.8rem; color:var(--ink-body);">${desc}</div>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    `),

    // 10 Protagonist Gangrim 3 Stages
    () => frame(10, "03 · 강림의 세계 | 서사 · 인물 · 세계관", "세 오빠를 잃은 결핍에서 함께 자란 유능함과 고압성, 강림", `
      <div class="ppt-grid-2" style="grid-template-columns:minmax(0,0.85fr) minmax(0,1.15fr); align-items:stretch;">
        <div class="ppt-card">
          <div style="display:flex; align-items:baseline; gap:10px; margin-bottom:4px;">
            <strong style="font-family:var(--font-display); font-size:1.7rem; color:var(--navy);">강림</strong>
            <span style="font-size:0.86rem; font-weight:700;">19세 · 고을의 포교 장교</span>
          </div>
          <div style="font-size:0.78rem; color:var(--ink-muted); margin-bottom:14px;">모티프 · 원전의 강림 · 큰부인</div>
          <div style="display:grid; gap:9px; font-size:0.84rem;">
            <div><strong style="color:var(--crimson); display:inline-block; width:44px;">결핍</strong> 어린 시절 실종된 세 오빠</div>
            <div><strong style="color:var(--navy); display:inline-block; width:44px;">욕구</strong> 세 오빠를 찾아 다시 함께 사는 삶 · 자신의 가치를 증명하고 싶은 마음</div>
            <div><strong style="color:var(--navy); display:inline-block; width:44px;">능력</strong> 오빠를 찾으려 단련한 검술 · 관찰력 · 실무 능력</div>
            <div><strong style="color:var(--navy); display:inline-block; width:44px;">고집</strong> 홀로 일을 처리하는 독선, 곁의 가택신에게 소홀한 태도</div>
            <div><strong style="color:var(--navy); display:inline-block; width:44px;">타협</strong> 가족을 잃고 헤매는 이에게 누그러지는 마음</div>
          </div>
          <a href="character.html?id=gangrim" class="btn btn-navy" style="margin-top:16px; width:100%; font-size:0.84rem; padding:10px 14px;">
            강림 3단계 2D↔3D 비교 스튜디오 열기 →
          </a>
        </div>

        <div class="ppt-grid-3">
          ${[
            ["01", "포교 장교", "assets/v24/image-10-2.webp", "assets/v24/image-10-3.webp", "묶어 올린 머리 · 전립 · 날카로운 눈매", "질서와 규칙, 곤두선 신경"],
            ["02", "저승 여행", "assets/v24/image-10-4.webp", "assets/v24/image-10-5.webp", "풀린 머리 · 다양한 표정", "삽살개에게 기대며 털어놓는 그리움"],
            ["03", "차사 좌정", "assets/v24/image-10-6.webp", "assets/v24/image-10-7.webp", "검은 갓 · 붉은 실로 땋은 머리", "자신에 찬 표정, 남의 가족까지 지킴"]
          ].map(([n, title, img, icon, look, inner]) => `
            <div class="ppt-card white" style="text-align:center; display:flex; flex-direction:column; justify-content:space-between;">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <span class="ppt-num-ghost">${n}</span>
                <img src="${icon}" alt="" class="ppt-icon" />
              </div>
              <img class="ppt-zoomable" src="${img}" alt="${title}" data-zoom-src="${img}" data-zoom-caption="강림 ${n}단계: ${title}" style="height:210px; width:auto; margin:8px auto; object-fit:contain;" />
              <div>
                <strong style="display:block; font-family:var(--font-display); font-size:1rem; color:var(--ink);">${title}</strong>
                <div style="font-size:0.76rem; color:var(--ink-muted); margin:4px 0;">${look}</div>
                <div style="font-size:0.78rem; font-weight:700; color:var(--navy);">${inner}</div>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    `),

    // 11 Supporting Cast
    () => frame(11, "03 · 강림의 세계 | 서사 · 인물 · 세계관", "원전과 민속에서 태어난 조연", `
      <div class="ppt-grid-6">
        ${[
          { id: "gangsuk", motif: "조왕신 + 큰부인", name: "부엌 할멈 강숙", imgs: ["assets/v24/image-11-2.webp"], desc: "흰 떡 · 가위를 챙겨 저승길을 채비" },
          { id: "gangsik", motif: "문전신 + 큰부인", name: "문짝 할아범 강식", imgs: ["assets/v24/image-11-3.webp"], desc: "적패지와 시간의 규칙을 일러 줌" },
          { id: "seolgi", motif: "흰 강아지 + 과양생처 세 아들", name: "설기 · 시루 · 절미", imgs: ["assets/v24/image-11-4.webp", "assets/v24/image-11-5.webp", "assets/v24/image-11-6.webp"], desc: "코믹 사이드킥이자 길동무" },
          { id: "naru", motif: "이원사자 · 질토래비", name: "선배 차사 나루", imgs: ["assets/v24/image-11-7.webp"], desc: "주민들의 삶을 돌보는 저승 관리이자 동료" },
          { id: "raon", motif: "염라대왕", name: "저승왕 라온", imgs: ["assets/v24/image-11-8.webp"], desc: "조사를 맡기고 강림을 후계자로 맞는 왕" },
          { id: "gami", motif: "과양생처 + 동방삭", name: "가미 부인", imgs: ["assets/v24/image-11-9.webp"], desc: "강림의 거울상, 메인 빌런" }
        ].map((c) => `
          <a href="character.html?id=${c.id}" class="ppt-card white" style="text-align:center; display:flex; flex-direction:column; justify-content:space-between; padding:12px 10px;">
            <div>
              <div style="font-size:0.7rem; color:var(--ink-muted); min-height:28px;">${c.motif}</div>
              <strong style="display:block; font-family:var(--font-display); font-size:0.9rem; color:var(--navy); margin:4px 0 8px;">${c.name}</strong>
            </div>
            <div style="display:flex; justify-content:center; align-items:flex-end; gap:2px; height:155px; margin:6px 0;">
              ${c.imgs.map((src) => `<img src="${src}" alt="${c.name}" style="max-height:${c.imgs.length > 1 ? "100px" : "150px"}; max-width:${c.imgs.length > 1 ? "33%" : "100%"}; object-fit:contain;" />`).join("")}
            </div>
            <div style="font-size:0.76rem; color:var(--ink-body);">${c.desc}</div>
          </a>
        `).join("")}
      </div>
      <div style="margin-top:10px; text-align:right; font-size:0.78rem; color:var(--ink-muted);">※ 각 인물을 누르면 2D↔3D 비교 캐릭터 바이블로 이동합니다.</div>
    `),

    // 12 Relationship Diagram
    () => frame(12, "03 · 강림의 세계 | 서사 · 인물 · 세계관", "강림을 둘러싼 관계, 이승에서 잃은 것과 여정에서 얻는 것", `
      <div class="ppt-grid-3" style="grid-template-columns:minmax(0,1fr) minmax(0,0.65fr) minmax(0,1fr); align-items:center;">
        <div style="display:grid; gap:10px;">
          <div style="font-size:0.8rem; font-weight:800; color:var(--navy);">잃어버린 가치 · 이승에서 곁에 있던 이들</div>
          <div class="ppt-card white" style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
            <div><strong style="color:var(--navy);">치원 원님</strong><div style="font-size:0.78rem; color:var(--ink-body);">능력은 인정하나 마음은 모르는 상사</div></div>
            <span style="padding:3px 9px; border-radius:999px; background:var(--surface-tint); font-size:0.74rem; font-weight:700; color:var(--ink-muted);">이해</span>
          </div>
          <div class="ppt-card white" style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
            <div style="display:flex; align-items:center; gap:8px;">
              <img src="assets/v24/image-12-2.webp" alt="강숙" style="width:36px; height:36px; border-radius:50%;" />
              <img src="assets/v24/image-12-3.webp" alt="강식" style="width:36px; height:36px; border-radius:50%; margin-left:-14px;" />
              <div><strong style="color:var(--navy);">가택신 강숙 · 강식</strong><div style="font-size:0.78rem; color:var(--ink-body);">당연하게 여기던 집의 돌봄</div></div>
            </div>
            <span style="padding:3px 9px; border-radius:999px; background:var(--surface-tint); font-size:0.74rem; font-weight:700; color:var(--ink-muted);">돌봄</span>
          </div>
          <div class="ppt-card white" style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
            <div><strong style="color:var(--navy);">세 오빠</strong><div style="font-size:0.78rem; color:var(--ink-body);">되찾고 싶은 잃어버린 가족</div></div>
            <span style="padding:3px 9px; border-radius:999px; background:var(--surface-tint); font-size:0.74rem; font-weight:700; color:var(--ink-muted);">가족</span>
          </div>
        </div>

        <div style="text-align:center; padding:10px;">
          <img src="assets/v24/image-12-9.webp" alt="강림" style="width:116px; height:116px; border-radius:50%; margin:0 auto 8px; border:3px solid var(--navy);" />
          <strong style="display:block; font-family:var(--font-display); font-size:1.15rem; color:var(--navy);">강림</strong>
        </div>

        <div style="display:grid; gap:10px;">
          <div style="font-size:0.8rem; font-weight:800; color:var(--crimson);">여정에서 만난 이들 · 되찾은 가치</div>
          <div class="ppt-card tint" style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
            <span style="padding:3px 9px; border-radius:999px; background:var(--navy); font-size:0.74rem; font-weight:700; color:#fff;">이해</span>
            <div style="flex:1;"><strong style="color:var(--navy);">저승왕 라온 (염라대왕)</strong><div style="font-size:0.78rem; color:var(--ink-body);">결핍을 알아보고 길을 맡기는 어른</div></div>
            <img src="assets/v24/image-12-4.webp" alt="라온" style="width:42px; height:42px; border-radius:50%;" />
          </div>
          <div class="ppt-card tint" style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
            <span style="padding:3px 9px; border-radius:999px; background:var(--navy); font-size:0.74rem; font-weight:700; color:#fff;">돌봄</span>
            <div style="flex:1;"><strong style="color:var(--navy);">선배 차사 나루</strong><div style="font-size:0.78rem; color:var(--ink-body);">혼자 일하던 강림에게 보여 준 동료의 일</div></div>
            <img src="assets/v24/image-12-5.webp" alt="나루" style="width:42px; height:42px; border-radius:50%;" />
          </div>
          <div class="ppt-card tint" style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
            <span style="padding:3px 9px; border-radius:999px; background:var(--navy); font-size:0.74rem; font-weight:700; color:#fff;">가족</span>
            <div style="flex:1;"><strong style="color:var(--navy);">세 삽살개</strong><div style="font-size:0.78rem; color:var(--ink-body);">세 오빠의 삶을 대신 산 새 길동무</div></div>
            <div style="display:flex;">
              <img src="assets/v24/image-12-6.webp" alt="설기" style="width:30px; height:30px; border-radius:50%;" />
              <img src="assets/v24/image-12-7.webp" alt="시루" style="width:30px; height:30px; border-radius:50%; margin-left:-8px;" />
              <img src="assets/v24/image-12-8.webp" alt="절미" style="width:30px; height:30px; border-radius:50%; margin-left:-8px;" />
            </div>
          </div>
        </div>
      </div>

      <div class="ppt-card" style="margin-top:14px; border-color:var(--crimson); background:var(--crimson-soft); display:flex; align-items:center; gap:14px; flex-wrap:wrap;">
        <img src="assets/v24/image-12-10.webp" alt="가미 부인" style="width:52px; height:52px; border-radius:50%;" />
        <div>
          <strong style="color:var(--navy);">가미 부인</strong> <span style="font-size:0.8rem; color:var(--crimson); font-weight:700;">· 세 삽살개의 어머니</span>
          <div style="font-size:0.84rem; color:var(--ink-body);">같은 그리움, 남을 희생시키는 거울상 · 세 오빠를 대신 바친 이</div>
        </div>
      </div>
    `),

    // 13 Three-Tier World & Rules
    () => frame(13, "03 · 강림의 세계 | 서사 · 인물 · 세계관", "명부와 적패지로 이어진 세 층의 세계", `
      <div class="ppt-grid-2">
        <div style="display:grid; gap:10px;">
          <div class="ppt-card white" style="display:grid; grid-template-columns:110px 1fr 1fr; gap:8px; align-items:center;">
            <div><strong style="color:var(--navy); font-size:1rem;">이승</strong><div style="font-size:0.74rem; color:var(--ink-muted);">황토빛 길, 맑은 하늘 · 닫힌 가미 부인의 집</div></div>
            <img class="ppt-zoomable" src="assets/v24/image-13-2.webp" alt="강림의 집" data-zoom-src="assets/v24/image-13-2.webp" data-zoom-caption="이승 · 강림의 집" style="border-radius:8px; aspect-ratio:3/2; object-fit:cover;" />
            <img class="ppt-zoomable" src="assets/v24/image-13-3.webp" alt="가미 부인의 집" data-zoom-src="assets/v24/image-13-3.webp" data-zoom-caption="이승 · 가미 부인의 집" style="border-radius:8px; aspect-ratio:3/2; object-fit:cover;" />
          </div>
          <div class="ppt-card white" style="display:grid; grid-template-columns:110px 1fr; gap:8px; align-items:center;">
            <div><strong style="color:var(--navy); font-size:1rem;">갈래길</strong><div style="font-size:0.74rem; color:var(--ink-muted);">빛바랜 안개, 원혼과 괴물</div></div>
            <img class="ppt-zoomable" src="assets/v24/image-13-4.webp" alt="갈래길과 헹기못" data-zoom-src="assets/v24/image-13-4.webp" data-zoom-caption="경계 · 갈래길과 헹기못" style="border-radius:8px; aspect-ratio:16/7; object-fit:cover; width:100%;" />
          </div>
          <div class="ppt-card white" style="display:grid; grid-template-columns:110px 1fr 1fr; gap:8px; align-items:center;">
            <div><strong style="color:var(--navy); font-size:1rem;">저승</strong><div style="font-size:0.74rem; color:var(--ink-muted);">남청·먹색 하늘, 선명한 원색 건물</div></div>
            <img class="ppt-zoomable" src="assets/v24/image-13-5.webp" alt="저승 고을" data-zoom-src="assets/v24/image-13-5.webp" data-zoom-caption="저승 · 저승 고을" style="border-radius:8px; aspect-ratio:3/2; object-fit:cover;" />
            <img class="ppt-zoomable" src="assets/v24/image-13-6.webp" alt="저승왕의 궁궐" data-zoom-src="assets/v24/image-13-6.webp" data-zoom-caption="저승 · 저승왕의 궁궐" style="border-radius:8px; aspect-ratio:3/2; object-fit:cover;" />
          </div>
        </div>

        <div style="display:grid; gap:10px;">
          ${[
            ["assets/v24/image-13-7.webp", "적패지", "장례 때 발행하는 저승문 통행증", ["적패지를 받은 혼은 저승문을 통과", "예외: 고을 수령의 저승 파견 공무", "가짜 적패지: 산 사람의 혼까지 저승으로"]],
            ["assets/v24/image-13-8.webp", "원혼", "장례를 치르지 못해 적패지 없이 갈래길에 갇힌 혼", ["적패지를 노려 길손을 홀리는 원혼", "이승의 제사 · 새 적패지 · 노잣돈으로 다시 여는 저승문"]],
            ["assets/v24/image-13-9.webp", "명부", "저승이 관리하는 사람의 수명 기록", ["수명이 다하면 차사가 혼을 거둠", "산 사람은 명부에 이름이 없음", "명부 밖의 혼은 오래 머물면 저승에 묶임"]]
          ].map(([ic, t, sub, pts]) => `
            <div class="ppt-card tint">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:4px;">
                <img src="${ic}" alt="" class="ppt-icon" />
                <strong style="font-family:var(--font-display); font-size:1.05rem; color:var(--navy);">${t}</strong>
                <span style="font-size:0.78rem; color:var(--ink-body);">— ${sub}</span>
              </div>
              <ul style="margin:6px 0 0; padding-left:18px; font-size:0.82rem; color:var(--ink);">
                ${pts.map((p) => `<li>${p}</li>`).join("")}
              </ul>
            </div>
          `).join("")}
        </div>
      </div>
    `),

    // 14 Authenticity Strategy 1: Original Motifs
    () => frame(14, "04 · 한국의 결 | 진정성 확보", "전략 1, 원전의 소재", `
      <div class="ppt-grid-3">
        ${[
          ["01", "서사 단락 3~4 · 후일담", "과양생처 + 동방삭", "가미 부인", "남의 수명으로 세 아들을 살린 대신살이 · 붉은 실로 꿰매는 가짜 적패지"],
          ["02", "서사 단락 6 · 저승행 채비", "큰부인이 건넨 저승 본메", "가위 · 옥 윷", "갈래길의 막힌 곳을 자르는 가위 · 오빠들의 죽음을 알리는 옥 윷 세 가락"],
          ["03", "서사 단락 7 · 저승 가는 길", "78갈래길 · 헹기못", "안개 미로 갈래길", "빛바랜 안개, 절벽 아래 안개 바다 · 적패지를 노리는 원혼의 초가집"],
          ["04", "서사 단락 8 · 이승으로 돌아오는 길", "귀환길을 이끄는 흰 강아지", "세 삽살개", "저승 표지의 냄새로 길을 찾는 길동무 · 흰 떡으로 맺은 인연"],
          ["05", "서사 단락 10 · 강림을 보낸 큰부인", "상례의 유래가 된 장례", "원혼을 보내는 제사", "갈래길 원혼을 위해 이승에서 치르는 제사 · 새 적패지와 노잣돈으로 여는 저승문"],
          ["06", "후일담 · 까마귀", "까마귀의 적패지 배달 실수", "가미 부인의 까마귀", "산 사람 문간에 떨어뜨린 가짜 적패지 · 노잣돈 엽전을 물고 달아나는 무리"]
        ].map(([n, ref, src, title, desc]) => `
          <div class="ppt-card white">
            <div style="display:flex; justify-content:space-between; font-size:0.74rem; color:var(--ink-muted);">
              <span>${ref}</span><span class="ppt-num-ghost">${n}</span>
            </div>
            <div style="font-size:0.84rem; font-weight:700; color:var(--ink); margin:3px 0 8px;">${src}</div>
            <div style="font-family:var(--font-display); font-size:1.1rem; font-weight:800; color:var(--navy); margin-bottom:6px;">${title}</div>
            <div style="font-size:0.81rem; color:var(--ink-body);">${desc}</div>
          </div>
        `).join("")}
      </div>
      <div style="margin-top:12px; font-size:0.74rem; color:var(--ink-muted);">
        서사 단락 번호: 김형근 · 김헌선, 「제주도 무속신화 차사본풀이 연구」, 『정신문화연구』 31권 3호, 한국학중앙연구원, 2008의 단락 구분 기준
      </div>
    `),

    // 15 Authenticity Strategy 2: Korean Customs & Folklore Imagination
    () => frame(15, "04 · 한국의 결 | 진정성 확보", "전략 2, 한국의 풍속과 민속적 상상력", `
      <div class="ppt-grid-2" style="grid-template-columns:minmax(0,1.35fr) minmax(0,0.65fr); align-items:stretch;">
        <div style="display:grid; gap:12px;">
          <div class="ppt-grid-2">
            <div class="ppt-card white">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <img src="assets/v24/image-15-2.webp" alt="" class="ppt-icon" />
                <strong style="font-family:var(--font-display); font-size:1.15rem; color:var(--navy);">노잣돈</strong>
              </div>
              <div style="font-size:0.76rem; color:var(--ink-muted);">풍속 · 망자의 먼 길에 챙겨 보내는 돈</div>
              <div style="font-weight:800; color:var(--crimson); margin:8px 0 4px;">저승의 살림 밑천</div>
              <div style="font-size:0.82rem; color:var(--ink-body);">차사가 호위해 배달, 엽전을 노리는 까마귀 · 강물에 빠진 노잣돈 주머니</div>
            </div>
            <div class="ppt-card white">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <img src="assets/v24/image-15-3.webp" alt="" class="ppt-icon" />
                <strong style="font-family:var(--font-display); font-size:1.15rem; color:var(--navy);">현몽</strong>
              </div>
              <div style="font-size:0.76rem; color:var(--ink-muted);">풍속 · 꿈에 찾아와 안부를 전하는 망자</div>
              <div style="font-weight:800; color:var(--crimson); margin:8px 0 4px;">저승 본청의 꿈 배달</div>
              <div style="font-size:0.82rem; color:var(--ink-body);">심사를 거쳐 가족에게 전하는 꿈 · 다시 못 만나는 가족에게 보내는 소식</div>
            </div>
          </div>

          <div class="ppt-card tint">
            <strong style="display:block; color:var(--navy); margin-bottom:8px;">저승의 일상과 규칙</strong>
            <div style="display:grid; gap:7px; font-size:0.84rem;">
              ${[
                ["assets/v24/image-15-4.webp", "저승문의 명부 확인", "명부에 없는 산 사람은 기약 없는 대기"],
                ["assets/v24/image-15-5.webp", "차사 본청의 행정", "늘어난 망자, 일손이 모자란 차사들"],
                ["assets/v24/image-15-6.webp", "다르게 흐르는 시간", "이승의 시간이 저승보다 빠름"],
                ["assets/v24/image-15-7.webp", "저승에 묶이는 혼", "오래 머문 혼은 다시 돌아가지 못함"]
              ].map(([ic, k, v]) => `
                <div style="display:flex; align-items:center; gap:8px;">
                  <img src="${ic}" alt="" style="width:18px; height:18px;" />
                  <strong style="color:var(--navy); min-width:130px;">${k}</strong>
                  <span style="color:var(--ink-body);">${v}</span>
                </div>
              `).join("")}
            </div>
          </div>
        </div>

        <div class="ppt-card white" style="display:flex; flex-direction:column; justify-content:center; align-items:center; gap:10px; text-align:center;">
          <strong style="color:var(--navy); margin-bottom:6px;">인연을 잇는 차사</strong>
          <div style="width:100%; padding:12px; border-radius:12px; background:var(--surface-tint); font-weight:800; color:var(--navy);">망자</div>
          <div style="display:flex; justify-content:space-around; width:100%; font-size:0.78rem; color:var(--ink-body);">
            <span>↓ 현몽</span><span>↑ 노잣돈 호위</span>
          </div>
          <div style="width:100%; padding:14px; border-radius:12px; background:var(--navy); color:#fff; font-weight:800;">차사</div>
          <div style="display:flex; justify-content:space-around; width:100%; font-size:0.78rem; color:var(--ink-body);">
            <span>↓ 꿈 배달</span><span>↑ 노잣돈 · 장례</span>
          </div>
          <div style="width:100%; padding:12px; border-radius:12px; background:var(--surface-tint); font-weight:800; color:var(--navy);">이승의 가족</div>
        </div>
      </div>
    `),

    // 16 Authenticity Strategy 3: Joseon Historical Records
    () => frame(16, "04 · 한국의 결 | 진정성 확보", "전략 3, 조선의 기록", `
      <div class="ppt-grid-2">
        ${[
          ["01", "assets/v24/image-16-2.webp", "이승의 관아 · 민가 · 복식", "한복의 구성, 실용적인 개량", "한복의 구성을 가져와 움직이기 편하게 개량한 강림의 옷"],
          ["02", "assets/v24/image-16-3.webp", "저승 고을", "이승과 같은 양식", "같은 양식의 건축으로 이승과 저승을 한 세계로 잇기"],
          ["03", "assets/v24/image-16-4.webp", "저승왕의 궁궐", "궁중 의례와 연회 기록", "저승 궁궐의 승좌 의식과 잔치, 궁궐 연무장의 목검 대련"],
          ["04", "assets/v24/image-16-5.webp", "강림의 액션", "고유 검법 본국검", "기록된 보법 · 자세 · 검의 궤적을 강림의 검술 안무 기준으로"]
        ].map(([n, img, t, sub, desc]) => `
          <div class="ppt-card white" style="display:grid; grid-template-columns:140px 1fr; gap:14px; align-items:center;">
            <img class="ppt-zoomable" src="${img}" alt="${t}" data-zoom-src="${img}" data-zoom-caption="[${n}] ${t} — ${sub}" style="width:100%; aspect-ratio:4/3; object-fit:cover; border-radius:10px; border:1px solid var(--border);" />
            <div>
              <div style="display:flex; justify-content:space-between;"><strong style="color:var(--navy); font-size:0.96rem;">${t}</strong><span class="ppt-num-ghost">${n}</span></div>
              <div style="font-size:0.82rem; font-weight:700; color:var(--crimson); margin:3px 0 6px;">${sub}</div>
              <div style="font-size:0.82rem; color:var(--ink-body);">${desc}</div>
            </div>
          </div>
        `).join("")}
      </div>
      <div style="margin-top:12px; font-size:0.74rem; color:var(--ink-muted);">
        그림 출처: 01 김홍도, 『단원풍속도첩』 「빨래터」 · 02 전 김홍도, 「평양감사향연도」 부분 · 03 「임인진연도병」 · 04 『무예도보통지』 권3 본국검총도
      </div>
    `),

    // 17 IP Protection 3 Areas
    () => frame(17, "05 · 극장 밖으로 | IP 확보와 확장", "원전 위의 새 표현, 세 영역의 권리", `
      <div class="ppt-grid-3">
        ${[
          ["01", "저작권", "가짜 적패지 중심의 플롯", "시나리오와 스토리보드로 장면 전개를 고정", "assets/v24/image-8-5.webp", "플롯 · 스토리보드 (4막 절정)"],
          ["02", "미술저작물", "강림의 3단계 성장 디자인", "주요 캐릭터 원화와 다각도 설정화", "assets/v24/image-17-2.webp", "강림 차사 좌정 다각도 설정화"],
          ["03", "상표권 · 디자인권", "영문 로고 · 옥 윷 · 삽살개 심볼", "주요국 출원으로 라이선싱 기반 마련", "assets/v24/image-17-3.webp", "영문 로고 & 삽살개 원형 심볼"]
        ].map(([n, type, sub, desc, img, cap]) => `
          <div class="ppt-card white" style="display:flex; flex-direction:column; gap:10px;">
            <img class="ppt-zoomable" src="${img}" alt="${type}" data-zoom-src="${img}" data-zoom-caption="${type} — ${cap}" style="width:100%; aspect-ratio:16/11; object-fit:cover; border-radius:10px; border:1px solid var(--border);" />
            <div>
              <div style="display:flex; justify-content:space-between;"><strong style="font-family:var(--font-display); font-size:1.05rem; color:var(--navy);">${type}</strong><span class="ppt-num-ghost">${n}</span></div>
              <div style="font-size:0.84rem; font-weight:700; color:var(--crimson); margin:3px 0 4px;">${sub}</div>
              <div style="font-size:0.81rem; color:var(--ink-body);">${desc}</div>
            </div>
          </div>
        `).join("")}
      </div>
      <div class="ppt-banner-navy">
        <span>원전에서 물려받은 공유 소재와 나눈 강림만의 표현</span>
        <span style="color:#D9E0F2; font-weight:500;">개봉 전 기록과 등록으로 고정</span>
      </div>
    `),

    // 18 Local Launch & Mascot Merchandising
    () => frame(18, "05 · 극장 밖으로 | IP 확보와 확장", "한국에서 먼저, 로컬 런칭과 마스코트 상품화", `
      <div class="ppt-grid-2">
        <div class="ppt-card white">
          <div style="display:flex; align-items:baseline; gap:8px; margin-bottom:10px;">
            <strong style="color:var(--navy);">선행 사례</strong>
            <span style="font-size:1rem; font-weight:700;">모아나 · 코코</span>
          </div>
          <div class="ppt-grid-2" style="gap:10px; margin-bottom:12px;">
            <div>
              <img class="ppt-zoomable" src="assets/v24/image-18-2.webp" alt="모아나 뉴질랜드 프리미어" data-zoom-src="assets/v24/image-18-2.webp" data-zoom-caption="모아나 뉴질랜드 프리미어" style="width:100%; aspect-ratio:4/3; object-fit:cover; border-radius:10px;" />
              <div style="font-size:0.75rem; color:var(--ink-muted); margin-top:4px;">모아나 뉴질랜드 프리미어</div>
            </div>
            <div>
              <img class="ppt-zoomable" src="assets/v24/image-18-3.webp" alt="코코 멕시코시티 프리미어" data-zoom-src="assets/v24/image-18-3.webp" data-zoom-caption="코코 멕시코시티 프리미어" style="width:100%; aspect-ratio:4/3; object-fit:cover; border-radius:10px;" />
              <div style="font-size:0.75rem; color:var(--ink-muted); margin-top:4px;">코코 멕시코시티 프리미어</div>
            </div>
          </div>
          <div style="display:grid; gap:5px; font-size:0.84rem; margin-bottom:10px;">
            <div>· 현지 브랜드 협업</div>
            <div>· 현지 선행 개봉 · 프리미어</div>
            <div>· 도심 조형물 설치</div>
          </div>
          <div style="font-family:var(--font-display); font-weight:800; color:var(--navy);">→ 초기 화제성과 문화적 신뢰</div>
        </div>

        <div style="display:grid; gap:12px;">
          <div class="ppt-card tint">
            <div class="ppt-kicker">한국 로컬 런칭</div>
            <div style="display:grid; gap:9px; margin-top:6px;">
              ${[
                ["assets/v24/image-18-4.webp", "생활한복 · 아동 코스튬", "강림의 불꽃무늬 무복 재해석, 캐릭터 의류와 한복 체험 수요"],
                ["assets/v24/image-18-5.webp", "개봉 시즌 한정 다과 세트", "흰 떡으로 맺은 삽살개와의 인연을 일상의 미식 경험으로"],
                ["assets/v24/image-18-6.webp", "국립중앙박물관 특별 시사회", "실제 유물을 보존하는 기관에서 선보이는 고증, 옥 윷 놀이 세트"]
              ].map(([ic, t, d]) => `
                <div style="display:flex; gap:10px; align-items:flex-start;">
                  <img src="${ic}" alt="" class="ppt-icon" />
                  <div><strong style="color:var(--navy); font-size:0.9rem;">${t}</strong><div style="font-size:0.8rem; color:var(--ink-body);">${d}</div></div>
                </div>
              `).join("")}
            </div>
          </div>

          <div class="ppt-card white">
            <div class="ppt-kicker">마스코트 상품화</div>
            <div style="display:grid; gap:9px; margin-top:6px;">
              ${[
                ["assets/v24/image-18-7.webp", "세 삽살개 대형 조형물 · 포토존", "개봉 전 도심과 극장가에서 쌓는 친근감"],
                ["assets/v24/image-18-8.webp", "반려견 용품", "토종견 정체성으로 이어 가는 지속적 소비 접점"]
              ].map(([ic, t, d]) => `
                <div style="display:flex; gap:10px; align-items:flex-start;">
                  <img src="${ic}" alt="" class="ppt-icon" />
                  <div><strong style="color:var(--navy); font-size:0.9rem;">${t}</strong><div style="font-size:0.8rem; color:var(--ink-body);">${d}</div></div>
                </div>
              `).join("")}
            </div>
          </div>
        </div>
      </div>
    `),

    // 19 Post-Release Expansion
    () => frame(19, "05 · 극장 밖으로 | IP 확보와 확장", "개봉 이후, 이야기에서 체험으로", `
      <div class="ppt-grid-3">
        <div class="ppt-card white">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
            <div style="display:flex; align-items:center; gap:8px;">
              <img src="assets/v24/image-19-2.webp" alt="" class="ppt-icon" />
              <strong style="color:var(--navy);">에피소드 시리즈</strong>
            </div>
            <span class="ppt-num-ghost">01</span>
          </div>
          <div style="font-size:0.88rem; font-weight:700; margin-bottom:10px;">현몽 배달 · 노잣돈 호위<br/>망자와 가족의 사연을 푸는 강림 일행</div>
          <div class="ppt-kicker">기획 의도</div>
          <div style="font-size:0.82rem; color:var(--ink-body);">본편에서 강림이 맺은 관계망을 후속 서사의 동력으로</div>
        </div>

        <div class="ppt-card white">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
            <div style="display:flex; align-items:center; gap:8px;">
              <img src="assets/v24/image-19-3.webp" alt="" class="ppt-icon" />
              <strong style="color:var(--navy);">키즈 숏폼</strong>
            </div>
            <span class="ppt-num-ghost">02</span>
          </div>
          <div style="font-size:0.88rem; font-weight:700; margin-bottom:10px;">세 삽살개의 소동</div>
          <div class="ppt-kicker">기획 의도</div>
          <div style="font-size:0.82rem; color:var(--ink-body);">단순하고 과장된 마스코트와 일상에서 만나는 접점</div>
        </div>

        <div style="display:grid; gap:12px;">
          <div class="ppt-card tint">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
              <div style="display:flex; align-items:center; gap:8px;">
                <img src="assets/v24/image-19-4.webp" alt="" class="ppt-icon" />
                <strong style="color:var(--navy);">싱어롱 상영</strong>
              </div>
              <span class="ppt-num-ghost">03</span>
            </div>
            <div style="font-size:0.83rem; color:var(--ink-body);">전 세계 극장에서 주요 넘버를 함께</div>
          </div>
          <div class="ppt-card tint">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
              <div style="display:flex; align-items:center; gap:8px;">
                <img src="assets/v24/image-19-5.webp" alt="" class="ppt-icon" />
                <strong style="color:var(--navy);">테마파크 · 게임</strong>
              </div>
              <span class="ppt-num-ghost">04</span>
            </div>
            <div style="font-size:0.83rem; color:var(--ink-body);">어트랙션과 디지털 게임</div>
          </div>
        </div>
      </div>
      <div class="ppt-banner-navy">
        <span>극장을 나선 뒤에도 강림 일행을 다시 만나는 프랜차이즈</span>
      </div>
    `),

    // 20 Closing
    () => frame(20, "클로징", "", `
      <div style="text-align:center; padding:32px 12px;">
        <img src="assets/logo-gangrim.webp" alt="Disney GANGRIM" style="max-width:300px; margin:0 auto 18px;" />
        <div style="font-family:var(--font-display); font-size:clamp(2.4rem, 6vw, 4rem); font-weight:800; color:var(--navy); line-height:1.1;">강림</div>
        <div style="font-family:var(--font-display); font-size:clamp(1.2rem, 2.5vw, 1.7rem); font-weight:700; color:var(--navy); margin-top:4px;">저승으로 가는 길</div>
        <div style="font-family:var(--font-serif); font-size:1.15rem; font-weight:700; color:var(--crimson); margin:18px 0 8px;">가족을 찾아, 세상 너머로</div>
        <div style="font-size:0.96rem; color:var(--ink-body); margin-bottom:24px;">감사합니다</div>
        <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:10px;">
          <a href="index.html" class="btn btn-navy">공식 영화 웹사이트 둘러보기 →</a>
          <a href="character.html?id=gangrim" class="btn btn-outline">캐릭터 2D↔3D 바이블 →</a>
        </div>
      </div>
    `)
  ];

  let currentSlide = 1;
  let viewMode = "single"; // 'single' | 'all'
  let showNotes = true;

  function chapterForSlide(n) {
    if (n <= 2) return 1;
    if (n <= 4) return 3;
    if (n <= 7) return 5;
    if (n <= 13) return 8;
    if (n <= 16) return 14;
    return 17;
  }

  function updateHash(n) {
    const h = `#s${String(n).padStart(2, "0")}`;
    if (window.location.hash !== h) {
      history.replaceState(null, "", h);
    }
  }

  function renderDeck() {
    const mount = document.getElementById("deckMount");
    const singleControls = document.getElementById("singleControls");
    const noteCard = document.getElementById("speakerNoteCard");
    if (!mount) return;

    if (viewMode === "single") {
      singleControls.style.display = "flex";
      mount.innerHTML = SLIDE_BUILDERS[currentSlide - 1]();
      const slideMeta = D.slides[currentSlide - 1];
      noteCard.style.display = showNotes ? "block" : "none";
      document.getElementById("speakerNoteTitle").textContent = `발표 요지 · SLIDE ${String(currentSlide).padStart(2, "0")} — ${slideMeta.title}`;
      document.getElementById("speakerNoteText").textContent = slideMeta.note;
    } else {
      singleControls.style.display = "none";
      noteCard.style.display = "none";
      mount.innerHTML = SLIDE_BUILDERS.map((fn, idx) => {
        const meta = D.slides[idx];
        return fn() + (showNotes ? `
          <div class="speaker-note-card" style="margin-top:8px; margin-bottom:24px;">
            <strong>발표 요지 · SLIDE ${String(idx + 1).padStart(2, "0")} — ${meta.title}</strong>
            <p>${meta.note}</p>
          </div>
        ` : "");
      }).join("");
    }

    // Bind internal slide jump buttons (e.g. Slide 2 R1-R5 pills)
    mount.querySelectorAll("[data-jump-slide]").forEach((btn) => {
      btn.addEventListener("click", () => goToSlide(Number(btn.dataset.jumpSlide)));
    });

    // Update UI indicators
    document.getElementById("slideCounter").textContent = `${String(currentSlide).padStart(2, "0")} / 20`;
    document.getElementById("prevSlideBtn").disabled = currentSlide <= 1;
    document.getElementById("nextSlideBtn").disabled = currentSlide >= 20;

    document.querySelectorAll(".snum-btn[data-slide-num]").forEach((b) => {
      b.classList.toggle("active", Number(b.dataset.slideNum) === currentSlide);
    });
    const activeCh = chapterForSlide(currentSlide);
    document.querySelectorAll(".deck-ch-btn").forEach((b) => {
      b.classList.toggle("active", Number(b.dataset.goto) === activeCh);
    });

    updateHash(currentSlide);
  }

  function goToSlide(n, shouldScroll = true) {
    currentSlide = Math.max(1, Math.min(20, n));
    if (viewMode === "all") {
      updateHash(currentSlide);
      const target = document.getElementById(`slide-${String(currentSlide).padStart(2, "0")}`);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      const activeCh = chapterForSlide(currentSlide);
      document.querySelectorAll(".deck-ch-btn").forEach((b) => {
        b.classList.toggle("active", Number(b.dataset.goto) === activeCh);
      });
      return;
    }
    renderDeck();
    if (shouldScroll) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function initDeck() {
    // Parse initial hash #s08
    const match = window.location.hash.match(/^#s(\d{1,2})$/i);
    if (match) {
      const n = Number(match[1]);
      if (n >= 1 && n <= 20) currentSlide = n;
    }

    // Build 1..20 number strip
    const strip = document.getElementById("slideNumStrip");
    if (strip) {
      strip.innerHTML = Array.from({ length: 20 }, (_, i) => `
        <button type="button" class="snum-btn" data-slide-num="${i + 1}">${i + 1}</button>
      `).join("");
      strip.querySelectorAll(".snum-btn").forEach((b) => {
        b.addEventListener("click", () => goToSlide(Number(b.dataset.slideNum)));
      });
    }

    document.getElementById("prevSlideBtn").addEventListener("click", () => goToSlide(currentSlide - 1));
    document.getElementById("nextSlideBtn").addEventListener("click", () => goToSlide(currentSlide + 1));

    document.querySelectorAll(".deck-ch-btn").forEach((b) => {
      b.addEventListener("click", () => goToSlide(Number(b.dataset.goto)));
    });

    const singleBtn = document.getElementById("modeSingleBtn");
    const allBtn = document.getElementById("modeAllBtn");
    const noteBtn = document.getElementById("toggleNoteBtn");

    singleBtn.addEventListener("click", () => {
      viewMode = "single";
      singleBtn.classList.add("active");
      allBtn.classList.remove("active");
      renderDeck();
    });
    allBtn.addEventListener("click", () => {
      viewMode = "all";
      allBtn.classList.add("active");
      singleBtn.classList.remove("active");
      renderDeck();
      const target = document.getElementById(`slide-${String(currentSlide).padStart(2, "0")}`);
      if (target) setTimeout(() => target.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
    });
    noteBtn.addEventListener("click", () => {
      showNotes = !showNotes;
      noteBtn.classList.toggle("active", showNotes);
      noteBtn.textContent = showNotes ? "발표 요지 ON" : "발표 요지 OFF";
      renderDeck();
    });

    // Keyboard navigation in single mode
    document.addEventListener("keydown", (e) => {
      if (viewMode !== "single") return;
      if (document.querySelector(".modal-backdrop.open, .lightbox.open")) return;
      if (e.key === "ArrowLeft") goToSlide(currentSlide - 1);
      if (e.key === "ArrowRight") goToSlide(currentSlide + 1);
    });

    // Mobile horizontal swipe in single mode
    let touchX = 0;
    const mount = document.getElementById("deckMount");
    mount.addEventListener("touchstart", (e) => { touchX = e.changedTouches[0].screenX; }, { passive: true });
    mount.addEventListener("touchend", (e) => {
      if (viewMode !== "single") return;
      const dx = e.changedTouches[0].screenX - touchX;
      if (Math.abs(dx) > 65) {
        if (dx < 0 && currentSlide < 20) goToSlide(currentSlide + 1, false);
        if (dx > 0 && currentSlide > 1) goToSlide(currentSlide - 1, false);
      }
    }, { passive: true });

    renderDeck();
  }

  document.addEventListener("DOMContentLoaded", initDeck);
})();
