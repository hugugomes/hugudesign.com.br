/**
 * Interações da home v2. Tudo respeita prefers-reduced-motion e nada roda em
 * loop sem botão de pausa: a faixa curva tem pausa e para fora da tela.
 */
import { proximityWeights, railIndex } from "../lib/home-motion";
import { wavePath } from "../lib/wave";

const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const hover = matchMedia("(hover: hover)").matches;
const pad = (n: number) => String(n).padStart(2, "0");

/** Agrupa atualizações de ponteiro em um quadro. */
function onFrame<T extends Event>(fn: (e: T) => void): (e: T) => void {
  let queued: T | null = null;
  return (e) => {
    const first = queued === null;
    queued = e;
    if (!first) return;
    requestAnimationFrame(() => {
      const event = queued;
      queued = null;
      if (event) fn(event);
    });
  };
}

/* 1 · Hero: lente de retícula no retrato e a parede que desliza com o cursor. */
const hero = document.querySelector<HTMLElement>("[data-hero]");
const lens = document.querySelector<HTMLElement>("[data-lens]");
if (hero && lens && hover) {
  lens.addEventListener(
    "pointermove",
    onFrame<PointerEvent>((e) => {
      const r = lens.getBoundingClientRect();
      lens.style.setProperty("--mx", `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
      lens.style.setProperty("--my", `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
    }),
  );
  if (!still) {
    hero.addEventListener(
      "pointermove",
      onFrame<PointerEvent>((e) => {
        hero.style.setProperty("--hx", ((e.clientX / innerWidth - 0.5) * 2).toFixed(3));
      }),
    );
  }
}

/* 2 · Faixa curva: o texto corre pela onda; pausa no botão e fora da tela. */
const strip = document.querySelector<HTMLElement>("[data-strip]");
const svg = strip?.querySelector<SVGSVGElement>("[data-strip-svg]");
const path = strip?.querySelector<SVGPathElement>("[data-strip-path]");
const guide = strip?.querySelector<SVGPathElement>("[data-strip-guide]");
const textPath = strip?.querySelector<SVGTextPathElement>("[data-strip-text]");
const stripBtn = strip?.querySelector<HTMLButtonElement>("[data-strip-toggle]");
if (strip && svg && path && guide && textPath) {
  const layout = () => {
    const w = Math.max(strip.clientWidth, 320);
    const h = svg.clientHeight || 220;
    svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
    path.setAttribute("d", wavePath(w, h));
    guide.setAttribute("d", wavePath(w, h, 6));
  };
  layout();
  addEventListener("resize", onFrame(layout));

  let paused = still;
  let visible = false;
  let offset = 0;
  let last = 0;
  // Uma volta = o comprimento de uma repetição do texto (são 6 no total).
  const unit = () => (textPath.getComputedTextLength?.() ?? 0) / 6;
  const tick = (now: number) => {
    if (paused || !visible) return;
    const dt = last ? Math.min(now - last, 64) : 16;
    last = now;
    const u = unit();
    offset = u > 0 ? (offset + dt * 0.055) % u : 0;
    textPath.setAttribute("startOffset", String(-offset));
    requestAnimationFrame(tick);
  };
  const start = () => {
    last = 0;
    requestAnimationFrame(tick);
  };
  new IntersectionObserver(([entry]) => {
    visible = !!entry?.isIntersecting;
    if (visible) start();
  }).observe(strip);
  stripBtn?.addEventListener("click", () => {
    paused = !paused;
    stripBtn.setAttribute("aria-pressed", String(paused));
    if (!paused) start();
  });
}

/* 5 · Título que ganha peso perto do cursor. */
const prox = document.querySelector<HTMLElement>("[data-prox]");
if (prox && hover && !still) {
  const letters = [...prox.querySelectorAll<HTMLElement>(".pl")];
  const apply = (center: number | null) => {
    for (const [i, el] of letters.entries()) {
      const w = proximityWeights(center, i);
      el.style.setProperty("--w", String(w.wght));
      el.style.setProperty("--d", String(w.wdth));
      el.classList.toggle("on", w.active);
    }
  };
  prox.addEventListener("pointerover", (e) => {
    const el = (e.target as Element).closest<HTMLElement>(".pl");
    if (el) apply(Number(el.dataset.i));
  });
  prox.addEventListener("pointerleave", () => apply(null));
}

/* 6 · Carrosséis: a capa abre o trilho; contador e barra seguem a rolagem. */
const covers = [...document.querySelectorAll<HTMLButtonElement>("[data-rail-open]")];
const closeAll = () => {
  for (const c of covers) {
    c.setAttribute("aria-expanded", "false");
    const panel = document.getElementById(c.getAttribute("aria-controls") ?? "");
    if (panel) panel.hidden = true;
  }
};
for (const cover of covers) {
  const panel = document.getElementById(cover.getAttribute("aria-controls") ?? "");
  const rail = panel?.querySelector<HTMLElement>("[data-rail]");
  const bar = panel?.querySelector<HTMLElement>("[data-rail-bar]");
  const count = panel?.querySelector<HTMLElement>("[data-rail-count]");
  if (!panel || !rail) continue;
  const total = Number(rail.dataset.total) || 1;

  cover.addEventListener("click", () => {
    const open = cover.getAttribute("aria-expanded") === "true";
    closeAll();
    if (open) return;
    cover.setAttribute("aria-expanded", "true");
    panel.hidden = false;
    rail.scrollLeft = 0;
    panel.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "nearest" });
    rail.focus({ preventScroll: true });
  });
  rail.addEventListener(
    "scroll",
    onFrame(() => {
      const first = rail.firstElementChild as HTMLElement | null;
      const i = railIndex(rail.scrollLeft, first?.offsetWidth ?? 340, 16, total);
      if (count) count.textContent = `${pad(i + 1)} / ${pad(total)}`;
      if (bar) bar.style.transform = `scaleX(${((i + 1) / total).toFixed(3)})`;
    }),
  );
  const close = () => {
    closeAll();
    cover.focus();
  };
  panel.querySelector("[data-rail-close]")?.addEventListener("click", close);
  panel.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });
}

