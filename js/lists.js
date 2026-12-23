// The five area pages.
import * as ui from "./ui.js";
import { items, itemRow, day } from "./model.js";

export function list(ctx, area) {
  const { db, state } = ctx;
  const title = { projects: "Projects", clients: "Clients", finance: "Finance", hiring: "Hiring", sales: "Sales" }[area];
  if (area === "clients") {
    const rows = db.clients.map((c) => {
      const last = lastMessage(db, c.id);
      return ui.row(`<a href="#/clients/${c.id}">${ui.esc(c.name)}</a>`,
        last ? `“${ui.esc(last.text)}”` : "No messages yet", `<span class="small">${last ? day(last.at) : ""}</span>`);
    });
    return `<h1>${title}</h1>${ui.card("", rows.join("") || ui.empty("No clients yet."))}`;
  }
  const all = items(ctx).filter((x) => x.area === area);
  const shown = all.filter((x) => state.tab === "all" || (state.tab === "us" ? x.waitingOn === "us" : x.waitingOn !== "us"));
  return `<h1>${title}</h1>
    ${ui.tabs([["all", "All"], ["us", "Waiting on us"], ["them", "Waiting on others"]], state.tab)}
    ${ui.card("", shown.map((x) => itemRow(db, x)).join("") || ui.empty("Nothing here."))}`;
}

export const lastMessage = (db, id) => db.messages.filter((m) => m.client === id).sort((a, b) => b.at.localeCompare(a.at))[0];
