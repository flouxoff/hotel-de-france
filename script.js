/**
 * HÔTEL DE FRANCE - AIX-EN-PROVENCE
 * JavaScript - Site Vitrine & Réservation
 */

// ========================================
// CONFIGURATION
// ========================================

const CONFIG = {
  prices: {
    charme: 180,
    prestige: 280,
    suite: 450,
  },
  options: {
    aucune: 0,
    petit_dej: 25,
    demi_pension: 65,
    all_inclusive: 95,
  },
  optionNames: {
    aucune: "Standard",
    petit_dej: "Petit-déjeuner",
    demi_pension: "Demi-pension",
    all_inclusive: "All Inclusive",
  },
};

// ========================================
// DOM ELEMENTS
// ========================================

document.addEventListener("DOMContentLoaded", () => {
  initHeader();
  initMobileMenu();
  initSmoothScroll();
  initAnimations();
  initReservationForm();
  setMinDate();
});

// Header scroll effect
function initHeader() {
  const header = document.getElementById("header");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 100) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });
}

// Mobile Menu
function initMobileMenu() {
  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      nav.classList.toggle("active");
      menuToggle.classList.toggle("active");
    });

    // Close menu when clicking on a link
    const navLinks = nav.querySelectorAll(".nav-link");
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("active");
        menuToggle.classList.remove("active");
      });
    });

    // Close menu when clicking outside
    document.addEventListener("click", (e) => {
      if (!nav.contains(e.target) && !menuToggle.contains(e.target)) {
        nav.classList.remove("active");
        menuToggle.classList.remove("active");
      }
    });
  }
}

// Smooth Scroll
function initSmoothScroll() {
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = link.getAttribute("href");

      if (targetId === "#") return;

      const target = document.querySelector(targetId);

      if (target) {
        const headerHeight = document.querySelector(".header").offsetHeight;
        const targetPosition =
          target.getBoundingClientRect().top +
          window.pageYOffset -
          headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        });
      }
    });
  });
}

// Scroll Animations
function initAnimations() {
  const fadeElements = document.querySelectorAll(
    ".chambre-card, .spa-card, .equipement-item",
  );

  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add("fade-in");
          entry.target.classList.add("visible");
        }, index * 100);
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  fadeElements.forEach((el) => {
    el.classList.add("fade-in");
    observer.observe(el);
  });
}

// ========================================
// RÉSERVATION SYSTEM
// ========================================

function setMinDate() {
  const arriveeInput = document.getElementById("arrivee");
  const departInput = document.getElementById("depart");

  if (arriveeInput && departInput) {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const formatDate = (date) => {
      return date.toISOString().split("T")[0];
    };

    arriveeInput.min = formatDate(today);
    departInput.min = formatDate(tomorrow);

    arriveeInput.addEventListener("change", () => {
      const arriveeDate = new Date(arriveeInput.value);
      const departDate = new Date(arriveeDate);
      departDate.setDate(departDate.getDate() + 1);
      departInput.min = formatDate(departDate);

      if (new Date(departInput.value) <= arriveeDate) {
        departInput.value = formatDate(departDate);
      }

      calculateTotal();
    });

    departInput.addEventListener("change", calculateTotal);
  }
}

function initReservationForm() {
  const form = document.getElementById("reservationForm");
  const chambreSelect = document.getElementById("chambre");
  const personnesSelect = document.getElementById("personnes");
  const optionInputs = document.querySelectorAll('input[name="option"]');

  if (chambreSelect) {
    chambreSelect.addEventListener("change", calculateTotal);
  }

  if (personnesSelect) {
    personnesSelect.addEventListener("change", calculateTotal);
  }

  optionInputs.forEach((input) => {
    input.addEventListener("change", calculateTotal);
  });

  if (form) {
    form.addEventListener("submit", handleReservation);
  }
}

function calculateTotal() {
  const chambreSelect = document.getElementById("chambre");
  const personnesSelect = document.getElementById("personnes");
  const optionInputs = document.querySelectorAll(
    'input[name="option"]:checked',
  );
  const arriveeInput = document.getElementById("arrivee");
  const departInput = document.getElementById("depart");
  const totalElement = document.getElementById("totalPrice");

  if (!chambreSelect || !personnesSelect || !totalElement) return;

  const selectedOption = chambreSelect.querySelector("option:checked");
  const chambrePrice = selectedOption
    ? parseInt(selectedOption.dataset.price) || 0
    : 0;
  const nbPersonnes = parseInt(personnesSelect.value) || 1;

  let optionPrice = 0;
  optionInputs.forEach((input) => {
    optionPrice = CONFIG.options[input.value] || 0;
  });

  let nbNuits = 1;
  if (arriveeInput && departInput && arriveeInput.value && departInput.value) {
    const arrivee = new Date(arriveeInput.value);
    const depart = new Date(departInput.value);
    const diffTime = depart - arrivee;
    nbNuits = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;
  }

  const totalChambre = chambrePrice * nbNuits;
  const totalOption = optionPrice * nbPersonnes * nbNuits;
  const total = totalChambre + totalOption;

  totalElement.textContent = total + "€";

  return {
    chambre: selectedOption ? selectedOption.text : "",
    chambrePrice,
    nbPersonnes,
    optionPrice,
    optionName:
      optionInputs.length > 0
        ? CONFIG.optionNames[optionInputs[0].value]
        : "Standard",
    nbNuits,
    total,
  };
}