/* 8 · Parede de cobertura: botão de pausa e parada automática fora da tela. */
const drift = document.querySelector<HTMLElement>("[data-drift]");
const driftBtn = document.querySelector<HTMLButtonElement>("[data-drift-toggle]");
if (drift) {
  let userPaused = false;
  let visible = false;
  const sync = () => drift.classList.toggle("is-paused", userPaused || !visible);
  new IntersectionObserver(([entry]) => {
    visible = !!entry?.isIntersecting;
    sync();
  }).observe(drift);
  driftBtn?.addEventListener("click", () => {
    userPaused = !userPaused;
    driftBtn.setAttribute("aria-pressed", String(userPaused));
    sync();
  });
}

/* 9 · Cinza que ganha cor sob o cursor. */
if (hover) {
  for (const box of document.querySelectorAll<HTMLElement>("[data-chroma]")) {
    box.addEventListener(
      "pointermove",
      onFrame<PointerEvent>((e) => {
        const r = box.getBoundingClientRect();
        box.style.setProperty("--x", `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
        box.style.setProperty("--y", `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
      }),
    );
  }
}

/* Mascote HG: olha para o cursor e abre um balão com dois atalhos. */
const botBtn = document.querySelector<HTMLButtonElement>("[data-bot-toggle]");
const pop = document.querySelector<HTMLElement>("[data-bot-pop]");
const cube = document.querySelector<HTMLElement>("[data-bot-cube]");
const eyes = document.querySelector<SVGGElement>("[data-bot-eyes]");
if (botBtn && pop) {
  const set = (open: boolean) => {
    pop.hidden = !open;
    botBtn.setAttribute("aria-expanded", String(open));
  };
  botBtn.addEventListener("click", () => set(pop.hidden));
  pop.querySelector("[data-bot-close]")?.addEventListener("click", () => set(false));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !pop.hidden) {
      set(false);
      botBtn.focus();
    }
  });
}
if (cube && eyes && hover && !still) {
  const clamp = (v: number, a: number) => Math.max(-a, Math.min(a, v));
  addEventListener(
    "pointermove",
    onFrame<PointerEvent>((e) => {
      const dx = e.clientX - (innerWidth - 58);
      const dy = e.clientY - (innerHeight - 58);
      cube.style.setProperty("--ry", `${clamp(dx / 14, 38).toFixed(1)}deg`);
      cube.style.setProperty("--rx", `${clamp(-dy / 14, 32).toFixed(1)}deg`);
      eyes.style.setProperty("--ex", clamp(dx / 260, 1.1).toFixed(2));
      eyes.style.setProperty("--ey", clamp(dy / 260, 1.1).toFixed(2));
    }),
  );
}
