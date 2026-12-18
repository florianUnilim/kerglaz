// Ker Glaz – petits comportements de la page

document.addEventListener("DOMContentLoaded", () => {
  // Menu mobile
  const burger = document.querySelector(".burger");
  const menu = document.querySelector(".menu");
  if (burger && menu) {
    burger.addEventListener("click", () => {
      const open = menu.classList.toggle("open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
    menu.querySelectorAll("a").forEach((link) =>
      link.addEventListener("click", () => {
        menu.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
      })
    );
  }

  // Visionneuse pour la galerie de la maison
  const lightbox = document.querySelector(".lightbox");
  const lightboxImg = lightbox ? lightbox.querySelector("img") : null;
  const close = () => lightbox.classList.remove("open");

  document.querySelectorAll(".gallery img").forEach((img) => {
    img.addEventListener("click", () => {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightbox.classList.add("open");
    });
  });

  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target !== lightboxImg) close();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") close();
    });
  }

  // Année automatique dans le pied de page
  const year = document.querySelector("#annee");
  if (year) year.textContent = new Date().getFullYear();
});
