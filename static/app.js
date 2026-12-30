// The page. The AI is called from here with the visitor's own key, and the video is made here too (motor/estudio.js).
import Anthropic from "/static/vendor/anthropic.js?v=3461a43450";
import * as other from "/static/other_ai.js?v=3461a43450";
import * as estudio from "/static/motor/estudio.js?v=3461a43450";

const $ = (id) => document.getElementById(id);
const PRICE = { // dollars per million tokens: input, output, cache read, cache write
  "claude-opus-5-6": [4, 20, 0.2, 5],
  "claude-sonnet-5-6": [2, 10, 0.1, 2.5],
};
const WORDS_PER_SECOND = 3.3; // measured with the Spanish voices
const MAX_ROUNDS = 6;

let config = null;
let home = ""; // where the voice comes from: this same address, or the one in motor/ajustes.json
let made = null; // the video in hand: id, title, plan, voice, and the file when it is drawn
let drawing = false;
let run = 0; // goes up when the visitor cancels or starts over: older work stops
let spent = 0;
let abort = null;

const Stop = estudio.Parado; // the visitor cancelled
const Tell = estudio.Falla; // the message is for the visitor

// ---------------------------------------------------------------- keys: kept in this browser, or only in this tab if the visitor prefers

const secret = {
  get: (k) => sessionStorage.getItem(k) || localStorage.getItem(k) || "",
  set(k, v, remember) {
    sessionStorage.removeItem(k);
    localStorage.removeItem(k);
    if (v) (remember ? localStorage : sessionStorage).setItem(k, v);
  },
  remembered: (k) => !sessionStorage.getItem(k), // what its box shows: yes, unless they said no
};

let providers = [];
const CLAUDE_MODELS = [["claude-opus-5-6", "Opus 5.6, mejores historias"], ["claude-sonnet-5-6", "Sonnet 5.6, cuesta la mitad"]];

const store = {
  get provider() { return providers.find((p) => p.id === localStorage.getItem("provider")) || providers[0]; },
  key: (id) => secret.get("key-" + id),
  setKey: (id, v, remember) => secret.set("key-" + id, v, remember),
  model: (id) => localStorage.getItem("model-" + id) || "",
};

// the AI in use: who, key and model. Taken once per job, so changing the key window half way does no harm
function currentAi() {
  const p = store.provider;
  const key = p && store.key(p.id), model = p && store.model(p.id);
  return key && model ? { ...p, key, model } : null;
}

const claude = (key) => new Anthropic({ apiKey: key, dangerouslyAllowBrowser: true });
// the key or the model is the problem: the window where both are chosen opens
const badKey = (e) => e instanceof Anthropic.AuthenticationError || e instanceof Anthropic.PermissionDeniedError || e instanceof Anthropic.NotFoundError
  || (e instanceof other.AiError && ["key", "model", "plan", "limit", "long"].includes(e.kind));

function explain(e) {
  if (e instanceof Tell) return e.message;
  if (e instanceof other.AiError) return other.TEXT[e.kind].replace("%", e.who);
  if (e instanceof Anthropic.AuthenticationError) return "Anthropic no acepta esa clave. Revisa que esté completa.";
  if (e instanceof Anthropic.PermissionDeniedError) return "Tu clave no tiene permiso para usar este modelo.";
  if (e instanceof Anthropic.NotFoundError) return "Tu cuenta no puede usar este modelo. Elige el otro.";
  if (e instanceof Anthropic.RateLimitError) return "Tu cuenta llegó a su límite por ahora. Espera un minuto y prueba otra vez.";
  if (e instanceof Anthropic.BadRequestError && /credit balance/i.test(e.message)) return "Tu cuenta de Anthropic no tiene saldo. Añade crédito y prueba otra vez.";
  if (e instanceof Anthropic.APIConnectionError) return "No pude conectar con Claude. Revisa tu internet.";
  if (e instanceof Anthropic.APIError && e.status >= 500) return "Claude está muy ocupado. Prueba otra vez en un momento.";
  if (e instanceof Anthropic.APIError) return `Claude no aceptó el pedido (${e.status ?? "sin código"}). Prueba otra vez.`;
  console.error(e);
  return "Algo salió mal. Prueba otra vez.";
}

const chosen = () => providers.find((p) => p.id === $("provider").value);

let looking = 0; // goes up when the key or the company changes: an older list of models is not shown

