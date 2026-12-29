(function () {
  var root = document.documentElement;
  var themeToggle = document.getElementById("theme-toggle");
  var themeLabel = document.getElementById("theme-label");
  var themeMeta = document.getElementById("meta-theme-color");
  var themeShots = Array.prototype.slice.call(document.querySelectorAll(".theme-shot"));
  var copyEmailBtn = document.getElementById("copy-email-btn");
  var copyLive = document.getElementById("copy-live");
  var menuToggle = document.getElementById("menu-toggle");
  var mobileNav = document.getElementById("mobile-nav");
  var activeCoord = document.getElementById("active-coord");
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav-link[data-nav-sec]"));
  var coordSections = Array.prototype.slice.call(document.querySelectorAll("section[data-coord]"));

  function syncShots(theme) {
    themeShots.forEach(function (img) {
      var next = img.getAttribute(theme === "light" ? "data-light" : "data-dark");
      if (next && img.getAttribute("src") !== next) {
        img.style.opacity = "0.4";
        img.setAttribute("src", next);
        if (img.complete) {
          img.style.opacity = "1";
        } else {
          img.addEventListener("load", function onLoad() {
            img.style.opacity = "1";
            img.removeEventListener("load", onLoad);
          });
        }
      }
    });
  }

  function applyTheme(theme) {
    var isLight = theme === "light";
    root.setAttribute("data-theme", theme);
    root.style.colorScheme = theme;
    if (themeMeta) {
      themeMeta.setAttribute("content", isLight ? "#f4f1ea" : "#0d0d0b");
    }
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", String(isLight));
    }
    if (themeLabel) {
      themeLabel.textContent = isLight ? "Dark" : "Light";
    }
    syncShots(theme);
    try {
      localStorage.setItem("ray_portfolio_theme", theme);
    } catch (e) {}
  }

  applyTheme(root.getAttribute("data-theme") === "light" ? "light" : "dark");

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      applyTheme(root.getAttribute("data-theme") === "light" ? "dark" : "light");
    });
  }

  // Mobile nav drawer
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", function () {
      var open = mobileNav.hidden;
      mobileNav.hidden = !open;
      menuToggle.setAttribute("aria-expanded", String(open));
    });

    Array.prototype.slice.call(mobileNav.querySelectorAll("a")).forEach(function (link) {
      link.addEventListener("click", function () {
        mobileNav.hidden = true;
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !mobileNav.hidden) {
        mobileNav.hidden = true;
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.focus();
      }
    });
  }

  // Copy email with fixed width stability
  if (copyEmailBtn) {
    var defaultText = copyEmailBtn.textContent;
    var timer = null;
    copyEmailBtn.addEventListener("click", function () {
      var email = "vuphamanh2k7@gmail.com";
      var done = function (msg, live) {
        copyEmailBtn.textContent = msg;
        if (copyLive) copyLive.textContent = live;
        if (timer) clearTimeout(timer);
        timer = setTimeout(function () {
          copyEmailBtn.textContent = defaultText;
        }, 1800);
      };
      if (!navigator.clipboard || !navigator.clipboard.writeText) {
        done("Copied", "Email address: " + email);
        return;
      }
      navigator.clipboard.writeText(email).then(
        function () {
          done("Copied", "Copied vuphamanh2k7@gmail.com to clipboard");
        },
        function () {
          done("Copy failed", "Could not copy automatically. Email is " + email);
        }
      );
    });
  }

  // Signature coordinate tracker via IntersectionObserver (zero scroll polling)
  if ("IntersectionObserver" in window && coordSections.length) {
    var sectionObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var coord = entry.target.getAttribute("data-coord");
          var id = entry.target.id;
          if (activeCoord && coord) activeCoord.textContent = coord;
          navLinks.forEach(function (link) {
            link.classList.toggle("is-active", link.getAttribute("data-nav-sec") === id);
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );
    coordSections.forEach(function (sec) {
      sectionObserver.observe(sec);
    });
  }

  // Staggered headline rise (respects prefers-reduced-motion)
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion) {
    Array.prototype.slice.call(document.querySelectorAll("[data-word-reveal]")).forEach(function (el) {
      if (el.dataset.wordRevealReady === "true") return;
      var text = el.textContent || "";
      var parts = text.split(/(\s+)/);
      var idx = 0;
      el.textContent = "";
      el.setAttribute("aria-label", text.trim());
      parts.forEach(function (part) {
        if (!part.trim()) {
          el.appendChild(document.createTextNode(part));
          return;
        }
        var span = document.createElement("span");
        span.className = "word-reveal__word";
        span.setAttribute("aria-hidden", "true");
        span.style.setProperty("--word-index", idx++);
        span.textContent = part;
        el.appendChild(span);
      });
      el.dataset.wordRevealReady = "true";
    });
  }
})();
