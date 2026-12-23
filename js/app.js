import * as ui from "./ui.js";
import { home } from "./home.js";
import { client } from "./client.js";
import { list } from "./lists.js";

export const AREAS = { projects: "Projects", clients: "Clients", finance: "Finance", hiring: "Hiring", sales: "Sales" };
// Each role sees only its areas. `me` limits Home and the area pages to that person's own tasks.
const ROLES = {
  producer: { label: "Producer (all five)", areas: Object.keys(AREAS) },
  editor: { label: "Editor (Projects, Clients)", areas: ["projects", "clients"], me: "PS" },
};

const stored = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
let db;
const state = { role: ROLES[stored("role")] ? stored("role") : "producer", tab: "all" };

function render() {
  const role = ROLES[state.role];
  let [page = "home", id] = location.hash.slice(2).split("/").filter(Boolean);
  if (page !== "home" && !role.areas.includes(page)) page = "home";

  document.getElementById("nav").innerHTML = `<strong>Studio</strong>` +
    [["home", "Home"], ...role.areas.map((a) => [a, AREAS[a]])]
      .map(([k, label]) => `<a class="item" href="#/${k}" ${k === page ? 'aria-current="page"' : ""}>${label}</a>`).join("") +
    `<div class="extra"><a href="design.html">Design system</a></div>`;
  document.getElementById("role-box").innerHTML = ui.select("role", "Viewing as", Object.entries(ROLES).map(([k, r]) => [k, r.label]), state.role);

  const ctx = { db, role, state, can: (a) => role.areas.includes(a) };
  const view = document.getElementById("view");
  if (page === "home") view.innerHTML = home(ctx);
  else if (page === "clients" && id) view.innerHTML = client(ctx, id);
  else view.innerHTML = list(ctx, page);
  document.title = `${AREAS[page] || "Home"} · Studio`;
}

document.addEventListener("change", (e) => {
  if (e.target.id !== "role") return;
  state.role = e.target.value;
  try { localStorage.setItem("role", state.role); } catch {}
  render();
});
document.addEventListener("click", (e) => {
  const tab = e.target.closest("[data-tab]");
  if (!tab) return;
  state.tab = tab.dataset.tab;
  render();
});
addEventListener("hashchange", () => { state.tab = "all"; render(); scrollTo(0, 0); });

fetch("data/studio.json")
  .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
  .then((data) => { db = data; render(); })
  .catch((err) => { console.error(err); document.getElementById("view").innerHTML = ui.alert("Could not load the data. Reload to try again."); });
