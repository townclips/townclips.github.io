// The page. The AI is called from here with the visitor's own key; the key never goes to our server.
import Anthropic from "/static/vendor/anthropic.js?v=36a67d2e8a";
import * as other from "/static/other_ai.js?v=36a67d2e8a";

const $ = (id) => document.getElementById(id);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const PRICE = { // dollars per million tokens: input, output, cache read, cache write
  "claude-opus-5-6": [4, 20, 0.2, 5],
  "claude-sonnet-5-6": [2, 10, 0.1, 2.5],
};
const WORDS_PER_SECOND = 3.3; // measured with the Spanish voices
const MAX_ROUNDS = 6;

let config = null;
let home = ""; // where our server is: here, or (on GitHub) the address written in server.json
let project = null; // the server's view of the current video
let run = 0; // goes up when the visitor cancels or starts over: older work stops
let spent = 0;
let abort = null;

class Stop extends Error {} // the visitor cancelled
class Tell extends Error {} // the message is for the visitor

// ---------------------------------------------------------------- key (this tab only)

let providers = [];
const CLAUDE_MODELS = [["claude-opus-5-6", "Opus 5.6, mejores historias"], ["claude-sonnet-5-6", "Sonnet 5.6, cuesta la mitad"]];

const store = {
  get provider() { return providers.find((p) => p.id === localStorage.getItem("provider")) || providers[0]; },
  key: (id) => sessionStorage.getItem("key-" + id) || "",
  setKey: (id, v) => (v ? sessionStorage.setItem("key-" + id, v) : sessionStorage.removeItem("key-" + id)),
  model: (id) => localStorage.getItem("model-" + id) || "",
  get mine() { try { return JSON.parse(localStorage.getItem("videos")) || []; } catch { return []; } },
  set mine(v) { localStorage.setItem("videos", JSON.stringify(v.slice(0, 20))); },
};

// the AI in use: who, key and model. Taken once per job, so changing the key window half way does no harm
function currentAi() {
  const p = store.provider;
  const key = p && store.key(p.id), model = p && store.model(p.id);
  return key && model ? { ...p, key, model } : null;
}

const claude = (key) => new Anthropic({ apiKey: key, dangerouslyAllowBrowser: true });
const badKey = (e) => e instanceof Anthropic.AuthenticationError || (e instanceof other.AiError && e.kind === "key");

function explain(e) {
  if (e instanceof Tell) return e.message;
  if (e instanceof other.AiError) return other.TEXT[e.kind].replace("%", e.who);
  if (e instanceof Anthropic.AuthenticationError) return "Anthropic no acepta esa clave. Revisa que esté completa.";
  if (e instanceof Anthropic.PermissionDeniedError) return "Tu clave no tiene permiso para usar este modelo.";
  if (e instanceof Anthropic.NotFoundError) return "Tu cuenta no puede usar este modelo. Elige el otro en “Mi clave”.";
  if (e instanceof Anthropic.RateLimitError) return "Tu cuenta llegó a su límite por ahora. Espera un minuto y prueba otra vez.";
  if (e instanceof Anthropic.BadRequestError && /credit balance/i.test(e.message)) return "Tu cuenta de Anthropic no tiene saldo. Añade crédito y prueba otra vez.";
  if (e instanceof Anthropic.APIConnectionError) return "No pude conectar con Claude. Revisa tu internet.";
  if (e instanceof Anthropic.APIError && e.status >= 500) return "Claude está muy ocupado. Prueba otra vez en un momento.";
  if (e instanceof Anthropic.APIError) return `Claude no aceptó el pedido (${e.status ?? "sin código"}). Prueba otra vez.`;
  console.error(e);
  return "Algo salió mal. Prueba otra vez.";
}

const chosen = () => providers.find((p) => p.id === $("provider").value);

function fillModels(list, now) {
  $("model").replaceChildren(...list.map(([id, name]) => new Option(name, id)));
  if (list.some(([id]) => id === now)) $("model").value = now;
  $("model-box").hidden = !list.length;
}

