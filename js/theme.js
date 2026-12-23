// Loaded in <head> so the saved theme applies before the page paints.
let saved;
try { saved = localStorage.getItem("theme"); } catch {}
document.documentElement.dataset.theme = saved || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
document.addEventListener("click", (e) => {
  if (!e.target.closest("#theme-toggle")) return;
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem("theme", next); } catch {}
});
