// Filter buttons above the laptop and phone lists.
// Delegated from document: view transitions replace the page body, so listeners on the bar itself are lost.
document.addEventListener("click", (event) => {
  const button = (event.target as Element).closest<HTMLButtonElement>(".fil");
  const bar = button?.closest(".filter-bar");
  if (!button || !bar) return;

  bar.querySelectorAll(".fil").forEach((b) => b.classList.toggle("active", b === button));

  const filter = button.dataset.filter ?? "all";
  bar.nextElementSibling?.querySelectorAll<HTMLElement>("[data-tags]").forEach((card) => {
    const tags = card.dataset.tags?.split(" ") ?? [];
    card.classList.toggle("is-hidden", filter !== "all" && !tags.includes(filter));
  });
});
