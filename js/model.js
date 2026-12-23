// Turns the five kinds of record into one shape, so every screen reads "who is waiting" the same way.
import { row, tag, esc } from "./ui.js";

export const day = (iso) => new Date(iso.slice(0, 10) + "T00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short" });
export const money = (n) => "₹" + n.toLocaleString("en-IN");
export const clientName = (db, id) => db.clients.find((c) => c.id === id)?.name ?? "";

export function items({ db, role, can }) {
  const make = (area, r, title, detail) => ({ area, client: r.client, owner: r.owner, due: r.due, waitingOn: r.waitingOn, title, detail });
  return [
    ...db.tasks.map((t) => make("projects", t, t.title, db.projects.find((p) => p.id === t.project).name)),
    ...db.invoices.map((i) => make("finance", i, i.waitingOn === "us" ? `Send ${i.id}` : `Payment for ${i.id}`, money(i.amount))),
    ...db.candidates.map((h) => make("hiring", h, h.next, `${h.name}, ${h.role}`)),
    ...db.deals.map((s) => make("sales", s, s.next, `${s.title}, ${money(s.amount)}`)),
  ]
    .filter((x) => can(x.area) && (!role.me || x.owner === role.me))
    .sort((a, b) => a.due.localeCompare(b.due));
}

export function itemRow(db, x, { showClient = true } = {}) {
  const late = x.due < db.today;
  const who = { us: ["Waiting on us", "us"], client: ["Waiting on client", "them"], candidate: ["Waiting on candidate", ""] }[x.waitingOn];
  const link = showClient ? `<a href="#/clients/${x.client}">${esc(clientName(db, x.client))}</a> · ` : "";
  return row(esc(x.title), `${link}${esc(x.detail)}`,
    `${tag(...who)}<div class="small">${late ? tag("Late", "bad") : ""} ${x.due === db.today ? "Today" : day(x.due)}</div>`);
}
