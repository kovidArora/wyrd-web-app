// "Before the client call": everything about one client on one page.
import * as ui from "./ui.js";
import { items, itemRow, day, money } from "./model.js";
import { lastMessage } from "./lists.js";

export function client(ctx, id) {
  const { db, can } = ctx;
  const c = db.clients.find((x) => x.id === id);
  if (!c) return ui.empty("Client not found.");
  const last = lastMessage(db, id);
  // On a call you need the whole picture, so this ignores the "only my tasks" limit.
  const mine = items({ ...ctx, role: { ...ctx.role, me: null } }).filter((x) => x.client === id);
  const rows = (list, none) => list.map((x) => itemRow(db, x, { showClient: false })).join("") || ui.empty(none);
  const late = mine.filter((x) => x.due < db.today).length;

  const quote = last
    ? `<p>“${ui.esc(last.text)}”</p><p class="small">${ui.esc(last.who)} · ${ui.esc(last.channel)} · ${day(last.at)}, ${last.at.slice(11, 16)}</p>`
    : ui.empty("The client has not said anything yet.");

  // Only areas this person can open are shown.
  const extra = [];
  extra.push(ui.card("Projects", db.projects.filter((p) => p.client === id)
    .map((p) => ui.row(ui.esc(p.name), "", `<span class="small">${db.tasks.filter((t) => t.project === p.id).length} open</span>`)).join("") || ui.empty("No projects.")));
  if (can("finance")) {
    const invoices = db.invoices.filter((i) => i.client === id);
    extra.push(ui.card("Money", invoices.map((i) => ui.row(`${i.id} · ${money(i.amount)}`, ui.esc(i.title),
      i.waitingOn === "us" ? ui.tag("Not sent", "us") : i.due < db.today ? ui.tag("Overdue", "bad") : `<span class="small">Due ${day(i.due)}</span>`)).join("") || ui.empty("No open invoices.")));
  }
  if (can("sales")) {
    extra.push(ui.card("Sales", db.deals.filter((s) => s.client === id)
      .map((s) => ui.row(ui.esc(s.title), ui.esc(s.next), money(s.amount))).join("") || ui.empty("No open deals.")));
  }
  if (can("hiring")) {
    extra.push(ui.card("Hiring for this client", db.candidates.filter((h) => h.client === id)
      .map((h) => ui.row(ui.esc(h.role), `${ui.esc(h.name)} · ${ui.esc(h.next)}`, "")).join("") || ui.empty("No hiring for this client.")));
  }
  const history = db.messages.filter((m) => m.client === id && m !== last)
    .map((m) => ui.row(`“${ui.esc(m.text)}”`, `${ui.esc(m.who)} · ${ui.esc(m.channel)}`, `<span class="small">${day(m.at)}</span>`)).join("");

  return `
    <p class="small"><a href="#/clients">Clients</a> / ${ui.esc(c.name)}</p>
    <div class="line between"><h1>${ui.esc(c.name)}</h1>${late ? ui.tag(`${late} late`, "bad") : ui.tag("Nothing late", "good")}</div>
    <p class="small">${ui.esc(c.contact)}, ${ui.esc(c.role)}${db.call.client === id ? ` · Call in ${db.call.inMinutes} min: ${ui.esc(db.call.topic)}` : ""}</p>
    ${ui.card("Last thing they said", quote, "quote")}
    <div class="cols">
      ${ui.card("Waiting on us", rows(mine.filter((x) => x.waitingOn === "us"), "We owe them nothing."))}
      ${ui.card("Waiting on client", rows(mine.filter((x) => x.waitingOn === "client"), "Nothing to chase."))}
    </div>
    <div class="cols">${extra.join("")}</div>
    ${history ? ui.card("Earlier messages", history) : ""}`;
}
