const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
  sections.forEach((sec) => {
    const sectionTop = sec.getBoundingClientRect().top;
    if (sectionTop < window.innerHeight - 100) {
      sec.classList.add("show");
    }
  });
});
