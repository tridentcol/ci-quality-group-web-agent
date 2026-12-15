/**
 * Sistema de movimiento del sitio, sobre la API vanilla de `motion` (sin React),
 * el mismo enfoque de la landing de Cercanto (ADR-0039 de ese repo).
 *
 *  [data-reveal]          entra al aparecer (up|left|right|zoom|fade|wipe) — CSS en motion.css
 *  [data-stagger]         sus hijos entran escalonados (listas reales)
 *  [data-split]           título que sube palabra por palabra
 *  [data-count]           cifra que cuenta hasta su valor (data-prefix / data-suffix)
 *  [data-parallax]        desplazamiento suave ligado al scroll
 *  [data-hscroll]         sección anclada: el scroll vertical mueve las slides en horizontal
 *  [data-cycle]           «El ciclo»: el camión avanza por la vía con el scroll (momento principal)
 *  [data-carousel]        carrusel horizontal (botones, puntos, teclado, swipe)
 *  [data-pause-offscreen] pausa sus bucles CSS cuando no se ve
 *  [data-scroll-text]     párrafo que se enciende palabra por palabra con el scroll
 *  [data-scroll-x]        deriva horizontal ligada al scroll (px de recorrido total)
 *  [data-scroll-out]      contenido del hero que sube y se desvanece al salir
 *  [data-scroll-rotate]   giro ligado al scroll (grados de recorrido total)
 *
 * Contenido visible por defecto: los estados ocultos solo aplican con `html.js`
 * (BaseLayout) y hay red de seguridad si este módulo no arranca.
 */
import { animate, inView, scroll } from 'motion';

/** Curva única del sitio: desaceleración exponencial (impeccable / landing de Cercanto). */
export const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const root = document.documentElement;
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const $$ = <T extends Element = HTMLElement>(sel: string, ctx: ParentNode = document) =>
  Array.from(ctx.querySelectorAll<T>(sel));

/* ---------------- Split de palabras ---------------- */
function splitWords(el: HTMLElement) {
  let i = 0;
  const walk = (node: Node) => {
    Array.from(node.childNodes).forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        (child.textContent ?? '').split(/(\s+)/).forEach((p) => {
          if (!p) return;
          if (/^\s+$/.test(p)) return frag.appendChild(document.createTextNode(p));
          const outer = document.createElement('span');
          outer.className = 'w';
          const inner = document.createElement('span');
          inner.className = 'w__i';
          inner.style.setProperty('--i', String(i++));
          inner.textContent = p;
          outer.appendChild(inner);
          frag.appendChild(outer);
        });
        child.replaceWith(frag);
      } else if (child.nodeType === Node.ELEMENT_NODE) {
        walk(child);
      }
    });
  };
  walk(el);
  el.classList.add('is-split');
}

/* ---------------- Cifras ---------------- */
const fmt = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

function setupCounter(el: HTMLElement) {
  const target = Number(el.dataset.count);
  const prefix = el.dataset.prefix ?? '';
  const suffix = el.dataset.suffix ?? '';
  const paint = (v: number) => (el.textContent = `${prefix}${fmt(v)}${suffix}`);
  // Lectores de pantalla oyen el valor final, nunca la cuenta.
  el.setAttribute('aria-label', `${prefix}${fmt(target)}${suffix}`);
  if (reduce) return paint(target);
  paint(0);
  inView(
    el,
    () => {
      animate(0, target, {
        // data-count-delay: espera a que la cifra termine de aparecer antes de contar.
        delay: Number(el.dataset.countDelay ?? 0),
        duration: Number(el.dataset.duration ?? 2.2),
        // Curva más suave que EASE: el conteo se ve de principio a fin, sin saltos.
        ease: [0.33, 1, 0.68, 1],
        onUpdate: paint,
        onComplete: () => paint(target),
      });
    },
    { amount: 0.6 },
  );
}

/* ---------------- Entradas al aparecer ---------------- */
function setupReveal() {
  $$('[data-split]').forEach(splitWords);
  $$('[data-stagger]').forEach((g) =>
    Array.from(g.children).forEach((c, i) => (c as HTMLElement).style.setProperty('--i', String(i))),
  );
  $$('[data-count]').forEach(setupCounter);

  const targets = $$('[data-reveal], [data-stagger], [data-split]');
  if (reduce) return targets.forEach((t) => t.classList.add('is-in'));
  targets.forEach((t) =>
    inView(t, () => void t.classList.add('is-in'), { amount: 0.15, margin: '0px 0px -6% 0px' }),
  );
}

/* ---------------- Bucles fuera de pantalla ---------------- */
function setupOffscreenPause() {
  $$('[data-pause-offscreen]').forEach((el) => {
    el.classList.add('is-offscreen');
    inView(el, () => {
      el.classList.remove('is-offscreen');
      return () => el.classList.add('is-offscreen');
    });
  });
}

