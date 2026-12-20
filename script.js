const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((element) => {
  revealObserver.observe(element);
});

document.querySelector(".copy-button").addEventListener("click", async (event) => {
  const button = event.currentTarget;
  const label = button.querySelector(".copy-label");
  try {
    await navigator.clipboard.writeText(button.dataset.email);
    label.textContent = "Copied";
    setTimeout(() => { label.textContent = "Copy email"; }, 1800);
  } catch {
    window.location.href = `mailto:${button.dataset.email}`;
  }
});

document.getElementById("year").textContent = new Date().getFullYear();
