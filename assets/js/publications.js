const filter = document.getElementById("paper-query");
const status = document.getElementById("filter-status");
const groups = document.querySelectorAll("#publications ol.bibliography");
document.getElementById("paper-filter").hidden = false;

function filterPapers() {
  const query = filter.value.trim().toLowerCase();
  let count = 0;
  for (const group of groups) {
    let visible = 0;
    for (const item of group.children) {
      item.hidden = !item.textContent.toLowerCase().includes(query);
      if (!item.hidden) visible += 1;
    }
    group.hidden = visible === 0;
    const heading = group.previousElementSibling;
    if (heading?.matches("h2, h3")) heading.hidden = group.hidden;
    count += visible;
  }
  status.textContent = query ? `${count} publication${count === 1 ? "" : "s"} found` : "";
}

function readFragment() {
  const fragment = decodeURIComponent(location.hash.slice(1));
  filter.value = document.getElementById(fragment) ? "" : fragment;
  filterPapers();
}

filter.addEventListener("input", filterPapers);
window.addEventListener("hashchange", readFragment);
readFragment();
