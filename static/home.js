// The front page: three real videos take turns, and the headline says the rule of the one on screen.
const phone = document.getElementById("phone"), rule = document.getElementById("rule"), pause = document.getElementById("pause");
const videos = [...phone.querySelectorAll("video")], buttons = [...document.querySelectorAll(".rules button")];
const calm = matchMedia("(prefers-reduced-motion: reduce)");
let now = 0, playing = !calm.matches, seen = true;

function sync() {
  videos.forEach((v, i) => { if (i === now && playing && seen) v.play().catch(() => {}); else v.pause(); });
  pause.classList.toggle("stopped", !playing);
  pause.setAttribute("aria-label", playing ? "Pausar los ejemplos" : "Reproducir los ejemplos");
}

function go(i) {
  if (i === now) { videos[i].currentTime = 0; return sync(); }
  now = i;
  videos[i].currentTime = 0;
  videos.forEach((v, k) => v.classList.toggle("on", k === i));
  buttons.forEach((b, k) => b.setAttribute("aria-pressed", k === i));
  rule.classList.add("swap"); // fades out, the words change unseen, fades back in
  clearTimeout(go.t);
  go.t = setTimeout(() => { rule.textContent = videos[now].dataset.rule; rule.classList.remove("swap"); }, 160);
  sync();
}

videos.forEach((v, i) => { v.onended = () => { if (i === now) go((i + 1) % videos.length); }; });
buttons.forEach((b, i) => { b.onclick = () => { playing = true; go(i); }; });
pause.onclick = () => { playing = !playing; sync(); };
new IntersectionObserver(([e]) => { seen = e.isIntersecting; sync(); }).observe(phone);
document.addEventListener("visibilitychange", sync);

// The code on the ad: one click copies it.
const code = document.getElementById("code"), say = document.getElementById("code-say");
code.onclick = async () => {
  try { await navigator.clipboard.writeText("IAMCIROO"); say.textContent = "¡Copiado!"; } catch { say.textContent = "Cópialo tú"; }
  clearTimeout(code.t);
  code.t = setTimeout(() => { say.textContent = "Copiar"; }, 2000);
};
