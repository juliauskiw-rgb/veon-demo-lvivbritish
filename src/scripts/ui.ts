// Small progressive enhancements. Without JS every block is readable and every contact works.

// Mobile menu (native popover): close after choosing an anchor.
const menu = document.getElementById("mobile-menu");
menu?.querySelectorAll<HTMLAnchorElement>("[data-close-menu]").forEach((a) => {
  a.addEventListener("click", () => {
    if (menu && "hidePopover" in menu) (menu as HTMLElement & { hidePopover: () => void }).hidePopover();
  });
});

// Mobile call bar (R-307): slides in once the first screen is scrolled past.
const bar = document.querySelector<HTMLElement>(".call-bar");
const hero = document.getElementById("hero");
if (bar && hero && "IntersectionObserver" in window) {
  new IntersectionObserver(([entry]) => {
    const shown = !entry.isIntersecting && entry.boundingClientRect.top < 0;
    bar.classList.toggle("is-shown", shown);
    bar.toggleAttribute("inert", !shown);
  }).observe(hero);
  bar.setAttribute("inert", "");
}

// Programs (motion #2): stage switch, sliding marker, cross-fading panel.
document.querySelectorAll<HTMLElement>("[data-stages]").forEach((root) => {
  const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-stage-btn]"));
  const panels = Array.from(root.querySelectorAll<HTMLElement>("[data-stage-panel]"));
  const select = (id: string): void => {
    buttons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.stageBtn === id)));
    panels.forEach((p) => {
      const on = p.dataset.stagePanel === id;
      p.hidden = !on;
      p.classList.toggle("is-in", false);
      if (on) requestAnimationFrame(() => p.classList.add("is-in"));
    });
    root.dataset.active = id;
  };
  buttons.forEach((b) => b.addEventListener("click", () => select(b.dataset.stageBtn ?? "")));
  root.classList.add("is-enhanced");
  select(root.dataset.active ?? buttons[0]?.dataset.stageBtn ?? "");
});

// Logistics (motion #3): hovering, focusing or pressing a village highlights its route.
document.querySelectorAll<HTMLElement>("[data-routes]").forEach((root) => {
  const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-route-btn]"));
  const lines = Array.from(root.querySelectorAll<SVGElement>("[data-route]"));
  let pinned: string | null = null;
  const show = (id: string | null): void => {
    root.classList.toggle("has-active", id !== null);
    lines.forEach((l) => l.classList.toggle("is-on", l.dataset.route === id));
    buttons.forEach((b) => b.classList.toggle("is-on", b.dataset.routeBtn === id));
  };
  buttons.forEach((b) => {
    const id = b.dataset.routeBtn ?? null;
    b.addEventListener("pointerenter", () => show(id));
    b.addEventListener("pointerleave", () => show(pinned));
    b.addEventListener("focus", () => show(id));
    b.addEventListener("blur", () => show(pinned));
    b.addEventListener("click", () => {
      pinned = pinned === id ? null : id;
      buttons.forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.routeBtn === pinned)));
      show(pinned ?? id);
    });
  });
});
