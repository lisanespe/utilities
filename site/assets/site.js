// Live filter for cheat sheet pages.
// Any page with an <input id="filter"> filters the rows of every .sheet table.
(function () {
  const input = document.getElementById("filter");
  if (!input) return;

  const sheets = Array.from(document.querySelectorAll(".sheet"));
  const empty = document.getElementById("no-results");

  function apply() {
    const q = input.value.trim().toLowerCase();
    let anyVisible = false;

    sheets.forEach((sheet) => {
      const rows = sheet.querySelectorAll("tr, li");
      let visibleInSheet = 0;
      rows.forEach((row) => {
        const match = !q || row.textContent.toLowerCase().includes(q);
        row.classList.toggle("hidden", !match);
        if (match) visibleInSheet++;
      });
      // A sheet title match keeps the whole sheet visible.
      const titleMatch = q && sheet.querySelector("h2").textContent.toLowerCase().includes(q);
      if (titleMatch) rows.forEach((r) => r.classList.remove("hidden"));
      const show = !q || titleMatch || visibleInSheet > 0;
      sheet.classList.toggle("hidden", !show);
      if (show) anyVisible = true;
    });

    if (empty) empty.classList.toggle("hidden", anyVisible);
  }

  input.addEventListener("input", apply);

  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && document.activeElement !== input) {
      e.preventDefault();
      input.focus();
    } else if (e.key === "Escape" && document.activeElement === input) {
      input.value = "";
      apply();
      input.blur();
    }
  });
})();

// Click a command (td.cmd code or code.cmd) to copy it.
(function () {
  const toast = document.getElementById("toast");
  let timer;
  function show(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.remove("show"), 1200);
  }
  document.addEventListener("click", (e) => {
    const el = e.target.closest("td.cmd code, code.cmd");
    if (!el) return;
    const text = el.textContent;
    try {
      navigator.clipboard.writeText(text).then(
        () => show("Copied: " + text),
        () => show("Copy not allowed here")
      );
    } catch (_) {
      show("Copy not allowed here");
    }
  });
})();