/* ---------------- Barra de progreso ---------------- */
function setupProgress() {
  const bar = document.querySelector<HTMLElement>('.ci-progress');
  if (!bar || reduce) return;
  scroll((p: number) => bar.style.setProperty('--sp', p.toFixed(4)));
}

/* ---------------- Parallax ---------------- */
function setupParallax() {
  if (reduce) return;
  $$('[data-parallax]').forEach((el) => {
    const host = el.parentElement ?? el;
    const f = Number(el.dataset.parallax || 0.25);
    scroll(
      (p: number) => {
        el.style.translate = `0 ${(p * host.offsetHeight * f).toFixed(1)}px`;
      },
      { target: host, offset: ['start start', 'end start'] },
    );
  });
}

/* ---------------- Efectos ligados al scroll ---------------- */
/** Envuelve cada palabra en <span class="sw"> (sin máscara, para iluminarlas una a una). */
function wrapWordsPlain(el: HTMLElement) {
  const words: HTMLElement[] = [];
  const walk = (node: Node) => {
    Array.from(node.childNodes).forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        (child.textContent ?? '').split(/(\s+)/).forEach((p) => {
          if (!p) return;
          if (/^\s+$/.test(p)) return frag.appendChild(document.createTextNode(p));
          const w = document.createElement('span');
          w.className = 'sw';
          w.textContent = p;
          words.push(w);
          frag.appendChild(w);
        });
        child.replaceWith(frag);
      } else if (child.nodeType === Node.ELEMENT_NODE) {
        walk(child);
      }
    });
  };
  walk(el);
  return words;
}

function setupScrollEffects() {
  if (reduce) return;

  // Texto que se enciende: de tenue a pleno mientras el párrafo cruza la pantalla.
  $$('[data-scroll-text]').forEach((el) => {
    const words = wrapWordsPlain(el);
    el.classList.add('is-scroll-text');
    let lit = -1;
    scroll(
      (p: number) => {
        const n = Math.round(p * words.length);
        if (n === lit) return;
        lit = n;
        words.forEach((w, i) => w.classList.toggle('is-lit', i < n));
      },
      { target: el, offset: ['start 88%', 'end 58%'] },
    );
  });

  // Deriva horizontal: de -v a +v mientras el elemento atraviesa la pantalla.
  $$('[data-scroll-x]').forEach((el) => {
    const v = Number(el.dataset.scrollX || 60);
    scroll(
      (p: number) => {
        el.style.translate = `${((p - 0.5) * 2 * v).toFixed(1)}px 0`;
      },
      { target: el, offset: ['start end', 'end start'] },
    );
  });

  // Salida del hero: el contenido sube y se desvanece a medida que la sección se va.
  $$('[data-scroll-out]').forEach((el) => {
    const host = el.closest('section') ?? el;
    scroll(
      (p: number) => {
        el.style.translate = `0 ${(-p * 110).toFixed(1)}px`;
        el.style.opacity = (1 - Math.min(1, p * 1.25)).toFixed(3);
      },
      { target: host, offset: ['start start', 'end start'] },
    );
  });

  // Giro ligado al scroll (decorativo).
  $$('[data-scroll-rotate]').forEach((el) => {
    const deg = Number(el.dataset.scrollRotate || 90);
    scroll(
      (p: number) => {
        el.style.rotate = `${(p * deg).toFixed(1)}deg`;
      },
      { target: el.closest('section') ?? el, offset: ['start end', 'end start'] },
    );
  });
}

/* ---------------- Slides ancladas (scroll vertical → horizontal) ---------------- */
/** Px de scroll vertical por px de avance horizontal (<1: cada slide pide un tramo corto). */
const HS_SPEED = 0.7;
const desktop = window.matchMedia('(min-width: 901px)');

function setupHScroll(sec: HTMLElement) {
  const viewport = sec.querySelector<HTMLElement>('[data-hs-viewport]')!;
  const track = sec.querySelector<HTMLElement>('[data-hs-track]')!;
  let dist = 0;
  let stop: VoidFunction | undefined;

  const measure = () => {
    stop?.();
    stop = undefined;
    if (reduce || !desktop.matches) {
      sec.classList.remove('is-pinned');
      sec.style.height = '';
      track.style.transform = '';
      return;
    }
    sec.classList.add('is-pinned');
    dist = Math.max(0, track.scrollWidth - viewport.clientWidth);
    sec.style.height = `${window.innerHeight + dist * HS_SPEED}px`;
    stop = scroll(
      (p: number) => {
        track.style.transform = `translate3d(${(-p * dist).toFixed(1)}px,0,0)`;
        sec.style.setProperty('--p', p.toFixed(4));
      },
      { target: sec, offset: ['start start', 'end end'] },
    );
  };
  return measure;
}

