/* =========================================================
   PHAREL'S CLUB — script.js
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  setYear();
  initNavbarScroll();
  initBurgerMenu();
  initScrollSpy();
  renderTeam();
  renderMatches();
  initScoreCounters();
  initContactForm();
  initRevealOnScroll();
});

/* ---------- Année automatique dans le footer ---------- */
function setYear() {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

/* ---------- Navbar qui change au scroll ---------- */
function initNavbarScroll() {
  const navbar = document.getElementById("navbar");
  if (!navbar) return;
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 40);
  });
}

/* ---------- Menu burger (mobile) ---------- */
function initBurgerMenu() {
  const burger = document.getElementById("burger");
  const navLinks = document.getElementById("navLinks");
  if (!burger || !navLinks) return;

  burger.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
  });
}

/* ---------- Mise en avant du lien de nav actif au scroll ---------- */
function initScrollSpy() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-links a");
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
          });
        }
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );

  sections.forEach((section) => observer.observe(section));
}

/* ---------- Données de l'effectif ----------
   Dans une vraie mise en prod, ces données viendraient
   de la base de données via php/get_players.php (voir README.md) */
const PLAYERS = [
  { numero: 9,  nom: "Pharel Ndongo",  poste: "Attaquant",     photo: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=500&q=80" },
  { numero: 10, nom: "Junior Mbarga",  poste: "Milieu offensif", photo: "https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=500&q=80" },
  { numero: 4,  nom: "Steve Etoundi",  poste: "Défenseur central", photo: "https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?auto=format&fit=crop&w=500&q=80" },
  { numero: 1,  nom: "Hervé Nkoulou",  poste: "Gardien",        photo: "https://images.unsplash.com/photo-1518091043644-c1d4457512c6?auto=format&fit=crop&w=500&q=80" },
];

function renderTeam() {
  const grid = document.getElementById("teamGrid");
  if (!grid) return;

  grid.innerHTML = PLAYERS.map(
    (p) => `
    <div class="player-card">
      <div class="player-photo">
        <img src="${p.photo}" alt="${p.nom}, ${p.poste} de PHAREL'S CLUB" loading="lazy">
        <span class="player-number">${p.numero}</span>
      </div>
      <div class="player-info">
        <h3>${p.nom}</h3>
        <span>${p.poste}</span>
      </div>
    </div>`
  ).join("");
}

/* ---------- Données des matchs ----------
   À terme, remplaçable par un appel fetch() vers php/get_matches.php */
const MATCHES = [
  { jour: "14", mois: "AOÛT", adversaire: "AS Bonamoussadi", lieu: "Stade Municipal", heure: "16h00", type: "domicile" },
  { jour: "21", mois: "AOÛT", adversaire: "FC Deïdo", lieu: "Complexe Sportif de Deïdo", heure: "15h30", type: "exterieur" },
  { jour: "04", mois: "SEPT", adversaire: "Étoile de Bépanda", lieu: "Stade Municipal", heure: "17h00", type: "domicile" },
];

function renderMatches() {
  const list = document.getElementById("matchesList");
  if (!list) return;

  list.innerHTML = MATCHES.map(
    (m) => `
    <div class="match-card">
      <div class="match-date">
        <span class="day">${m.jour}</span>
        <span class="month">${m.mois}</span>
      </div>
      <div class="match-teams">
        PHAREL'S CLUB <span class="vs">VS</span> ${m.adversaire}
        <span class="match-meta">${m.lieu} — ${m.heure}</span>
      </div>
      <span class="match-tag ${m.type}">${m.type === "domicile" ? "Domicile" : "Extérieur"}</span>
    </div>`
  ).join("");
}

/* ---------- Animation des chiffres du scoreboard ---------- */
function initScoreCounters() {
  const nums = document.querySelectorAll(".score-num");
  if (!nums.length) return;

  const animate = (el) => {
    const target = parseInt(el.dataset.target, 10) || 0;
    const duration = 1400;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const value = Math.floor(progress * target);
      el.textContent = value;
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target;
    };
    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.6 }
  );

  nums.forEach((el) => observer.observe(el));
}

/* ---------- Révélation au scroll (fondu + translation) ---------- */
function initRevealOnScroll() {
  const targets = document.querySelectorAll(
    ".player-card, .match-card, .news-card, .club-media, .club-text, .contact-form, .contact-text"
  );
  if (!targets.length) return;

  targets.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(24px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
  });

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  targets.forEach((el) => observer.observe(el));
}

/* ---------- Formulaire de contact -> envoi vers la base de données ----------
   Le formulaire est envoyé en AJAX vers php/contact.php, qui insère
   le message dans la table `messages` de la base de données MySQL
   (voir database/pharels_club.sql). Si PHP n'est pas disponible
   (par exemple si vous ouvrez juste le fichier index.html dans le
   navigateur sans serveur), un message d'erreur explicite s'affiche. */
function initContactForm() {
  const form = document.getElementById("contactForm");
  const feedback = document.getElementById("formFeedback");
  if (!form || !feedback) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    feedback.className = "form-feedback";
    feedback.textContent = "Envoi en cours...";

    const submitBtn = form.querySelector("button[type='submit']");
    submitBtn.disabled = true;

    try {
      const formData = new FormData(form);
      const response = await fetch(form.action, {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (result.success) {
        feedback.textContent = "Merci ! Votre message a bien été envoyé.";
        feedback.classList.add("success");
        form.reset();
      } else {
        feedback.textContent = result.message || "Une erreur est survenue, réessayez.";
        feedback.classList.add("error");
      }
    } catch (err) {
      feedback.textContent =
        "Impossible de contacter le serveur. Vérifiez que le site tourne bien sur un serveur PHP (voir README.md).";
      feedback.classList.add("error");
    } finally {
      submitBtn.disabled = false;
    }
  });
}
