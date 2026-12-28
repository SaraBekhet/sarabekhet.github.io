document.addEventListener("DOMContentLoaded", function () {
  // Navbar scroll effect
  const navbar = document.querySelector(".navbar");

  if (navbar) {
    window.addEventListener("scroll", function () {
      navbar.classList.toggle("navbar-scrolled", window.scrollY > 50);
    });
  }

  // Mobile navbar navigation
  const navLinks = document.querySelectorAll(".nav-link");
  const navbarCollapse = document.querySelector(".navbar-collapse");
  const navbarToggler = document.querySelector(".navbar-toggler");

  // Handle Contact navigation
  const contactLink = document.querySelector('.nav-link[href="#contact"]');
  const contactSection = document.getElementById("contact");

  if (contactLink && contactSection) {
    contactLink.addEventListener("click", function (event) {
      event.preventDefault();

      function scrollToContact() {
        const alignContact = (behavior = "smooth") => {
          const navbarHeight = navbar
            ? navbar.getBoundingClientRect().height
            : 0;

          const targetPosition =
            contactSection.getBoundingClientRect().top +
            window.scrollY -
            navbarHeight -
            45;

          window.scrollTo({
            top: targetPosition,
            behavior,
          });
        };

        alignContact("smooth");

        // Re-align after the initial layout has settled
        window.setTimeout(() => {
          alignContact("instant");
        }, 800);

        history.replaceState(null, "", "#contact");
      }

      if (
        navbarCollapse &&
        navbarCollapse.classList.contains("show") &&
        typeof bootstrap !== "undefined"
      ) {
        navbarCollapse.addEventListener("hidden.bs.collapse", scrollToContact, {
          once: true,
        });

        bootstrap.Collapse.getOrCreateInstance(navbarCollapse).hide();
      } else {
        scrollToContact();
      }
    });
  }

  // Close mobile menu for all other navigation links
  navLinks.forEach((link) => {
    if (link.getAttribute("href") === "#contact") return;

    link.addEventListener("click", () => {
      if (
        navbarCollapse &&
        navbarCollapse.classList.contains("show") &&
        typeof bootstrap !== "undefined"
      ) {
        bootstrap.Collapse.getOrCreateInstance(navbarCollapse).hide();
      }
    });
  });

  // Navbar accessibility
  if (navbarToggler && navbarCollapse) {
    navbarCollapse.addEventListener("shown.bs.collapse", () => {
      navbarToggler.setAttribute("aria-expanded", "true");
    });

    navbarCollapse.addEventListener("hidden.bs.collapse", () => {
      navbarToggler.setAttribute("aria-expanded", "false");
    });
  }

  // Typing effect
  const typingText = document.querySelector(".typing-text");

  if (typingText) {
    const roles = ["Frontend Web Developer", "Web Designer", "Freelancer"];

    let roleIndex = 0;
    let characterIndex = 0;
    let isDeleting = false;

    function typeRole() {
      const currentRole = roles[roleIndex];

      if (isDeleting) {
        characterIndex--;
      } else {
        characterIndex++;
      }

      typingText.textContent = currentRole.substring(0, characterIndex);

      let delay = isDeleting ? 50 : 100;

      if (!isDeleting && characterIndex === currentRole.length) {
        delay = 1800;
        isDeleting = true;
      } else if (isDeleting && characterIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        delay = 400;
      }

      setTimeout(typeRole, delay);
    }

    typeRole();
  }

  // Active navigation
  const sections = document.querySelectorAll("main section[id]");

  if (sections.length > 0) {
    function updateActiveNavigation() {
      const scrollPosition = window.scrollY + 150;
      let currentSection = "";

      sections.forEach((section) => {
        if (scrollPosition >= section.offsetTop) {
          currentSection = section.id;
        }
      });

      navLinks.forEach((link) => {
        const targetId = link.getAttribute("href");

        link.classList.remove("active");
        link.removeAttribute("aria-current");

        if (
          currentSection &&
          (targetId === `#${currentSection}` ||
            (currentSection === "home" && targetId === "#main-content"))
        ) {
          link.classList.add("active");
          link.setAttribute("aria-current", "true");
        }
      });
    }

    window.addEventListener("scroll", updateActiveNavigation, {
      passive: true,
    });

    updateActiveNavigation();
  }
  /* Pause non-essential animations when the page is hidden */
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      document.documentElement.classList.add("page-hidden");
    } else {
      document.documentElement.classList.remove("page-hidden");
    }
  });
});
