// React ref shared by the sections, including rows mounted after data loads.
let observer: IntersectionObserver | undefined;

export function reveal(element: HTMLElement | null) {
  if (!element || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  observer ??= new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      target.setAttribute("data-reveal", "visible");
      observer?.unobserve(target);
    }
  }, { rootMargin: "0px 0px -24px" });

  element.dataset.reveal = "pending";
  observer.observe(element);
  return () => {
    observer?.unobserve(element);
    delete element.dataset.reveal;
  };
}
