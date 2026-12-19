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

  // Visionneuse pour la galerie de la maison (précédent / suivant + clavier)
  const lightbox = document.querySelector(".lightbox");
  const lightboxImg = lightbox ? lightbox.querySelector("img") : null;
  const closeBtn = lightbox ? lightbox.querySelector(".lightbox-close") : null;
  const prevBtn = lightbox ? lightbox.querySelector(".lightbox-prev") : null;
  const nextBtn = lightbox ? lightbox.querySelector(".lightbox-next") : null;
  const counterEl = lightbox ? lightbox.querySelector(".lightbox-counter") : null;
  const galleryImgs = Array.from(document.querySelectorAll(".gallery img"));

  let currentIndex = 0;

  const renderLightbox = (index) => {
    if (!lightbox || !lightboxImg || !galleryImgs.length) return;
    currentIndex = (index + galleryImgs.length) % galleryImgs.length;
    const img = galleryImgs[currentIndex];
    lightboxImg.src = img.currentSrc || img.src;
    lightboxImg.alt = img.alt || "";
    if (counterEl) {
      counterEl.textContent = `${currentIndex + 1} / ${galleryImgs.length}`;
    }
  };

  const openLightbox = (index) => {
    if (!lightbox) return;
    renderLightbox(index);
    lightbox.classList.add("open");
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove("open");
  };

  galleryImgs.forEach((img, index) => {
    img.addEventListener("click", () => openLightbox(index));
  });

  if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
  if (prevBtn) {
    prevBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      renderLightbox(currentIndex - 1);
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      renderLightbox(currentIndex + 1);
    });
  }

  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
      if (!lightbox.classList.contains("open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") renderLightbox(currentIndex - 1);
      if (e.key === "ArrowRight") renderLightbox(currentIndex + 1);
    });
  }

  // Carrousels des studios (Côté Golfe, Côté Océan…) : chaque .carousel est indépendant
  document.querySelectorAll(".carousel").forEach((carousel) => {
    const track = carousel.querySelector(".carousel-track");
    const slides = Array.from(carousel.querySelectorAll(".carousel-slide"));
    const prevButton = carousel.querySelector(".carousel-prev");
    const nextButton = carousel.querySelector(".carousel-next");
    const dotsContainer = carousel.querySelector(".carousel-dots");
    // La visionneuse est cherchée dans la même <section> que le carrousel
    const section = carousel.closest("section") || document;
    const lightbox = section.querySelector(".carousel-lightbox");
    const lightboxImage = lightbox ? lightbox.querySelector("img") : null;
    const lightboxCounter = lightbox ? lightbox.querySelector(".carousel-lightbox-counter") : null;
    let carouselIndex = 0;
    let autoplayId = null;
    let lightboxOpen = false;

    slides.forEach((_, index) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "carousel-dot";
      dot.setAttribute("aria-label", `Afficher la photo ${index + 1}`);
      dot.addEventListener("click", () => showSlide(index, true));
      dotsContainer.appendChild(dot);
    });

    const dots = Array.from(dotsContainer.querySelectorAll(".carousel-dot"));

    const showSlide = (index, resetAutoplay = false) => {
      carouselIndex = (index + slides.length) % slides.length;
      track.style.transform = `translateX(-${carouselIndex * 100}%)`;
      dots.forEach((dot, dotIndex) => dot.classList.toggle("active", dotIndex === carouselIndex));
      if (lightbox && lightbox.classList.contains("open")) renderLightbox(carouselIndex);
      if (resetAutoplay) restartAutoplay();
    };

    const renderLightbox = (index) => {
      carouselIndex = (index + slides.length) % slides.length;
      const image = slides[carouselIndex].querySelector("img");
      if (lightboxImage) {
        lightboxImage.src = image.currentSrc || image.src;
        lightboxImage.alt = image.alt || "";
      }
      if (lightboxCounter) lightboxCounter.textContent = `${carouselIndex + 1} / ${slides.length}`;
      track.style.transform = `translateX(-${carouselIndex * 100}%)`;
      dots.forEach((dot, dotIndex) => dot.classList.toggle("active", dotIndex === carouselIndex));
    };

    const openLightbox = (index) => {
      if (!lightbox) return;
      renderLightbox(index);
      lightboxOpen = true;
      lightbox.classList.add("open");
      stopAutoplay();
    };

    const closeLightbox = () => {
      if (!lightbox) return;
      lightbox.classList.remove("open");
      lightboxOpen = false;
      restartAutoplay();
    };

    const stopAutoplay = () => {
      if (autoplayId) window.clearInterval(autoplayId);
      autoplayId = null;
    };

    const restartAutoplay = () => {
      stopAutoplay();
      if (lightboxOpen) return;
      autoplayId = window.setInterval(() => showSlide(carouselIndex + 1), 4000);
    };

    prevButton.addEventListener("click", () => showSlide(carouselIndex - 1, true));
    nextButton.addEventListener("click", () => showSlide(carouselIndex + 1, true));
    slides.forEach((slide, index) => {
      slide.querySelector("img").addEventListener("click", () => openLightbox(index));
    });

    if (lightbox) {
      lightbox.querySelector(".carousel-lightbox-close").addEventListener("click", closeLightbox);
      lightbox.querySelector(".carousel-lightbox-prev").addEventListener("click", () => renderLightbox(carouselIndex - 1));
      lightbox.querySelector(".carousel-lightbox-next").addEventListener("click", () => renderLightbox(carouselIndex + 1));
      lightbox.addEventListener("click", (event) => {
        if (event.target === lightbox) closeLightbox();
      });
    }

    document.addEventListener("keydown", (event) => {
      if (!lightbox || !lightbox.classList.contains("open")) return;
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") renderLightbox(carouselIndex - 1);
      if (event.key === "ArrowRight") renderLightbox(carouselIndex + 1);
    });

    carousel.addEventListener("mouseenter", stopAutoplay);
    carousel.addEventListener("mouseleave", restartAutoplay);
    carousel.addEventListener("focusin", stopAutoplay);
    carousel.addEventListener("focusout", restartAutoplay);

    showSlide(0);
    restartAutoplay();
  });

  // Masquer la navbar au scroll vers le bas, l'afficher au scroll vers le haut
  const nav = document.querySelector(".nav");
  if (nav) {
    let lastScrollY = window.scrollY;
    const threshold = 80; // Ne se cache pas tout en haut de la page

    window.addEventListener(
      "scroll",
      () => {
        const currentScrollY = window.scrollY;
        const menuOpen = menu && menu.classList.contains("open");

        // On garde la nav visible si le menu mobile est ouvert ou en haut de page
        if (menuOpen || currentScrollY <= threshold) {
          nav.classList.remove("nav--hidden");
        } else if (currentScrollY > lastScrollY + 5) {
          // Scroll vers le bas -> on cache
          nav.classList.add("nav--hidden");
        } else if (currentScrollY < lastScrollY - 5) {
          // Scroll vers le haut -> on affiche
          nav.classList.remove("nav--hidden");
        }

        lastScrollY = currentScrollY;
      },
      { passive: true }
    );
  }

  // Année automatique dans le pied de page
  const year = document.querySelector("#annee");
  if (year) year.textContent = new Date().getFullYear();

  // Défilement ultra smooth sur les ancres et boutons [data-scroll-to]
  const HEADER_OFFSET = 80; // Ajuste selon la hauteur de ton header fixe
  const DURATION = 1600; // Durée en ms (monte à 2000-2400 pour encore plus lent)

  const easeInOutExpo = (t) =>
    t === 0
      ? 0
      : t === 1
      ? 1
      : t < 0.5
      ? Math.pow(2, 20 * t - 10) / 2
      : (2 - Math.pow(2, -20 * t + 10)) / 2;

  let scrollAnimationId = null;

  const smoothScrollTo = (targetEl) => {
    if (!targetEl) return;
    if (scrollAnimationId) cancelAnimationFrame(scrollAnimationId);

    const startY = window.scrollY || window.pageYOffset;
    const targetY =
      targetEl.getBoundingClientRect().top + startY - HEADER_OFFSET;
    const distance = targetY - startY;
    const startTime = performance.now();

    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / DURATION, 1);
      const eased = easeInOutExpo(progress);

      window.scrollTo(0, startY + distance * eased);

      if (progress < 1) {
        scrollAnimationId = requestAnimationFrame(step);
      } else {
        scrollAnimationId = null;
      }
    };

    scrollAnimationId = requestAnimationFrame(step);
  };

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest('a[href^="#"], [data-scroll-to]');
    if (!trigger) return;

    const selector = trigger.hasAttribute("data-scroll-to")
      ? trigger.getAttribute("data-scroll-to")
      : trigger.getAttribute("href");

    if (!selector || selector === "#") return;

    const target = document.querySelector(selector);
    if (!target) return;

    e.preventDefault();
    smoothScrollTo(target);
    if (trigger.tagName === "A") {
      history.pushState(null, "", selector);
    }
  });
});