function showProvider() {
  const p = chosen(), isClaude = p.id === "anthropic", model = store.model(p.id);
  $("key").value = store.key(p.id);
  $("key-link").href = p.keys;
  $("key-link").textContent = new URL(p.keys).hostname;
  $("key-goes").textContent = p.name.replace(/ \(muchas.*/, "");
  $("model-hint").hidden = isClaude;
  fillModels(isClaude ? CLAUDE_MODELS : model ? [[model, model]] : [], model);
  $("key").dataset.listed = model ? $("key").value : "";
  saveLabel();
  say("key-error", "");
}

function openKey(message = "") {
  if (!providers.length) return;
  $("provider").value = store.provider.id;
  showProvider();
  say("key-error", message);
  if (!$("key-dialog").open) $("key-dialog").showModal();
}

function showKeyState() {
  $("open-key").textContent = currentAi() ? "Mi clave" : "Poner mi clave";
}

function saveLabel() { // the other companies need two presses: see the models, then save
  const key = $("key").value.trim();
  $("key-save").textContent = chosen().id === "anthropic" || (key && key === $("key").dataset.listed) ? "Guardar" : "Ver modelos";
}

$("key").oninput = saveLabel;
$("open-key").onclick = () => openKey();
$("provider").onchange = showProvider;
$("key-close").onclick = () => $("key-dialog").close();
$("key-forget").onclick = () => { store.setKey(chosen().id, ""); $("key").value = ""; showKeyState(); $("key-dialog").close(); };
$("key-form").onsubmit = async (ev) => {
  ev.preventDefault();
  const p = chosen(), key = $("key").value.trim(), isClaude = p.id === "anthropic";
  if (!key) return say("key-error", "Pega tu clave primero.");
  $("key-save").disabled = $("provider").disabled = true;
  say("key-error", "");
  try {
    if (isClaude) await claude(key).models.retrieve($("model").value); // free: checks the key and the model
    else if ($("key").dataset.listed !== key) { // first press: this key's own list of models. Second press: save
      const now = $("model").value;
      fillModels((await other.models(p, key)).map((id) => [id, id]), now);
      $("key").dataset.listed = key;
      saveLabel();
      $("model").focus();
      return;
    }
    localStorage.setItem("provider", p.id);
    localStorage.setItem("model-" + p.id, $("model").value);
    store.setKey(p.id, key);
    showKeyState();
    $("key-dialog").close();
  } catch (e) {
    say("key-error", explain(e));
  } finally {
    $("key-save").disabled = $("provider").disabled = false;
  }
};

// ---------------------------------------------------------------- talking to the AI

async function ask(ai, system, messages, effort, onText) {
  abort = new AbortController();
  if (ai.id !== "anthropic") {
    say("spent", `El gasto de la IA va a tu cuenta de ${ai.name.replace(/ \(muchas.*/, "")}.`);
    const got = await other.ask(ai, system, messages, abort.signal, onText);
    if (got.why === "refusal") throw new Tell("La IA no quiso escribir esta historia. Prueba con otra idea.");
    if (got.why === "length") throw new Tell("La respuesta salió demasiado larga para este modelo. Prueba con menos duración o con otro modelo.");
    return { content: got.text, text: got.text };
  }
  const model = ai.model;
  const stream = claude(ai.key).beta.messages.stream({
    model,
    max_tokens: 64000,
    system: [{ type: "text", text: system, cache_control: { type: "ephemeral" } }],
    cache_control: { type: "ephemeral" },
    output_config: { effort },
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    messages,
  }, { signal: abort.signal });
  if (onText) stream.on("text", (_, all) => onText(all));
  const m = await stream.finalMessage();
  const [i, o, r, w] = PRICE[model], u = m.usage;
  spent += (u.input_tokens * i + u.output_tokens * o + (u.cache_read_input_tokens || 0) * r + (u.cache_creation_input_tokens || 0) * w) / 1e6;
  say("spent", `Gasto aproximado en tu cuenta de Claude: ${spent < 0.01 ? "menos de 0,01" : spent.toFixed(2).replace(".", ",")} dólares.`);
  if (m.stop_reason === "refusal") throw new Tell("La IA no quiso escribir esta historia. Prueba con otra idea.");
  if (m.stop_reason === "max_tokens") throw new Tell("La historia salió demasiado larga. Prueba con menos duración.");
  return { content: m.content, text: m.content.filter((b) => b.type === "text").map((b) => b.text).join("") };
}

// ---------------------------------------------------------------- talking to our server

async function api(path, data) {
  let r;
  try {
    r = await fetch(home + "/api/" + path, data && { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
  } catch {
    throw new Tell(home ? "TownClips está apagado ahora mismo. Vuelve más tarde." : "No pude conectar con la web. Revisa tu internet.");
  }
  const body = await r.json().catch(() => ({}));
  if (r.ok || (r.status === 422 && body.problems)) return body;
  throw new Tell(body.error || "La web no respondió bien. Prueba otra vez.");
}

async function waitWhile(id, states, mine, each) {
  let lost = 0;
  for (;;) {
    if (mine !== run) throw new Stop();
    try {
      const p = await api("projects/" + id);
      lost = 0;
      if (mine !== run) throw new Stop();
      project = p;
      each?.(p);
      if (!states.includes(p.state)) {
        if (p.state === "failed") throw new Tell(p.error || "Algo falló. Prueba otra vez.");
        if (p.state === "cancelled") throw new Stop();
        return p;
      }
    } catch (e) {
      if (!(e instanceof Tell) || project?.state === "failed" || ++lost > 5) throw e; // a short cut in the internet is fine
    }
    await sleep(states.includes("drawing") ? 2500 : 900);
  }
}

// ---------------------------------------------------------------- the screen

function say(id, text) {
  $(id).textContent = text || "";
  $(id).hidden = !text;
  if (text && id === "error") $(id).scrollIntoView({ block: "nearest" });
}

function show(view) {
  for (const v of document.querySelectorAll(".view")) v.hidden = v.id !== view;
  document.body.classList.toggle("busy", view === "making" || view === "done");
  const now = { "idea-form": 0, "script-form": 1 }[view] ?? 2;
  [...$("trail").children].forEach((li, i) => {
    li.className = i < now ? "ok" : "";
    if (i === now) li.setAttribute("aria-current", "step"); else li.removeAttribute("aria-current");
  });
  if (view !== "making") $("veil").hidden = true;
  if (view !== "done") playSample();
  listMine();
}

function step(name, note = "") {
  let past = true;
  for (const li of $("steps").children) {
    const now = li.dataset.step === name;
    if (now) past = false;
    li.className = now ? "now" : past ? "ok" : "";
    if (now) li.setAttribute("aria-current", "step"); else li.removeAttribute("aria-current");
  }
  $("making-note").textContent = note;
}

function veil(big, small, part) {
  $("veil").hidden = false;
  $("veil-big").textContent = big;
  $("veil-small").textContent = small;
  $("bar").style.transform = `scaleX(${part})`;
  $("bar").parentElement.setAttribute("aria-valuenow", Math.round(part * 100));
}

function playSample() {
  const v = $("screen");
  if (v.dataset.what === "sample") return;
  v.dataset.what = "sample";
  v.controls = false;
  v.muted = v.loop = true;
  v.src = "/static/clips/reir.mp4";
  v.play().catch(() => {});
}

function playMine(id) {
  const v = $("screen");
  v.dataset.what = id;
  v.muted = v.loop = false;
  v.controls = true;
  v.src = `${home}/api/projects/${id}/video`;
}

function remember(p) {
  store.mine = [{ id: p.id, title: p.title }, ...store.mine.filter((x) => x.id !== p.id)];
}

const STATES = { voice: "a medias", ready: "a medias", checking: "a medias", checked: "a medias", queued: "en la fila", drawing: "dibujando", done: "listo", failed: "falló", cancelled: "cancelado" };

async function listMine() {
  const known = (await Promise.all(store.mine.map((x) => api("projects/" + x.id).then((p) => p, (e) => (/ya no existe/.test(e.message) ? null : { ...x, state: "" })))));
  const alive = known.filter(Boolean);
  store.mine = alive.map(({ id, title }) => ({ id, title }));
  const shown = alive.filter((p) => ["queued", "drawing", "done"].includes(p.state));
  $("mine").hidden = !shown.length;
  $("mine-list").replaceChildren(...shown.map((p) => {
    const li = document.createElement("li"), b = document.createElement("button"), s = document.createElement("span");
    b.type = "button"; b.className = "link"; b.textContent = p.title;
    b.onclick = () => resume(p);
    s.textContent = STATES[p.state];
    li.append(b, s);
    return li;
  }));
}

// ---------------------------------------------------------------- who is in it: the hero and a friend

const people = { hero: person("hero", "skin1", "Leo"), friend: person("friend", "skin2", "Mia") };

function person(id, role, plain) {
  const box = $(id);
  box.append($("who").content.cloneNode(true));
  const at = (k) => box.querySelector(`[data-is=${k}]`);
  const me = { skin: null, bringing: null };
  const note = (text, bad) => { at("note").textContent = text; at("note").hidden = !text; at("note").classList.toggle("bad", !!bad); };
  at("name").placeholder = plain;

  function tile(value, src, label, checked) {
    const l = document.createElement("label"), i = document.createElement("input"), img = new Image(80, 80);
    i.type = "radio"; i.name = id; i.value = value; i.checked = checked;
    i.setAttribute("aria-label", label);
    img.src = src; img.alt = ""; img.loading = "lazy";
    l.append(i, img);
    return l;
  }

  async function bring() {
    const user = at("user").value.trim();
    if (!user) { note("Escribe el usuario de Roblox primero.", true); at("user").focus(); return false; }
    at("bring").disabled = true;
    note("Trayendo la skin de Roblox. Tarda unos segundos.");
    try {
      const got = await api("skins", { user });
      me.skin = { id: got.id, user };
      box.querySelector(".own")?.remove();
      const l = tile(role, `${home}/api/skins/${got.id}/face`, "Skin de " + got.name, true);
      l.className = "own";
      at("cast").prepend(l);
      at("cast").scrollTo({ left: 0 });
      if (!at("name").value.trim()) at("name").value = got.name.slice(0, 16);
      note(got.lost ? `Lista la skin de ${got.name}, pero Roblox no me dio ${got.lost === 1 ? "una prenda" : got.lost + " prendas"}.` : `Lista la skin de ${got.name}.`);
      return true;
    } catch (e) {
      note(explain(e), true);
      return false;
    } finally {
      at("bring").disabled = false;
      me.bringing = null;
    }
  }
  const start = () => (me.bringing ??= bring());
  at("cast").onchange = () => { me.passed = at("user").value.trim(); note(""); }; // chose from the list instead
  at("bring").onclick = start;
  at("user").onkeydown = (ev) => { if (ev.key === "Enter") { ev.preventDefault(); start(); } };

  me.fill = (cast, first, skins) => {
    at("roblox").hidden = at("bring").hidden = !skins;
    at("cast").append(...cast.map((n) => tile(n, `/static/cast/${n}.webp`, n.replace("_", " "), n === first)));
  };
  // a user name typed but not brought yet: bring it now, so nobody loses their skin by forgetting the button
  me.settle = async () => {
    const user = at("user").value.trim();
    return !user || user === me.skin?.user || user === me.passed || await start();
  };
  Object.defineProperties(me, {
    name: { get: () => at("name").value.replace(/[^\p{L}\p{N} _-]/gu, "").trim() || plain },
    pick: { get: () => box.querySelector(`[name=${id}]:checked`).value },
    role: { value: role },
  });
  return me;
}

const withFriend = () => $("with-friend").checked;
const seconds = () => Number(document.querySelector("[name=seconds]:checked").value);
const cast = () => (withFriend() ? [people.hero, people.friend] : [people.hero]);
const settle = async () => (await Promise.all(cast().map((p) => p.settle()))).every(Boolean);

function castText() {
  const { hero, friend } = people;
  return `The hero and narrator "yo" is called ${hero.name} and is the character "${hero.pick}".`
    + (withFriend() ? `\nThe hero's friend is called ${friend.name} and is the character "${friend.pick}".` : "");
}

const skinsUsed = () => Object.fromEntries(cast().filter((p) => p.pick === p.role).map((p) => [p.role, p.skin.id]));

$("with-friend").onchange = () => { $("friend").hidden = !withFriend(); };

// ---------------------------------------------------------------- 1. the idea -> a script

// Left alone, an AI invents the same story every time: these three, picked by chance, push it somewhere new.
const SPARK = {
  what: ["something people do with their face", "a word or phrase people say", "something people do with their hands", "a way of walking or moving", "eating or drinking something",
    "using a phone or a camera", "a school habit", "something polite people do", "being late or early", "a color people wear", "a sound people make", "something people do when they are scared", "a game kids play"],
  then: ["people sink into the ground", "people fly off into the sky", "people vanish", "people turn into an animal", "the whole town chases them", "people shoot up out of the ground", "people are thrown far away"],
  where: ["school hallway", "cafeteria", "house driveway", "bedroom", "dining room", "park", "playground", "doctor's office", "North Pole", "a maze"],
};
const told = []; // first sentences of the stories invented in this tab
let last = null; // "mine": from the visitor's rule, "new": invented

function invention() {
  const any = (list) => list[Math.floor(Math.random() * list.length)];
  return `There is no idea: invent the whole story yourself, starting with the rule. Make the rule about ${any(SPARK.what)}, its consequence something like "${any(SPARK.then)}", and set an important scene in: ${any(SPARK.where)}. If those three don't fit together, change one. Pick a rule that surprises.`
    + (told.length ? `\nAlready told, so make a very different one:\n${told.map((t) => "- " + t).join("\n")}` : "");
}

async function writeScript(kind) {
  say("error", "");
  const ai = currentAi();
  if (!ai) return openKey("Para escribir la historia necesitas tu clave de IA.");
  if (!await settle()) return;
  const before = $("script-form").hidden ? null : [$("title").value, $("script").value];
  last = kind;
  $("another").hidden = false;
  const mine = ++run, secs = seconds(), words = Math.round(secs * WORDS_PER_SECOND);
  show("script-form");
  $("script").value = ""; $("title").value = "";
  busy(true, kind === "new" ? "La IA está inventando tu historia…" : "La IA está escribiendo…");
  try {
    const { text } = await ask(ai, config.prompts.script, [{
      role: "user",
      content: `${kind === "new" ? invention() : "Idea: " + $("idea").value.trim()}\n\n${castText()}\nLength: about ${words} words (${secs} seconds when read aloud).`,
    }], "medium", (all) => { if (mine === run) fillScript(all); });
    if (mine !== run) return;
    fillScript(text);
    if (kind === "new") told.push($("script").value.split(/[.!?]/)[0].slice(0, 150));
    if (told.length > 8) told.shift();
  } catch (e) {
    if (mine !== run) return;
    if (before) [$("title").value, $("script").value] = before; // the story they had is not lost
    else show("idea-form");
    if (badKey(e)) openKey(explain(e));
    else say("error", explain(e));
  } finally {
    if (mine === run) busy(false);
  }
}

function fillScript(all) {
  const [first, ...rest] = all.trimStart().split("\n");
  $("title").value = first.replace(/^#+\s*|\*+/g, "").trim().slice(0, 60);
  $("script").value = rest.join("\n").trim();
  count();
}

function busy(on, text = "") {
  for (const x of $("script-form").elements) if (x.id !== "back") x.disabled = on;
  if (on) $("count").textContent = text; else count();
}

function count() {
  const n = $("script").value.split(/\s+/).filter(Boolean).length;
  $("count").textContent = !n ? "Pega aquí tu historia. Cada segundo son unas 3 palabras." : `${n} palabras, unos ${Math.round(n / WORDS_PER_SECOND)} segundos. Puedes cambiar lo que quieras.`;
}

// ---------------------------------------------------------------- 2. a script -> a video

async function makeVideo(ev) {
  ev.preventDefault();
  say("error", "");
  const ai = currentAi();
  if (!ai) return openKey("Para preparar las escenas necesitas tu clave de IA.");
  const mine = ++run, quality = document.querySelector("[name=quality]:checked").value;
  project = null;
  $("making-title").textContent = $("title").value.trim() || "Tu video";
  show("making");
  step("voice");
  veil("Grabando la voz", "", 0.03);
  try {
    const made = await api("projects", { title: $("title").value, script: $("script").value, voice: $("voice").value, seconds: seconds(), skins: skinsUsed() });
    project = made;
    remember(made);
    const voiced = await waitWhile(made.id, ["voice"], mine);
    await direct(ai, voiced, made.script, mine);
    await api(`projects/${made.id}/render`, { quality });
    await follow(made.id, mine);
  } catch (e) {
    trouble(e, mine, "script-form");
  }
}

// Claude stages the script; the server checks it; Claude fixes what the check found.
async function direct(ai, p, script, mine) {
  const messages = [{
    role: "user",
    content: `Narration (${p.duration.toFixed(1)} seconds):\n${script}\n\n${castText()}\n\nWhen each word starts, in seconds:\n${p.timings.map(([w, t]) => `${w} ${t}`).join(" | ")}`,
  }];
  let plan = null, left = [], usable = false;
  for (let round = 0; round < MAX_ROUNDS; round++) {
    step("plan", round ? `Arreglando detalles (vuelta ${round + 1} de ${MAX_ROUNDS})` : "La IA decide quién aparece, dónde y qué hace. Es la parte que más piensa.");
    veil("Preparando las escenas", "", 0.06 + round * 0.01);
    const { content, text } = await ask(ai, config.prompts.plan, messages, "medium", (all) => {
      if (mine !== run) return;
      const n = (all.match(/"text"\s*:/g) || []).length;
      if (n) $("veil-small").textContent = n === 1 ? "1 escena" : `${n} escenas`;
    });
    if (mine !== run) throw new Stop();
    messages.push({ role: "assistant", content }); // unchanged: Claude's thinking must travel back as it came
    let problems;
    try {
      plan = merge(plan, readJson(text));
    } catch (e) {
      problems = ["your reply was not valid JSON: " + String(e.message).slice(0, 200)];
    }
    if (!problems) {
      step("check", "Buscando caras tapadas, choques y tomas lentas.");
      const sent = await api(`projects/${p.id}/plan`, { plan });
      if (sent.state) {
        const checked = await waitWhile(p.id, ["checking"], mine);
        problems = checked.problems;
        usable = checked.state === "checked";
        if (!problems.length) return;
      } else {
        problems = sent.problems;
        usable = false;
      }
    }
    left = problems;
    messages.push({ role: "user", content: `Problems found (${problems.length}):\n${problems.map((x) => "- " + x).join("\n")}\n\nFix them all.` });
  }
  if (!usable) {
    console.warn("staging problems left", left);
    throw new Tell("La IA no logró preparar todas las escenas. Haz el guion más simple o prueba con un modelo más grande.");
  }
}

function readJson(text) {
  const a = text.indexOf("{"), b = text.lastIndexOf("}");
  if (a < 0 || b < a) throw new Error("no JSON object found");
  return JSON.parse(text.slice(a, b + 1));
}

function merge(plan, got) {
  if (Array.isArray(got.beats)) return { cast: got.cast || plan?.cast || {}, beats: got.beats };
  if (!plan) throw new Error('the first reply needs "beats" as a list');
  const beats = [...plan.beats];
  for (const [k, beat] of Object.entries(got.beats || {})) {
    if (!(Number(k) in beats)) throw new Error(`there is no beat ${k}; to add or remove beats send the whole plan`);
    beats[Number(k)] = beat;
  }
  return { cast: { ...plan.cast, ...got.cast }, beats };
}

async function follow(id, mine) {
  const began = Date.now();
  let from = null;
  const p = await waitWhile(id, ["queued", "drawing"], mine, (x) => {
    if (x.state === "queued") {
      step("draw", "Puedes cerrar esta página: tu video sigue en la fila y lo encontrarás en “Mis videos”.");
      veil("En la fila", x.ahead ? (x.ahead === 1 ? "Hay 1 video antes que el tuyo" : `Hay ${x.ahead} videos antes que el tuyo`) : "Eres el siguiente", 0.1);
    } else if (x.state === "drawing") {
      from ??= { t: Date.now(), p: x.progress };
      const gone = x.progress - from.p, mins = gone > 0.08 ? Math.ceil(((Date.now() - from.t) / gone) * (1 - x.progress) / 60000) : 0;
      step("draw", "Puedes cerrar esta página: el dibujo sigue y lo encontrarás en “Mis videos”.");
      veil(`Dibujando: ${Math.round(x.progress * 100)} %`, x.progress >= 0.92 ? "Juntando imagen y sonido" : mins ? `Faltan unos ${mins} min` : "", 0.1 + x.progress * 0.9);
    }
  });
  finish(p, Date.now() - began > 4000);
}

function finish(p, sound) {
  $("done-title").textContent = p.title;
  $("download").href = `${home}/api/projects/${p.id}/video?download=1`;
  $("upgrade").hidden = p.quality === "final";
  show("done");
  playMine(p.id);
  if (p.error) say("error", p.error + " Te dejo la versión que ya tenías.");
  else if (sound) document.title = "¡Listo! " + p.title;
}

async function resume(p) {
  const mine = ++run;
  abort?.abort();
  project = p;
  say("error", "");
  if (p.state === "done") return finish(p);
  $("making-title").textContent = p.title;
  show("making");
  try { await follow(p.id, mine); } catch (e) { trouble(e, mine, "idea-form"); }
}

function trouble(e, mine, view) {
  if (e instanceof Stop || mine !== run) return;
  show(view);
  if (badKey(e)) openKey(explain(e));
  else say("error", explain(e));
}

// ---------------------------------------------------------------- buttons

$("idea-form").onsubmit = (ev) => { ev.preventDefault(); writeScript("mine"); };
$("invent").onclick = () => writeScript("new");
$("another").onclick = () => writeScript(last);
$("script-form").onsubmit = makeVideo;
$("script").oninput = count;
$("own-script").onclick = async () => { say("error", ""); if (!await settle()) return; $("another").hidden = true; show("script-form"); count(); $("script").focus(); };
$("back").onclick = () => { run++; abort?.abort(); busy(false); say("error", ""); show("idea-form"); };
$("cancel").onclick = async () => {
  run++;
  abort?.abort();
  const p = project;
  show("script-form");
  if (p) await api(`projects/${p.id}/cancel`, {}).catch(() => {});
  listMine();
};
$("again").onclick = () => { document.title = "Crear video | TownClips"; run++; show("idea-form"); $("idea").focus(); };
$("upgrade").onclick = async () => {
  const mine = ++run, id = project.id;
  say("error", "");
  try {
    await api(`projects/${id}/render`, { quality: "final" });
    $("making-title").textContent = project.title;
    show("making");
    await follow(id, mine);
  } catch (e) { trouble(e, mine, "done"); }
};

// On townclips.github.io there is only this page; the videos are made on a computer whose address changes.
async function findServer() {
  if (!location.hostname.endsWith(".github.io")) return;
  const r = await fetch("/server.json?t=" + Date.now(), { cache: "no-store" }).catch(() => null);
  const at = r?.ok ? (await r.json().catch(() => ({}))).address : "";
  if (!/^https:\/\/[a-z0-9-]+\.trycloudflare\.com$/.test(at || "")) throw new Tell("TownClips está apagado ahora mismo. Vuelve más tarde.");
  home = at;
}

async function begin() {
  try {
    providers = await (await fetch("/static/providers.json?v=36a67d2e8a")).json();
    $("provider").replaceChildren(...providers.map((p) => new Option(p.name, p.id)));
    showKeyState();
    await findServer();
    config = await api("config");
  } catch (e) {
    return say("error", explain(e));
  }
  const local = (navigator.languages || []).find((l) => /^es-(MX|AR|ES|CO)$/i.test(l));
  for (const [id, name] of Object.entries(config.voices)) {
    const o = new Option(name, id);
    o.selected = !!local && id.startsWith(local.slice(0, 5));
    $("voice").add(o);
  }
  if (local) $("voice").value = Object.keys(config.voices).find((v) => v.toLowerCase().startsWith(local.toLowerCase()));
  const first = ["red", "mia", "kai", "nora", "theo", "zoe"].filter((n) => config.cast.includes(n));
  const all = [...first, ...config.cast.filter((c) => !first.includes(c))];
  people.hero.fill(all, first[0], config.skins);
  people.friend.fill(all, first[1], config.skins);
  $("keep").textContent = config.keep_hours >= 48 ? `${Math.round(config.keep_hours / 24)} días` : `${config.keep_hours} horas`;
  $("screen").dataset.what = "sample";
  listMine();
}
begin();
