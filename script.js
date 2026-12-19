(function () {
  "use strict";
  var reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 1. Lien de la page courante mis en évidence dans le menu */
  var page = decodeURIComponent(location.pathname.split("/").pop() || "index.html");
  document.querySelectorAll(".menu-nav a").forEach(function (lien) {
    if (decodeURIComponent(lien.getAttribute("href")) === page) lien.setAttribute("aria-current", "page");
  });

  /* 2. Année du pied de page automatique */
  var annee = document.getElementById("annee");
  if (annee) annee.textContent = new Date().getFullYear();

  /* 3. Apparition des blocs au défilement */
  var blocs = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduit) {
    var observateur = new IntersectionObserver(function (entrees) {
      entrees.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("visible"); observateur.unobserve(e.target); }
      });
    }, { threshold: 0.15 });
    blocs.forEach(function (b) { observateur.observe(b); });
  } else {
    blocs.forEach(function (b) { b.classList.add("visible"); });
  }

  /* 4. Accroche qui s'écrit toute seule */
  var cible = document.getElementById("metier");
  var metiers = ["développeur web fullstack", "chercheur en data & IA", "passionné de cybersécurité"];
  if (cible && !reduit) {
    var m = 0, i = 0, efface = false;
    (function boucle() {
      var mot = metiers[m];
      i += efface ? -1 : 1;
      cible.textContent = mot.slice(0, i);
      var delai = efface ? 40 : 80;
      if (!efface && i === mot.length) { efface = true; delai = 1500; }
      else if (efface && i === 0) { efface = false; m = (m + 1) % metiers.length; delai = 400; }
      setTimeout(boucle, delai);
    })();
  }
})();
