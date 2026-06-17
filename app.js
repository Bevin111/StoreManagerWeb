const tree = document.querySelector("#orgTree");
const tabButtons = document.querySelectorAll(".tab-button");

function setExpanded(node, expanded) {
  node.classList.toggle("is-expanded", expanded);
  node.classList.toggle("is-collapsed", !expanded);

  const toggle = node.querySelector(":scope > .tree-row > .toggle");
  const label = node.querySelector(":scope > .tree-row .node-label")?.textContent?.trim() || "";

  if (toggle && !toggle.classList.contains("toggle-spacer")) {
    toggle.setAttribute("aria-expanded", String(expanded));
    toggle.setAttribute("aria-label", `${expanded ? "收起" : "展开"} ${label}`);
  }
}

function selectNode(target) {
  tree.querySelectorAll(".select-box.is-selected").forEach((box) => {
    box.classList.remove("is-selected");
  });
  target.classList.add("is-selected");
}

tree.addEventListener("click", (event) => {
  const toggle = event.target.closest(".toggle:not(.toggle-spacer)");
  const selector = event.target.closest(".select-box");
  const label = event.target.closest(".node-label");

  if (toggle) {
    const node = toggle.closest("[data-node]");
    setExpanded(node, !node.classList.contains("is-expanded"));
    return;
  }

  if (selector) {
    selectNode(selector);
    return;
  }

  if (label) {
    const row = label.closest(".tree-row");
    const box = row.querySelector(".select-box");

    if (box) {
      selectNode(box);
    }
  }
});

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    tabButtons.forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");
  });
});