/* ---------------- El ciclo (momento principal) ---------------- */
function setupCycle(sec: HTMLElement) {
  const road = sec.querySelector<HTMLElement>('[data-cy-road]')!;
  const truck = sec.querySelector<HTMLElement>('[data-cy-truck]')!;
  const panels = $$('[data-cy-panel]', sec);
  const stations = $$('[data-cy-station]', sec);
  const last = panels.length - 1;
  let current = -1;
  let dist = 0;
  let stop: VoidFunction | undefined;

  const setStep = (i: number) => {
    if (i === current) return;
    current = i;
    panels.forEach((p, k) => p.classList.toggle('is-active', k === i));
    stations.forEach((s, k) => s.classList.toggle('is-reached', k <= i));
  };

  const measure = () => {
    stop?.();
    stop = undefined;
    if (reduce) {
      sec.classList.remove('is-pinned');
      stations.forEach((s) => s.classList.add('is-reached'));
      return;
    }
    sec.classList.add('is-pinned');
    dist = Math.max(0, road.clientWidth - truck.offsetWidth);
    stop = scroll(
      (raw: number) => {
        // Margen al inicio y al final para leer el primer y el último paso con calma.
        const p = clamp((raw - 0.06) / 0.86);
        truck.style.transform = `translate3d(${(p * dist).toFixed(1)}px,0,0)`;
        sec.style.setProperty('--p', p.toFixed(4));
        sec.style.setProperty('--rot', `${(p * dist * 1.6).toFixed(0)}deg`);
        setStep(Math.min(last, Math.round(p * last)));
      },
      { target: sec, offset: ['start start', 'end end'] },
    );
  };
  setStep(0);
  return measure;
}

/* ---------------- Carrusel ---------------- */
function setupCarousel(car: HTMLElement) {
  const track = car.querySelector<HTMLElement>('[data-car-track]')!;
  const slides = $$('[data-car-slide]', car);
  const prev = car.querySelector<HTMLButtonElement>('[data-car-prev]');
  const next = car.querySelector<HTMLButtonElement>('[data-car-next]');
  const dots = $$<HTMLButtonElement>('[data-car-dot]', car);
  const counter = car.querySelector<HTMLElement>('[data-car-current]');
  let active = 0;

  const go = (i: number) => {
    const s = slides[clamp(i, 0, slides.length - 1)];
    track.scrollTo({ left: s.offsetLeft - track.offsetLeft, behavior: reduce ? 'auto' : 'smooth' });
  };
  const setActive = (i: number) => {
    active = i;
    slides.forEach((s, k) => s.classList.toggle('is-active', k === i));
    dots.forEach((d, k) => d.setAttribute('aria-current', k === i ? 'true' : 'false'));
    if (counter) counter.textContent = String(i + 1).padStart(2, '0');
    if (prev) prev.disabled = i === 0;
    if (next) next.disabled = i === slides.length - 1;
  };

  prev?.addEventListener('click', () => go(active - 1));
  next?.addEventListener('click', () => go(active + 1));
  dots.forEach((d, k) => d.addEventListener('click', () => go(k)));
  car.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') go(active + 1);
    if (e.key === 'ArrowLeft') go(active - 1);
  });
  // Devolver una función mantiene la vigilancia: sin ella, `inView` deja de observar la
  // slide la primera vez que sale y, al volver atrás, nunca se reactivaba (quedaba tenue).
  slides.forEach((s, k) =>
    inView(
      s,
      () => {
        setActive(k);
        return () => {};
      },
      { root: track, amount: 0.6 },
    ),
  );
  setActive(0);
}

/* ---------------- Arranque ---------------- */
function init() {
  setupReveal();
  setupOffscreenPause();
  setupProgress();
  setupParallax();
  setupScrollEffects();
  $$('[data-carousel]').forEach(setupCarousel);

  const measures = [...$$('[data-hscroll]').map(setupHScroll), ...$$('[data-cycle]').map(setupCycle)];
  const remeasure = () => measures.forEach((m) => m());
  remeasure();

  let t: number | undefined;
  window.addEventListener('resize', () => {
    clearTimeout(t);
    t = window.setTimeout(remeasure, 150);
  });
  // Al llegar con un ancla (p. ej. /#clientes o #cotiza desde otra página), el navegador
  // salta antes de que las secciones ancladas fijen su alto: volver a llevar la vista al
  // destino cuando el alto ya es el definitivo (respeta scroll-margin-top del menú fijo).
  const realignHash = () => {
    if (!location.hash) return;
    const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    target?.scrollIntoView({ block: 'start', behavior: 'auto' });
  };
  realignHash();

  // Las imágenes cambian anchos y altos al cargar: medir de nuevo.
  window.addEventListener('load', () => {
    remeasure();
    realignHash();
  });

  root.classList.add('motion-ready');
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
