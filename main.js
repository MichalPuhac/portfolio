// main.js
document.addEventListener("DOMContentLoaded", () => {
  // Jemný fade-in sekce Kontakt (spustí se jednou při přiscrollování)
  const kontaktSection = document.querySelector("#kontakt");
  if (kontaktSection) {
    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            kontaktSection.classList.add("is-visible");
            obs.unobserve(entry.target); // animace jen jednou
          }
        });
      },
      { threshold: 0.25 }
    );
    io.observe(kontaktSection);
  }

  // Plynulé scrollování na kotvy (např. #kontakt-nadpis)
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const id = link.getAttribute("href").slice(1);
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      history.pushState(null, "", `#${id}`);
    });
  });
});

// Parallax – úsporně a plynule
(function () {
  const front = document.querySelector(".hero__layer--front");
  const back = document.querySelector(".hero__layer--back");
  if (!front || !back) return;

  const speedFront = 0.2; // rychlejší vrstva
  const speedBack = 0.07; // pomalejší stín

  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY || window.pageYOffset;
      front.style.transform = `translateY(${y * speedFront}px)`;
      back.style.transform = `translateY(${y * speedBack}px)`;
      ticking = false;
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
})();
