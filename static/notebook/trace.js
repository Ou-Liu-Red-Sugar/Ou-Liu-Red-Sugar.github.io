// Figures keep their plain links so that opening in another tab works without JS.
const chapter = document.querySelector(".math-reader .post-content");
const zh = document.documentElement.lang.startsWith("zh");
if (chapter && typeof HTMLDialogElement !== "undefined") {
  const links = chapter.querySelectorAll("a[data-trace-view], a[href^='/notebook/trace/']");
  for (const link of links) {
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", event => {
      if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const lab = link.dataset.traceView !== "image";
      const figure = link.closest("figure") || [...chapter.querySelectorAll(".trace-figure")].find(candidate => candidate.querySelector("a").pathname === link.pathname);
      const source = figure?.querySelector("img");
      const url = lab ? link.href : source.currentSrc || link.href;
      const title = source?.alt || link.textContent;
      const dialog = document.createElement("dialog");
      dialog.className = "trace-viewer";
      dialog.dataset.view = lab ? "lab" : "image";
      dialog.setAttribute("aria-label", title);
      const bar = document.createElement("div");
      bar.className = "trace-bar";
      const external = document.createElement("a");
      external.href = url;
      external.target = "_blank";
      external.rel = "noopener";
      external.textContent = zh ? "在新标签页打开 ↗" : "Open in a new tab ↗";
      const close = document.createElement("button");
      close.type = "button";
      close.autofocus = true;
      close.textContent = zh ? "关闭" : "Close";
      const cross = document.createElement("span");
      cross.setAttribute("aria-hidden", "true");
      cross.textContent = "×";
      close.append(cross);
      bar.append(external, close);
      const media = document.createElement(lab ? "iframe" : "img");
      if (lab) {
        media.title = title;
        media.setAttribute("sandbox", "allow-scripts");
      } else {
        media.alt = title;
      }
      media.src = url;
      dialog.append(bar, media);
      close.addEventListener("click", () => dialog.close());
      dialog.addEventListener("click", e => {
        if (e.target === dialog) dialog.close();
      });
      const requestClose = e => {
        if (e.source === media.contentWindow && e.data === "trace-close") dialog.close();
      };
      if (lab) window.addEventListener("message", requestClose);
      dialog.addEventListener("close", () => {
        if (lab) window.removeEventListener("message", requestClose);
        dialog.remove();
        link.focus({preventScroll:true});
      }, {once:true});
      document.body.append(dialog);
      dialog.showModal();
    });
  }
}
