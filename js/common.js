// 공통 UI: PC로 보기 모달 (전역 1개, 초경량) + 토스트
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
    el._timer = setTimeout(() => el.classList.remove("show"), 2200);
  }

  function ensurePcModal() {
    let modal = document.getElementById("pcBridgeModal");
    if (modal) return modal;

    modal = document.createElement("div");
    modal.id = "pcBridgeModal";
    modal.className = "modal-backdrop";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.innerHTML = `
      <div class="pc-modal-sheet">
        <button type="button" class="pc-modal-close" id="pcModalClose" aria-label="닫기">×</button>
        <h3>PC에서 이어서 보기</h3>
        <p class="pc-modal-sub">현재 보고 있는 위치 그대로 컴퓨터 브라우저에서 열 수 있습니다.</p>
        <div class="pc-url-box">
          <div class="pc-url-text" id="pcCurrentUrl"></div>
        </div>
        <div class="pc-action-stack">
          <button type="button" class="pc-action-btn primary" id="pcShareNative">공유하기로 보내기 (카톡 · AirDrop · 메모)</button>
          <button type="button" class="pc-action-btn" id="pcCopyUrl">링크 복사</button>
          <a class="pc-action-btn" id="pcMailLink" href="#">이메일로 보내기</a>
        </div>
        <div class="pc-qr-row">
          <img id="pcQrImg" src="assets/qr-home.png" alt="페이지 QR 코드" />
          <div>
            <strong>직접 주소 입력</strong><br />
            seldop27.github.io/gangrim-beyond
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    const closeModal = () => modal.classList.remove("open");
    modal.querySelector("#pcModalClose").addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });

    modal.querySelector("#pcCopyUrl").addEventListener("click", async () => {
      const url = getShareUrl();
      try {
        await navigator.clipboard.writeText(url);
        showToast("링크가 복사되었습니다.");
      } catch {
        const tmp = document.createElement("textarea");
        tmp.value = url;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand("copy");
        document.body.removeChild(tmp);
        showToast("링크가 복사되었습니다.");
      }
    });

    modal.querySelector("#pcShareNative").addEventListener("click", async () => {
      const url = getShareUrl();
      if (navigator.share) {
        try {
          await navigator.share({ title: document.title, url });
        } catch {}
      } else {
        try {
          await navigator.clipboard.writeText(url);
          showToast("링크를 복사했습니다.");
        } catch {
          showToast("위 주소를 복사해 PC에서 열어 주세요.");
        }
      }
    });

    return modal;
  }

  function openPcBridge() {
    const modal = ensurePcModal();
    const url = getShareUrl();
    modal.querySelector("#pcCurrentUrl").textContent = url;
    const subject = encodeURIComponent("[강림: 저승으로 가는 길]");
    const body = encodeURIComponent(url);
    modal.querySelector("#pcMailLink").href = `mailto:?subject=${subject}&body=${body}`;
    modal.classList.add("open");
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-open-pc-bridge]").forEach((btn) => {
      btn.addEventListener("click", openPcBridge);
    });
  });
})();
