const header = document.querySelector("[data-header]");
const revealItems = document.querySelectorAll(".reveal");
const staggerGroups = document.querySelectorAll(".menu-grid, .voice-grid, .feature-list");

document.body.classList.add("is-loaded");

staggerGroups.forEach((group) => {
  Array.from(group.children).forEach((item, index) => {
    item.style.setProperty("--item-index", index);
  });
});

const updateHeader = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 20);
};

const revealVisibleItems = () => {
  revealItems.forEach((item) => {
    const rect = item.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
      item.classList.add("is-visible");
    }
  });
};

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });
requestAnimationFrame(revealVisibleItems);
window.addEventListener("load", revealVisibleItems, { once: true });
setTimeout(revealVisibleItems, 250);

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}
