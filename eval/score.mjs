// Entity scoring for the V1-lean evaluation. Outcome per entity:
//   ok        right content in an unambiguous form
//   ambiguous right digits/words, but in a form normalization must not guess (decision 3)
//   near      names only: misspelt by at most 2 letters per word (a contact list could correct it, with confirmation)
//   wrong     content not found (wrong or missing word or number)
export function norm(t) {
  return " " + t.toLowerCase().replace(/[‘’]/g, "'").replace(/[“”"]/g, "").replace(/(\w)-(?=\w)/g, "$1 ").replace(/\s+/g, " ").trim() + " ";
}
function lev(a, b) {
  const m = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) m[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
    m[i][j] = Math.min(m[i - 1][j] + 1, m[i][j - 1] + 1, m[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return m[a.length][b.length];
}
function near(t, target) {
  const words = t.replace(/[^a-z' ]/g, " ").split(/\s+/).filter(Boolean);
  return target.split(" ").every((w) => words.some((x) => lev(x, w) <= Math.min(2, Math.floor(w.length / 3))));
}
export function scoreEntity(text, e) {
  const t = norm(text);
  if (e.ok.some((r) => new RegExp(r, "i").test(t))) return "ok";
  if ((e.amb || []).some((r) => new RegExp(r, "i").test(t))) return "ambiguous";
  if (e.near && near(t, e.near)) return "near";
  return "wrong";
}
export function scorePrompt(text, p) { return p.e.map((e) => ({ c: e.c, r: scoreEntity(text, e) })); }
export function tally(rows) {
  const out = {};
  for (const { c, r } of rows) { out[c] ??= { n: 0, ok: 0, ambiguous: 0, near: 0, wrong: 0 }; out[c].n++; out[c][r]++; }
  return out;
}
