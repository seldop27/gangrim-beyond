// 공통 UI: PC로 보기 모달 (링크 탭 즉시 복사 + 공유하기 · 초경량) + 토스트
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

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const tmp = document.createElement("textarea");
      tmp.value = text;
      tmp.setAttribute("readonly", "");
      tmp.style.position = "fixed";
      tmp.style.opacity = "0";
      document.body.appendChild(tmp);
      tmp.select();
      let ok = false;
      try {
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      }
      document.body.removeChild(tmp);
      return ok;
    }
  }

  function ensurePcModal() {
    let modal = document.getElementById("pcBridgeModal");
    if (modal) return modal;

    modal = document.createElement("div");
    modal.id = "pcBridgeModal";
    modal.className = "modal-backdrop";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-labelledby", "pcModalTitle");
    modal.innerHTML = `
      <div class="pc-modal-sheet">
        <button type="button" class="pc-modal-close" id="pcModalClose" aria-label="닫기">×</button>
        <h3 id="pcModalTitle">PC로 보기</h3>
        <button type="button" class="pc-url-copy" id="pcCopyUrl" aria-label="링크 눌러서 복사">
          <span class="pc-url-text" id="pcCurrentUrl"></span>
          <span class="pc-url-badge" id="pcCopyBadge">복사</span>
        </button>
        <div class="pc-action-stack">
          <button type="button" class="pc-action-btn primary" id="pcShareNative">공유하기</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    const copyBtn = modal.querySelector("#pcCopyUrl");
    const copyBadge = modal.querySelector("#pcCopyBadge");
    let badgeTimer = null;

    const closeModal = () => modal.classList.remove("open");
    modal.querySelector("#pcModalClose").addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });

    copyBtn.addEventListener("click", async () => {
      const url = getShareUrl();
      const ok = await copyText(url);
      if (ok) {
        copyBtn.classList.add("is-copied");
        copyBadge.textContent = "복사됨";
        clearTimeout(badgeTimer);
        badgeTimer = setTimeout(() => {
          copyBtn.classList.remove("is-copied");
          copyBadge.textContent = "복사";
        }, 1800);
        showToast("링크가 복사되었습니다.");
      } else {
        showToast("주소를 길게 눌러 복사해 주세요.");
      }
    });

    modal.querySelector("#pcShareNative").addEventListener("click", async () => {
      const url = getShareUrl();
      if (navigator.share) {
        try {
          await navigator.share({ title: document.title, url });
        } catch {}
      } else {
        const ok = await copyText(url);
        showToast(ok ? "링크가 복사되었습니다." : "주소를 복사해 PC에서 열어 주세요.");
      }
    });

    return modal;
  }

  function openPcBridge() {
    const modal = ensurePcModal();
    const url = getShareUrl();
    const copyBtn = modal.querySelector("#pcCopyUrl");
    const copyBadge = modal.querySelector("#pcCopyBadge");
    modal.querySelector("#pcCurrentUrl").textContent = url;
    copyBtn.classList.remove("is-copied");
    copyBadge.textContent = "복사";
    modal.classList.add("open");
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-open-pc-bridge]").forEach((btn) => {
      btn.addEventListener("click", openPcBridge);
    });
  });
})();