function handleReservation(e) {
  e.preventDefault();

  const nom = document.getElementById("nom").value;
  const email = document.getElementById("email").value;
  const telephone = document.getElementById("telephone").value;
  const arrivee = document.getElementById("arrivee").value;
  const depart = document.getElementById("depart").value;
  const chambreSelect = document.getElementById("chambre");
  const personnes = document.getElementById("personnes").value;
  const selectedOption = document.querySelector('input[name="option"]:checked');

  const pricing = calculateTotal();

  // Format dates
  const formatDateDisplay = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("fr-FR", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  // Create modal content
  const modalDetails = document.getElementById("modalDetails");
  if (modalDetails) {
    modalDetails.innerHTML = `
            <p><strong>Nom:</strong> ${nom}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Téléphone:</strong> ${telephone}</p>
            <p><strong>Dates:</strong> Du ${formatDateDisplay(arrivee)} au ${formatDateDisplay(depart)}</p>
            <p><strong>Chambre:</strong> ${chambreSelect.options[chambreSelect.selectedIndex].text}</p>
            <p><strong>Personnes:</strong> ${personnes}</p>
            <p><strong>Option:</strong> ${CONFIG.optionNames[selectedOption.value]}</p>
            <p><strong>Total:</strong> ${pricing.total}€</p>
        `;
  }

  // Show modal
  const modal = document.getElementById("confirmationModal");
  if (modal) {
    modal.classList.add("active");

    // Prevent body scroll
    document.body.style.overflow = "hidden";
  }

  // Reset form
  document.getElementById("reservationForm").reset();
  document.getElementById("totalPrice").textContent = "0€";
}

function closeModal() {
  const modal = document.getElementById("confirmationModal");
  if (modal) {
    modal.classList.remove("active");
    document.body.style.overflow = "";
  }
}

// Close modal on outside click
document.addEventListener("click", (e) => {
  const modal = document.getElementById("confirmationModal");
  if (modal && e.target === modal) {
    closeModal();
  }
});

// Close modal on Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal();
  }
});

// ========================================
// SÉLECTION CHAMBRE (from cards)
// ========================================

function selectChambre(type, price) {
  const chambreSelect = document.getElementById("chambre");
  const reservationSection = document.getElementById("reservation");

  if (chambreSelect) {
    // Find the option with the matching value
    const options = chambreSelect.options;
    for (let i = 0; i < options.length; i++) {
      if (options[i].value === type) {
        chambreSelect.selectedIndex = i;
        break;
      }
    }

    // Calculate total
    calculateTotal();

    // Scroll to reservation section
    if (reservationSection) {
      const headerHeight = document.querySelector(".header").offsetHeight;
      const targetPosition =
        reservationSection.getBoundingClientRect().top +
        window.pageYOffset -
        headerHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });
    }
  }
}

// ========================================
// PARALLAX EFFECT (Optional enhancement)
// ========================================

window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset;
  const heroBackground = document.querySelector(".hero-background img");

  if (heroBackground) {
    heroBackground.style.transform = `translateY(${scrolled * 0.3}px)`;
  }
});

// ========================================
// IMAGE LAZY LOADING
// ========================================

if ("IntersectionObserver" in window) {
  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;
        if (img.dataset.src) {
          img.src = img.dataset.src;
          img.removeAttribute("data-src");
        }
        imageObserver.unobserve(img);
      }
    });
  });

  document.querySelectorAll("img[data-src]").forEach((img) => {
    imageObserver.observe(img);
  });
}

// ========================================
// FORM VALIDATION ENHANCEMENT
// ========================================

const inputs = document.querySelectorAll(
  "#reservationForm input, #reservationForm select, #reservationForm textarea",
);

inputs.forEach((input) => {
  input.addEventListener("invalid", (e) => {
    e.preventDefault();
    input.style.borderColor = "#e74c3c";
  });

  input.addEventListener("input", () => {
    input.style.borderColor = "";
  });
});

// ========================================
// NEWSLETTER FORM
// ========================================

const newsletterForms = document.querySelectorAll(".newsletter-form");

newsletterForms.forEach((form) => {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const emailInput = form.querySelector('input[type="email"]');

    if (emailInput && emailInput.value) {
      // Simulate subscription
      const button = form.querySelector("button");
      const originalContent = button.innerHTML;

      button.innerHTML = '<i class="fas fa-check"></i>';
      button.style.background = "#27ae60";

      emailInput.value = "";

      setTimeout(() => {
        button.innerHTML = originalContent;
        button.style.background = "";
      }, 3000);
    }
  });
});

// ========================================
// COOKIE CONSENT (Optional)
// ========================================

function initCookieConsent() {
  const consentKey = "hotelFranceConsent";
  const hasConsent = localStorage.getItem(consentKey);

  if (!hasConsent) {
    // Could implement a cookie consent banner here
    // For now, we'll just set a default consent
    localStorage.setItem(consentKey, "true");
  }
}

initCookieConsent();

// ========================================
// PERFORMANCE: PRELOAD CRITICAL RESOURCES
// ========================================

function preloadCriticalResources() {
  // Preload hero image
  const heroImg = new Image();
  heroImg.src =
    "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&q=80";
}

preloadCriticalResources();
