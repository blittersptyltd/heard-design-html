const links = Array.from(document.querySelectorAll(".rail a"));
const sections = links.map((link) => document.querySelector(link.hash));

function indicateSection() {
  const current =
    sections.findLast((section) => section.getBoundingClientRect().top <= 36) ||
    sections[0];
  for (const link of links) {
    if (link.hash === "#" + current.id)
      link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}

let pending = false;
function scheduleUpdate() {
  if (pending) return;
  pending = true;
  requestAnimationFrame(() => {
    indicateSection();
    pending = false;
  });
}
window.addEventListener("scroll", scheduleUpdate, { passive: true });
window.addEventListener("resize", scheduleUpdate);
window.addEventListener("pageshow", scheduleUpdate);
indicateSection();
