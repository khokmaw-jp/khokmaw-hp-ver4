const header = document.querySelector("[data-header]");
const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".global-nav");

const closeMenu = () => {
  menuButton?.setAttribute("aria-expanded", "false");
  nav?.classList.remove("open");
  document.body.classList.remove("menu-open");
};

menuButton?.addEventListener("click", () => {
  const opening = menuButton.getAttribute("aria-expanded") !== "true";
  menuButton.setAttribute("aria-expanded", String(opening));
  nav.classList.toggle("open", opening);
  document.body.classList.toggle("menu-open", opening);
});

nav
  ?.querySelectorAll("a")
  .forEach((link) => link.addEventListener("click", closeMenu));
window.addEventListener(
  "scroll",
  () => header?.classList.toggle("scrolled", window.scrollY > 12),
  { passive: true },
);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 },
);
document
  .querySelectorAll(".reveal")
  .forEach((element) => observer.observe(element));

document.querySelectorAll("[data-subject]").forEach((link) => {
  link.addEventListener("click", () => {
    const select = document.querySelector("#subject");
    if (select) select.value = link.dataset.subject;
  });
});

document
  .querySelector("[data-contact-form]")
  ?.addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = `【Webサイトお問い合わせ】${form.get("subject")}`;
    const body = [
      `お名前：${form.get("name")}`,
      `会社名：${form.get("company") || "未入力"}`,
      `メールアドレス：${form.get("email")}`,
      `ご相談内容：${form.get("subject")}`,
      "",
      String(form.get("message")),
    ].join("\n");
    window.location.href = `mailto:info@khok-maw.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });

document.querySelector("[data-year]").textContent = new Date().getFullYear();
