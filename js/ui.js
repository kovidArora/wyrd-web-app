// The components, as functions. Both the app and design.html build from these.
export const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
export const tag = (text, kind = "") => `<span class="tag ${kind}">${esc(text)}</span>`;
export const row = (main, sub, end) => `<div class="row"><div><div>${main}</div><div class="small">${sub}</div></div><div class="end">${end}</div></div>`;
export const card = (title, body, kind = "") => `<section class="card ${kind}">${title ? `<h2>${esc(title)}</h2>` : ""}${body}</section>`;
export const empty = (text) => `<div class="empty">${esc(text)}</div>`;
export const alert = (text, action = "") => `<div class="alert" role="status"><span>${esc(text)}</span>${action}</div>`;
export const tabs = (items, current) => `<div class="tabs" role="tablist">${items
  .map(([key, label]) => `<button class="tab" role="tab" data-tab="${key}" aria-selected="${key === current}">${esc(label)}</button>`).join("")}</div>`;
export const button = (text, kind = "") => `<button type="button" class="btn ${kind}">${esc(text)}</button>`;
export const select = (id, label, options, current) => `<label class="field">${esc(label)}<select class="input" id="${id}">${options
  .map(([v, t]) => `<option value="${v}" ${v === current ? "selected" : ""}>${esc(t)}</option>`).join("")}</select></label>`;