function fillModels(list, now, good = []) {
  const all = list.map(([id, name]) => new Option(name, id)), group = (label, some) => {
    const g = document.createElement("optgroup");
    g.label = label;
    g.append(...some);
    return some.length ? [g] : [];
  };
  $("model").replaceChildren(...(good.length ? [...group("Recomendados", good.map((id) => new Option(id, id))), ...group("Todos los demás", all.filter((o) => !good.includes(o.value)))] : all));
  if (list.some(([id]) => id === now)) $("model").value = now;
  $("model-box").hidden = !list.length;
}

function showProvider() {
  const p = chosen(), isClaude = p.id === "anthropic";
  looking++;
  $("key").value = store.key(p.id);
  $("key-keep").checked = secret.remembered("key-" + p.id);
  $("key-link").href = p.keys;
  $("key-link").textContent = new URL(p.keys).hostname;
  $("key-goes").textContent = p.name.replace(/ \(muchas.*/, "");
  $("model-hint").hidden = isClaude;
  fillModels(isClaude ? CLAUDE_MODELS : [], store.model(p.id));
  $("key").dataset.listed = "";
  $("key-save").disabled = false;
  saveLabel();
  say("key-error", "");
  if (!isClaude && $("key").value) look(); // a key saved before: its whole list, so the model can be changed
}

// this key's own list of models
async function look() {
  const p = chosen(), key = $("key").value.trim(), mine = ++looking;
  $("key-save").disabled = true;
  $("key-save").textContent = "Buscando modelos…";
  try {
    const ids = await other.models(p, key);
    if (mine !== looking) return;
    fillModels(ids.map((id) => [id, id]), store.model(p.id), other.best(p, ids));
    $("key").dataset.listed = key;
  } catch (e) {
    if (mine === looking) say("key-error", explain(e));
  }
  if (mine !== looking) return;
  $("key-save").disabled = false;
  saveLabel();
}

function openKey(message = "") {
  if (!providers.length) return;
  $("provider").value = store.provider.id;
  showProvider();
  if (!$("key-dialog").open) $("key-dialog").showModal();
  say("key-error", message); // once open, so it scrolls into view
}

function showKeyState() {
  $("open-key").textContent = currentAi() ? "Mi clave" : "Poner mi clave";
}

function saveLabel() { // the other companies need two presses: see the models, then save
  const key = $("key").value.trim();
  $("key-save").textContent = chosen().id === "anthropic" || (key && key === $("key").dataset.listed) ? "Guardar" : "Ver modelos";
}

$("key").oninput = () => {
  looking++;
  $("key-save").disabled = false;
  if (chosen().id !== "anthropic") $("model-box").hidden = $("key").value.trim() !== $("key").dataset.listed; // another key, another list
  saveLabel();
};
$("open-key").onclick = () => openKey();
$("provider").onchange = showProvider;
$("key-close").onclick = () => $("key-dialog").close();
$("key-forget").onclick = () => { store.setKey(chosen().id, ""); $("key").value = ""; showKeyState(); $("key-dialog").close(); };
$("key-form").onsubmit = async (ev) => {
  ev.preventDefault();
  const p = chosen(), key = $("key").value.trim(), isClaude = p.id === "anthropic";
  if (!key) return say("key-error", "Pega tu clave primero.");
  say("key-error", "");
  if (!isClaude && $("key").dataset.listed !== key) { // first press: see the models. Second press: save
    await look();
    if (!$("model-box").hidden) $("model").focus();
    return;
  }
  $("key-save").disabled = $("provider").disabled = true;
  try {
    if (isClaude) await claude(key).models.retrieve($("model").value); // free: checks the key and the model
    localStorage.setItem("provider", p.id);
    localStorage.setItem("model-" + p.id, $("model").value);
    store.setKey(p.id, key, $("key-keep").checked);
    showKeyState();
    $("key-dialog").close();
  } catch (e) {
    say("key-error", explain(e));
  } finally {
    $("key-save").disabled = $("provider").disabled = false;
  }
};

// ---------------------------------------------------------------- the voice: the visitor's own ElevenLabs account

const voiceKey = () => secret.get("key-voice");
const ownVoices = () => (location.hostname === "localhost" ? Object.entries(config.voices) : []); // on the owner's computer, web/server.py also has these
let said = null; // the last voice made: trying again with the same script does not spend credits twice

function fillVoices(list) {
  const now = $("voice").value || localStorage.getItem("voice"), group = (label, all) => {
    const g = document.createElement("optgroup");
    g.label = label;
    g.append(...all.map(([id, name]) => new Option(name, id)));
    return all.length ? [g] : [];
  };
  $("voice").replaceChildren(
    ...group("Gratis, en español", list.filter((v) => v.es).map((v) => ["el:" + v.id, v.nombre])),
    ...group("Gratis, de otros idiomas (también leen español)", list.filter((v) => !v.es).map((v) => ["el:" + v.id, v.nombre])),
    ...group("Solo en esta computadora", ownVoices()));
  if ([...$("voice").options].some((o) => o.value === now)) $("voice").value = now;
  $("voice").hidden = !$("voice").options.length;
  $("open-voice").textContent = voiceKey() ? "Mi clave de ElevenLabs" : "Conectar ElevenLabs";
}

function openVoice(message = "") {
  $("voice-key").value = voiceKey();
  $("voice-keep").checked = secret.remembered("key-voice");
  if (!$("voice-dialog").open) $("voice-dialog").showModal();
  say("voice-error", message);
}

async function makeVoice(script, signal) {
  const voice = $("voice").value, what = JSON.stringify([script, voice, seconds()]);
  if (said?.what === what) return said.got;
  const got = voice.startsWith("el:") ? await estudio.vozEleven(voiceKey(), voice.slice(3), script, seconds(), signal) : await estudio.voz(home, script, voice, seconds(), signal);
  said = { what, got };
  return got;
}

$("voice").onchange = () => localStorage.setItem("voice", $("voice").value);
$("open-voice").onclick = () => openVoice();
$("voice-close").onclick = () => $("voice-dialog").close();
$("voice-forget").onclick = () => { secret.set("key-voice", ""); fillVoices([]); $("voice-dialog").close(); };
$("voice-form").onsubmit = async (ev) => {
  ev.preventDefault();
  const key = $("voice-key").value.trim();
  if (!key) return say("voice-error", "Pega tu clave primero.");
  $("voice-save").disabled = true;
  say("voice-error", "");
  try {
    const list = await estudio.vocesEleven(key); // free: checks the key too
    secret.set("key-voice", key, $("voice-keep").checked);
    fillVoices(list);
    $("voice").selectedIndex = Math.max(0, [...$("voice").options].findIndex((o) => o.value === localStorage.getItem("voice") && o.value.startsWith("el:")));
    $("voice-dialog").close();
  } catch (e) {
    say("voice-error", explain(e));
  } finally {
    $("voice-save").disabled = false;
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

// ---------------------------------------------------------------- the screen

function say(id, text) {
  $(id).textContent = text || "";
  $(id).hidden = !text;
  if (text && id.endsWith("error")) $(id).scrollIntoView({ block: "nearest" });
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

let shown = ""; // the address of the video on screen
function playMine(v) {
  const s = $("screen");
  if (shown) URL.revokeObjectURL(shown);
  shown = URL.createObjectURL(v.blob);
  s.dataset.what = v.id;
  s.muted = s.loop = false;
  s.controls = true;
  s.src = shown;
}

async function listMine() {
  const all = await estudio.misVideos();
  $("mine").hidden = !all.length;
  $("mine-list").replaceChildren(...all.map((v) => {
    const li = document.createElement("li"), b = document.createElement("button"), s = document.createElement("span");
    b.type = "button"; b.className = "link"; b.textContent = v.title;
    b.onclick = () => { run++; abort?.abort(); say("error", ""); finish(made?.id === v.id ? made : v); };
    s.textContent = v.final ? "calidad completa" : "calidad rápida";
    li.append(b, s);
    return li;
  }));
}

// ---------------------------------------------------------------- who is in it: the hero and up to five more

const PLAIN = [["Leo", "red"], ["Mia", "mia"], ["Kai", "kai"], ["Nora", "nora"], ["Theo", "theo"], ["Zoe", "zoe"]]; // a name and a look for each place
const people = [person($("hero"), 0)]; // the first one is the hero

function person(box, place) {
  const role = "skin" + (place + 1), plain = PLAIN[place][0];
  box.append($("who").content.cloneNode(true));
  const at = (k) => box.querySelector(`[data-is=${k}]`);
  const me = { skin: null, bringing: null };
  const note = (text, bad) => { at("note").textContent = text; at("note").hidden = !text; at("note").classList.toggle("bad", !!bad); };
  at("name").placeholder = plain;

  function tile(value, src, label, checked) {
    const l = document.createElement("label"), i = document.createElement("input"), img = new Image(80, 80);
    i.type = "radio"; i.name = "who-" + role; i.value = value; i.checked = checked;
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
      const got = await estudio.skin(home, user);
      me.skin = { piel: got, user };
      box.querySelector(".own")?.remove();
      const l = tile(role, got.retrato, "Skin de " + got.nombre, true), pic = l.querySelector("img");
      pic.onerror = () => { pic.onerror = null; pic.src = "/static/motor/datos/caras/neutral.webp"; };
      l.className = "own";
      at("cast").prepend(l);
      at("cast").scrollTo({ left: 0 });
      if (!at("name").value.trim() || at("name").value === me.named) at("name").value = me.named = got.nombre.slice(0, 16); // a name they typed stays
      saveSetup();
      note(got.perdidas ? `Lista la skin de ${got.nombre}, pero no pude usar ${got.perdidas === 1 ? "una prenda" : got.perdidas + " prendas"}.` : `Lista la skin de ${got.nombre}.`);
      return true;
    } catch (e) {
      note(explain(e), true);
      return false;
    } finally {
      at("bring").disabled = false;
    }
  }
  const start = () => (me.bringing ??= bring().finally(() => { me.bringing = null; }));
  at("cast").onchange = () => { me.passed = at("user").value.trim(); note(""); }; // chose from the list instead
  at("bring").onclick = start;
  at("user").onkeydown = (ev) => { if (ev.key === "Enter") { ev.preventDefault(); start(); } };

  me.fill = (cast, skins) => {
    const first = PLAIN[place][1];
    at("roblox").hidden = at("bring").hidden = !skins;
    if (!skins) note("Muy pronto vas a poder usar tu skin de Roblox. Por ahora, elige un personaje.");
    at("cast").append(...cast.map((n) => tile(n, `/static/cast/${n}.webp`, n.replace("_", " "), n === first)));
  };
  me.save = () => {
    const user = at("user").value.trim(), own = user && user !== me.passed; // their skin, even if it is still on its way
    return { place, name: at("name").value.trim(), user, pick: own ? role : me.pick };
  };
  me.restore = (old) => {
    at("name").value = String(old.name || "").slice(0, 16);
    at("user").value = String(old.user || "").slice(0, 21);
    if (old.pick === role && at("user").value && !at("roblox").hidden) return start();
    const i = [...at("cast").querySelectorAll("input")].find((x) => x.value === old.pick);
    if (i) i.checked = true;
    me.passed = at("user").value.trim(); // they had chosen from the list
  };
  // a user name typed but not brought yet: bring it now, so nobody loses their skin by forgetting the button
  me.settle = async () => {
    const user = at("user").value.trim();
    return !user || user === me.skin?.user || user === me.passed || await start();
  };
  Object.defineProperties(me, {
    name: { get: () => at("name").value.replace(/[^\p{L}\p{N} _-]/gu, "").trim() || plain },
    pick: { get: () => at("cast").querySelector(":checked").value },
    role: { value: role },
    place: { value: place },
    box: { value: box },
  });
  return me;
}

const seconds = () => Number(document.querySelector("[name=seconds]:checked").value);

async function settle() {
  say("error", "");
  if (!(await Promise.all(people.map((p) => p.settle()))).every(Boolean)) return false;
  const names = people.map((p) => p.name.toLowerCase()), twice = people.find((p, i) => names.indexOf(names[i]) !== i);
  if (twice) say("error", `Hay dos personajes que se llaman ${twice.name}. Ponle otro nombre a uno.`);
  return !twice;
}

function castText() {
  const [hero, ...rest] = people;
  return `The hero and narrator "yo" is called ${hero.name} and is the character "${hero.pick}".`
    + (rest.length ? `\nThe hero's friends, all of them in the story:\n${rest.map((p) => `- ${p.name}: character "${p.pick}"`).join("\n")}` : "");
}

let everyone = null; // [looks to choose from, are Roblox skins available], once the settings are here

function addFriend(old) {
  const free = (i) => i in PLAIN && !people.some((p) => p.place === i), place = free(old?.place) ? old.place : PLAIN.findIndex((_, i) => free(i)), box = document.createElement("fieldset"), title = document.createElement("legend"), out = document.createElement("button");
  if (place < 0 || !everyone) return;
  box.className = "who";
  out.type = "button"; out.className = "link remove"; out.textContent = "Quitar";
  box.append(title);
  const p = person(box, place);
  box.append(out);
  out.onclick = () => { people.splice(people.indexOf(p), 1); box.remove(); countPeople(); saveSetup(); $("add-friend").focus(); };
  p.fill(...everyone);
  people.push(p);
  $("friends").append(box);
  countPeople();
  if (old) return p.restore(old);
  box.querySelector("input").focus();
  saveSetup();
}

// ---------------------------------------------------------------- what they chose last time

const CHOICES = ["seconds", "quality"];

function saveSetup() {
  if (!everyone || saveSetup.off) return;
  const setup = { people: people.map((p) => p.save()) };
  for (const n of CHOICES) setup[n] = document.querySelector(`[name=${n}]:checked`).value;
  localStorage.setItem("setup", JSON.stringify(setup));
}

function restoreSetup() {
  let old = null;
  try { old = JSON.parse(localStorage.getItem("setup")); } catch { /* not ours: start fresh */ }
  if (!old) return;
  saveSetup.off = true; // half restored is not worth saving
  try {
    for (const n of CHOICES) for (const i of document.querySelectorAll(`[name=${n}]`)) if (i.value === old[n]) i.checked = true;
    const [hero, ...rest] = Array.isArray(old.people) ? old.people.filter((p) => p && typeof p === "object") : [];
    if (hero) people[0].restore(hero);
    rest.slice(0, PLAIN.length - 1).forEach(addFriend);
  } finally { saveSetup.off = false; }
}


function countPeople() {
  people.slice(1).forEach((p, i) => {
    p.box.querySelector("legend").textContent = "Amigo " + (i + 1);
    p.box.querySelector(".remove").setAttribute("aria-label", "Quitar al amigo " + (i + 1));
  });
  $("add-friend").disabled = people.length === PLAIN.length;
  $("add-friend").textContent = people.length === PLAIN.length ? "Ya son 6, el máximo" : people.length > 1 ? "Agregar otro amigo" : "Agregar un amigo";
}

const skinsUsed = () => Object.fromEntries(people.filter((p) => p.pick === p.role).map((p) => [p.role, p.skin.piel]));

$("add-friend").onclick = () => addFriend();
for (const what of ["input", "change"]) for (const form of ["idea-form", "script-form"]) $(form).addEventListener(what, saveSetup); // "input" too: closing right after typing loses nothing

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
  if (!$("voice").value) return openVoice("Para grabar la voz, conecta tu cuenta de ElevenLabs.");
  const mine = ++run, skins = skinsUsed(), eleven = $("voice").value.startsWith("el:"), final = document.querySelector("[name=quality]:checked").value === "final";
  const go = () => { if (mine !== run) throw new Stop(); };
  $("making-title").textContent = $("title").value.trim() || "Tu video";
  show("making");
  step("voice");
  veil("Grabando la voz", "", 0.03);
  try {
    await estudio.puede(); // before spending anything on the AI
    const script = estudio.limpiaGuion($("script").value);
    abort = new AbortController();
    const { x, timings } = await makeVoice(script, abort.signal);
    go();
    const plan = await direct(ai, timings, script, skins, go);
    made = { id: crypto.randomUUID(), title: $("title").value.trim() || "En este pueblo", plan, timings, x, final, skins, eleven };
    await draw(made, go);
  } catch (e) {
    trouble(e, mine, "script-form");
  }
}

// The AI stages the script; the page checks it; the AI fixes what the check found.
async function direct(ai, timings, script, skins, go) {
  const messages = [{
    role: "user",
    content: `Narration (${timings.duration.toFixed(1)} seconds):\n${script}\n\n${castText()}\n\nWhen each word starts, in seconds:\n${timings.words.map((w, i) => `${w} ${timings.times[i][0].toFixed(1)}`).join(" | ")}`,
  }];
  let plan = null, left = [], good = null;
  for (let round = 0; round < MAX_ROUNDS; round++) {
    step("plan", round ? `Arreglando detalles (vuelta ${round + 1} de ${MAX_ROUNDS})` : "La IA decide quién aparece, dónde y qué hace. Es la parte que más piensa.");
    veil("Preparando las escenas", "", 0.06 + round * 0.01);
    const { content, text } = await ask(ai, config.prompts.plan, messages, "medium", (all) => {
      const n = (all.match(/"text"\s*:/g) || []).length;
      if (n) $("veil-small").textContent = n === 1 ? "1 escena" : `${n} escenas`;
    });
    go();
    messages.push({ role: "assistant", content }); // unchanged: Claude's thinking must travel back as it came
    try {
      plan = merge(plan, readJson(text));
      step("check", "Buscando caras tapadas, choques y tomas lentas.");
      const seen = await estudio.revisar(plan, script, timings, Object.keys(skins), go);
      left = seen.problemas;
      good = seen.sirve ? seen.plan : null;
      if (good && !left.length) return good;
    } catch (e) {
      if (e instanceof Stop) throw e;
      left = ["your reply was not valid JSON: " + String(e.message).slice(0, 200)];
    }
    messages.push({ role: "user", content: `Problems found (${left.length}):\n${left.map((x) => "- " + x).join("\n")}\n\nFix them all.` });
  }
  if (good) return good; // only small details left
  console.warn("staging problems left", left);
  throw new Tell("La IA no logró preparar todas las escenas. Haz el guion más simple o prueba con un modelo más grande.");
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

async function draw(v, go) {
  const began = Date.now();
  step("draw", "Se dibuja aquí, en tu navegador. Deja esta pestaña abierta hasta que termine.");
  veil("Dibujando: 0 %", "", 0.1);
  drawing = true;
  try {
    const blob = await estudio.dibujar(v, (part, text) => {
      const gone = Date.now() - began, left = part > 0.08 ? (gone / part) * (1 - part) / 1000 : 0;
      veil(`Dibujando: ${Math.round(part * 100)} %`, text || (left > 60 ? `Faltan unos ${Math.ceil(left / 60)} min` : left ? "Falta menos de un minuto" : ""), 0.1 + part * 0.9);
    }, go);
    go();
    v.blob = blob;
  } finally { drawing = false; }
  v.kept = await estudio.guardar({ id: v.id, title: v.title, final: v.final, eleven: v.eleven, blob: v.blob, cuando: Date.now() });
  finish(v);
  document.title = "¡Listo! " + v.title;
}

function finish(v) {
  $("done-title").textContent = v.title;
  $("upgrade").hidden = v.final || !v.plan; // the plan is only kept while the page is open
  $("keep").textContent = v.kept === false ? "Este navegador no lo pudo guardar: descárgalo antes de cerrar." : "También queda en “Mis videos” de este navegador, con los últimos 5.";
  $("credit").hidden = !v.eleven;
  playMine(v);
  $("download").href = shown;
  $("download").download = (v.title.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "") || "video") + ".mp4";
  show("done");
}

function trouble(e, mine, view) {
  if (e instanceof Stop || mine !== run) return;
  show(view);
  if (badKey(e)) openKey(explain(e));
  else if (e instanceof estudio.FallaClave) openVoice(explain(e));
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
$("cancel").onclick = () => { run++; abort?.abort(); show(made?.blob && drawing ? "done" : "script-form"); };
window.addEventListener("beforeunload", (ev) => { if (drawing) ev.preventDefault(); }); // closing now loses the video
$("again").onclick = () => { document.title = "Crear video | TownClips"; run++; show("idea-form"); $("idea").focus(); };
$("upgrade").onclick = async () => {
  const mine = ++run, better = { ...made, final: true };
  say("error", "");
  $("making-title").textContent = made.title;
  show("making");
  try {
    await draw(better, () => { if (mine !== run) throw new Stop(); });
    made = better;
  } catch (e) { trouble(e, mine, "done"); }
};

async function begin() {
  try {
    providers = await (await fetch("/static/providers.json?v=3461a43450")).json();
    $("provider").replaceChildren(...providers.map((p) => new Option(p.name, p.id)));
    showKeyState();
    config = await (await fetch("/static/motor/ajustes.json?v=3461a43450")).json();
    home = location.hostname === "localhost" ? "" : config.relevo; // on the owner's computer, web/server.py does that work
  } catch (e) {
    return say("error", explain(e));
  }
  const local = (navigator.languages || []).find((l) => /^es-(MX|AR|ES|CO)$/i.test(l));
  fillVoices([]);
  if (local && ownVoices().length) $("voice").value = Object.keys(config.voices).find((v) => v.toLowerCase().startsWith(local.toLowerCase()));
  if (voiceKey()) estudio.vocesEleven(voiceKey()).then(fillVoices, (e) => say("error", explain(e))); // connected on an earlier visit
  const first = ["red", "mia", "kai", "nora", "theo", "zoe"].filter((n) => config.cast.includes(n));
  const all = [...first, ...config.cast.filter((c) => !first.includes(c))];
  const skins = config.skins && (location.hostname === "localhost" || !!config.relevo); // on the internet they need our Worker
  everyone = [all, skins];
  people[0].fill(all, skins);
  restoreSetup();
  $("screen").dataset.what = "sample";
  listMine();
}
begin();
