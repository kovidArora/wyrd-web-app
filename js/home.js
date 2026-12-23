// Home: what needs attention today, across every area this person can open.
import * as ui from "./ui.js";
import { items, itemRow, clientName, day } from "./model.js";
import { lastMessage } from "./lists.js";

export function home(ctx) {
  const { db, can } = ctx;
  // Today's list: anything due today or already late. Later work is counted, not listed.
  const all = items(ctx);
  const now = all.filter((x) => x.due <= db.today);
  const ours = now.filter((x) => x.waitingOn === "us");
  const theirs = now.filter((x) => x.waitingOn !== "us");
  const rows = (list, none) => list.map((x) => itemRow(db, x)).join("") || ui.empty(none);
  const { client, inMinutes, topic } = db.call;
  const said = lastMessage(db, client);

  const call = can("clients")
    ? ui.alert(`Call with ${clientName(db, client)} in ${inMinutes} minutes: ${topic}`, `<a class="btn primary" href="#/clients/${client}">Prepare</a>`) +
      (said ? ui.card("", `<p>“${ui.esc(said.text)}”</p><p class="small">${ui.esc(said.who)} · ${day(said.at)}, ${said.at.slice(11, 16)}</p>`, "quote") : "")
    : "";

  return `
    <h1>Today, ${day(db.today)}</h1>
    ${call}
    <div class="cols">
      ${ui.card(`We need to act (${ours.length})`, rows(ours, "Nothing for us today."))}
      ${ui.card(`Chase or check (${theirs.length})`, rows(theirs, "Nothing to chase today."))}
    </div>
    <p class="small">${all.length - now.length} more due later, listed on each area's page.</p>`;
}
