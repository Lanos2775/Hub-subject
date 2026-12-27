(() => {
  "use strict";

  const key = "hub-subject-theme";
  const root = document.documentElement;
  const github = "github-dark";
  const serika = "serika-dark";
  let toggle;

  function apply(theme) {
    const active = theme === github;
    if (active) root.dataset.theme = github;
    else root.removeAttribute("data-theme");

    if (toggle) {
      toggle.setAttribute("aria-pressed", String(active));
      toggle.title = active ? "Chuyển sang Serika Dark" : "Chuyển sang GitHub Dark";
    }
  }

  // Đọc trước khi vẽ trang. Nếu trình duyệt chặn bộ nhớ, vẫn đổi được trong trang.
  try {
    apply(localStorage.getItem(key));
  } catch {}

  window.addEventListener("storage", event => {
    if (event.key === key) apply(event.newValue);
  });

  // Khi mở bằng file://, hub và iframe có thể không dùng chung localStorage.
  window.addEventListener("message", event => {
    if (event.data === "hub-theme-request" && event.source === document.getElementById("frame")?.contentWindow) {
      event.source.postMessage({ type: "hub-theme", theme: root.dataset.theme || serika }, "*");
    } else if (event.source === window.parent && event.data?.type === "hub-theme") {
      apply(event.data.theme);
    }
  });
  if (window.parent !== window) window.parent.postMessage("hub-theme-request", "*");

  document.addEventListener("DOMContentLoaded", () => {
    toggle = document.getElementById("themeToggle");
    if (!toggle) return;
    apply(root.dataset.theme);
    toggle.addEventListener("click", () => {
      const theme = root.dataset.theme === github ? serika : github;
      apply(theme);
      try {
        localStorage.setItem(key, theme);
      } catch {}
      const f = document.getElementById("frame");
      if (f && f.contentWindow) {
        try { f.contentWindow.postMessage({ type: "hub-theme", theme }, "*"); } catch {}
      }
      if (window.HubSync && typeof window.HubSync.notifyDirty === "function") {
        window.HubSync.notifyDirty();
      }
    });
    toggle.hidden = false;
  });
})();
