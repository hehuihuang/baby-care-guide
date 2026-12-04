const stageNav = document.querySelector(".stage-nav");
const stageLinks = Array.from(stageNav.querySelectorAll("a"));
const stages = Array.from(document.querySelectorAll(".stage"));

function showStage(id) {
  for (const stage of stages) {
    stage.hidden = stage.id !== id;
  }
  for (const link of stageLinks) {
    if (link.hash === "#" + id) {
      link.setAttribute("aria-current", "true");
    } else {
      link.removeAttribute("aria-current");
    }
  }
}

function stageFromHash() {
  return stages.find((stage) => "#" + stage.id === window.location.hash);
}

showStage(stageFromHash()?.id ?? stages[0].id);

stageNav.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
    return;
  }

  event.preventDefault();
  const id = link.hash.slice(1);
  if (window.location.hash !== link.hash) {
    window.history.pushState(null, "", link.hash);
  }
  showStage(id);
  document.getElementById(id).querySelector("h3").focus({ preventScroll: true });
  stageNav.scrollIntoView({ block: "start" });
});

window.addEventListener("hashchange", () => {
  const stage = stageFromHash();
  if (stage) {
    showStage(stage.id);
    stage.scrollIntoView({ block: "start" });
  }
});
