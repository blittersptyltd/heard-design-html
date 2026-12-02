const entries = Array.from(document.querySelectorAll(".entry"));
const navLinks = document.querySelectorAll(".rail a");
const themes = document.querySelector("#themes");

let current = entries[0];
function render() {
  current =
    entries.find((entry) => "#" + entry.id === location.hash) ||
    (location.hash === "#examples" ? current : entries[0]);
  const theme = themes.querySelector(":checked").value;
  document.body.dataset.theme = theme;
  for (const entry of entries) entry.hidden = entry !== current;
  for (const link of navLinks) {
    if (link.hash === "#" + current.id)
      link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
  const selected = current.querySelector(".variants :checked").value;
  for (const figure of current.querySelectorAll("figure")) {
    figure.hidden = figure.dataset.state !== selected;
    if (!figure.hidden) {
      const image = figure.querySelector("img");
      const src =
        "images/" + current.id + "-" + selected + "-" + theme + ".png";
      if (image.getAttribute("src") !== src) image.src = src;
    }
  }
}

themes.hidden = false;
for (const variants of document.querySelectorAll(".variants"))
  variants.hidden = false;
document.addEventListener("change", render);
window.addEventListener("hashchange", render);
render();
