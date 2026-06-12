const header = document.querySelector("[data-header]");
const nav = document.querySelector("[data-nav]");
const navToggle = document.querySelector("[data-nav-toggle]");
const revealItems = document.querySelectorAll(".reveal");
const faqItems = document.querySelectorAll(".faq-item");
const searchForm = document.querySelector("[data-search-form]");
const contactForm = document.querySelector("[data-contact-form]");

const setHeaderState = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 16);
};

setHeaderState();
window.addEventListener("scroll", setHeaderState, { passive: true });

navToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("is-open");
  header.classList.toggle("is-open", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    header.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

revealItems.forEach((item) => revealObserver.observe(item));

faqItems.forEach((item, index) => {
  const button = item.querySelector("button");
  item.classList.toggle("is-open", index === 0);

  button.addEventListener("click", () => {
    const shouldOpen = !item.classList.contains("is-open");

    faqItems.forEach((faq) => {
      faq.classList.remove("is-open");
      faq.querySelector("button").setAttribute("aria-expanded", "false");
    });

    item.classList.toggle("is-open", shouldOpen);
    button.setAttribute("aria-expanded", String(shouldOpen));
  });
});

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(searchForm);
  const location = data.get("location");
  const budget = data.get("budget");
  const result = document.querySelector("[data-search-result]");

  result.textContent = `Thank you. An UrbanHomes advisor will prepare ${location} opportunities in the ${budget} range.`;
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const result = document.querySelector("[data-contact-result]");
  const formData = new FormData(contactForm);
  const name = String(formData.get("name") || "there").trim().split(" ")[0];

  result.textContent = `Thank you, ${name}. Your private inquiry has been received.`;
  contactForm.reset();
});
