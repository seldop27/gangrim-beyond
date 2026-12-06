// 공통 UI 컨트롤러: 모바일 드로어, 라이트박스, 모바일→PC 전환 브리지, 토스트
(function () {
  const LIVE_ORIGIN = "https://seldop27.github.io/gangrim-beyond";

  function getShareUrl() {
    const loc = window.location;
    if (loc.protocol === "http:" || loc.protocol === "https:") {
      return loc.href;
    }
    const page = loc.pathname.split("/").pop() || "index.html";
    return `${LIVE_ORIGIN}/${page === "index.html" ? "" : page}${loc.search}${loc.hash}`;
  }

  function showToast(msg) {
    let el = document.getElementById("globalToast");
    if (!el) {
      el = document.createElement("div");
      el.id = "globalToast";
      el.className = "toast-msg";
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove("show"), 2400);
  }

  function injectSharedModals() {
    if (!document.getElementById("globalLightbox")) {
      const lb = document.createElement("div");
      lb.id = "globalLightbox";
      lb.className = "lightbox";
      lb.setAttribute("role", "dialog");
      lb.setAttribute("aria-modal", "true");
      lb.innerHTML = `
        <button class="lightbox-close" id="lbClose" aria-label="확대 닫기">×</button>
        <img id="lbImg" src="" alt="" />
        <div class="lightbox-caption" id="lbCaption"></div>
      `;
      document.body.appendChild(lb);

      const closeLb = () => lb.classList.remove("open");
      lb.querySelector("#lbClose").addEventListener("click", closeLb);
      lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
      document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeLb(); });
    }

    if (!document.getElementById("pcBridgeModal")) {
      const modal = document.createElement("div");
      modal.id = "pcBridgeModal";
      modal.className = "modal-backdrop";
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");
      modal.innerHTML = `
        <div class="pc-modal-sheet">
          <button class="pc-modal-close" id="pcModalClose" aria-label="닫기">×</button>
          <div class="pc-modal-eyebrow">SEAMLESS HANDOFF</div>
          <h3>PC 큰 화면으로 이어서 보기</h3>
          <p class="pc-modal-sub">지금 보고 있는 페이지와 슬라이드 위치 그대로 컴퓨터로 바로 보낼 수 있습니다.</p>

          <div class="pc-url-box">
            <div class="pc-url-label">현재 위치 주소 (컴퓨터 브라우저에 그대로 열림)</div>
            <div class="pc-url-text" id="pcCurrentUrl"></div>
          </div>

          <div class="pc-action-stack">
            <button type="button" class="pc-action-btn crimson" id="pcShareNative">
              카카오톡 · AirDrop · 메모로 PC에 보내기
            </button>
            <button type="button" class="pc-action-btn primary" id="pcCopyUrl">
              현재 위치 링크 복사하기
            </button>
            <a class="pc-action-btn" id="pcMailLink" href="#">
              내 이메일로 링크 보내기
            </a>
          </div>

          <div class="pc-qr-card">
            <div class="pc-qr-box">
              <img id="pcQrImg" alt="현재 페이지 QR 코드" />
            </div>
            <div class="pc-qr-copy">
              <strong>노트북·태블릿에서 직접 입력</strong>
              짧은 주소: <code>seldop27.github.io/gangrim-beyond</code><br/>
              또는 다른 기기로 왼쪽 QR을 스캔하면 현재 페이지가 바로 열립니다.
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(modal);

      const closeModal = () => modal.classList.remove("open");
      modal.querySelector("#pcModalClose").addEventListener("click", closeModal);
      modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
      document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

      modal.querySelector("#pcCopyUrl").addEventListener("click", async () => {
        const url = getShareUrl();
        try {
          await navigator.clipboard.writeText(url);
          showToast("현재 위치 링크가 복사되었어요!");
        } catch {
          const tmp = document.createElement("textarea");
          tmp.value = url;
          document.body.appendChild(tmp);
          tmp.select();
          document.execCommand("copy");
          document.body.removeChild(tmp);
          showToast("현재 위치 링크가 복사되었어요!");
        }
      });

      modal.querySelector("#pcShareNative").addEventListener("click", async () => {
        const url = getShareUrl();
        if (navigator.share) {
          try {
            await navigator.share({
              title: document.title || "강림: 저승으로 가는 길",
              text: "강림: 저승으로 가는 길 공식 웹사이트 & 발표 자료",
              url
            });
          } catch {}
        } else {
          try {
            await navigator.clipboard.writeText(url);
            showToast("이 브라우저는 자동 공유 대신 링크를 복사했어요!");
          } catch {
            showToast("위 주소를 복사해 PC에서 열어 주세요.");
          }
        }
      });
    }
  }

  function openLightbox(src, caption) {
    injectSharedModals();
    const lb = document.getElementById("globalLightbox");
    lb.querySelector("#lbImg").src = src;
    lb.querySelector("#lbCaption").textContent = caption || "";
    lb.classList.add("open");
  }

  function openPcBridge() {
    injectSharedModals();
    const modal = document.getElementById("pcBridgeModal");
    const url = getShareUrl();
    modal.querySelector("#pcCurrentUrl").textContent = url;
    const subject = encodeURIComponent("[강림: 저승으로 가는 길] PC에서 이어서 보기");
    const body = encodeURIComponent(`강림 공식 웹사이트 / 발표 자료 현재 위치 링크입니다:\n${url}`);
    modal.querySelector("#pcMailLink").href = `mailto:?subject=${subject}&body=${body}`;
    // Quick QR via reliable SVG/PNG QR endpoint with graceful fallback
    const qrImg = modal.querySelector("#pcQrImg");
    qrImg.onerror = () => { qrImg.onerror = null; qrImg.src = "assets/qr-home.png"; };
    qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&margin=4&color=001C64&data=${encodeURIComponent(url)}`;
    modal.classList.add("open");
  }

  function bindGlobalControls() {
    injectSharedModals();

    // Mobile drawer toggle
    const menuBtn = document.getElementById("mobileMenuBtn");
    const drawer = document.getElementById("mobileDrawer");
    if (menuBtn && drawer) {
      menuBtn.addEventListener("click", () => drawer.classList.toggle("open"));
      drawer.querySelectorAll("a, button").forEach((el) => {
        el.addEventListener("click", () => drawer.classList.remove("open"));
      });
    }

    // All PC Bridge triggers
    document.querySelectorAll("[data-open-pc-bridge]").forEach((btn) => {
      btn.addEventListener("click", openPcBridge);
    });

    // Global delegated lightbox for any [data-zoom-src]
    document.addEventListener("click", (e) => {
      const target = e.target.closest("[data-zoom-src]");
      if (!target) return;
      openLightbox(target.dataset.zoomSrc, target.dataset.zoomCaption || target.alt || "");
    });
  }

  window.GANGRIM_UI = {
    openLightbox,
    openPcBridge,
    showToast,
    getShareUrl
  };

  document.addEventListener("DOMContentLoaded", bindGlobalControls);
})();
