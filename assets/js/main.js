{
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const garde = { lire(c) { try { return localStorage.getItem(c); } catch { return null; } },
                  ecrire(c, v) { try { localStorage.setItem(c, v); } catch {} } };
  let langue = garde.lire("langue") || "fr";
  const filtre = { domaine: "", secteur: "" };
  const t = (fr, en) => langue === "fr" ? fr : en;
  const tx = o => o[langue];
  const pct = n => langue === "fr" ? String(n).replace(".", ",") + " %" : n + "%";
  const lien = p => `https://github.com/${CONFIG.github}/${p.depot}`;

  /* Textes fixes : le français est dans le HTML, l'anglais dans data-en */
  $$("[data-en]").forEach(e => e.dataset.fr = e.innerHTML);

  const barres = (b, court) => `<figure class="barres"><figcaption>${tx(b.titre)}</figcaption>${b.lignes.map(([n, v, fort]) =>
    `<div class="barre${fort ? " fort" : ""}"><span>${tx(n)}</span><i><b style="width:${v}%"></b></i><strong>${pct(v)}</strong></div>`).join("")}</figure>`;

  const fleche = sens => `<svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><path d="${{ gauche: "M19 11H4M10 4l-7 7 7 7", droite: "M3 11h15M12 4l7 7-7 7", haut: "M11 19V4M4 10l7-7 7 7" }[sens]}" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const boutonRetour = () => `<a class="retour" href="#projets">${fleche("gauche")}${t("Retour aux projets", "Back to projects")}</a>`;

  const boutonHaut = () => { const n = t("Remonter en haut de la page", "Back to top of page");
    return `<button type="button" class="haut" aria-label="${n}">${fleche("haut")}<span aria-hidden="true">${n}</span></button>`; };

  const boutonDepot = p => p.enLigne
    ? `<a class="lien" href="${lien(p)}" target="_blank" rel="noopener">${t("Code sur GitHub", "Code on GitHub")}</a>`
    : `<span class="attente">${t("Dépôt bientôt en ligne", "Repository coming soon")}</span>`;
  const boutonDemo = p => p.demo ? `<a class="lien" href="${p.demo}" target="_blank" rel="noopener">${t("Voir la démo", "See the demo")}</a>` : "";

  function dessinerFiltres() {
    const groupe = (cle, dico, tous) => [["", { fr: tous[0], en: tous[1] }], ...Object.entries(dico)]
      .map(([k, n]) => `<button type="button" data-cle="${cle}" data-val="${k}" aria-pressed="${filtre[cle] === k}">${tx(n)}</button>`).join("");
    $("#f-domaine").innerHTML = groupe("domaine", DOMAINES, ["Tous", "All"]);
    $("#f-secteur").innerHTML = groupe("secteur", SECTEURS, ["Tous", "All"]);
  }

  function dessinerCartes() {
    const vus = PROJETS.filter(p => (!filtre.domaine || p.domaine === filtre.domaine) && (!filtre.secteur || p.secteurs.includes(filtre.secteur)));
    $("#cartes").innerHTML = vus.map(p => `<article class="carte">
      <a class="visuel" href="#${p.id}" tabindex="-1" aria-hidden="true"${p.fond ? ` style="background:${p.fond}"` : ""}>${p.image ? `<img src="${p.vignette || p.image}" alt="" loading="lazy">` : barres(p.barres)}</a>
      <div class="corps">
        <p class="domaine">${tx(DOMAINES[p.domaine])}<span>${p.secteurs.map(s => tx(SECTEURS[s])).join(", ")}</span></p>
        <h3><a href="#${p.id}">${tx(p.titre)}</a></h3>
        <p>${tx(p.resume)}</p>
        <p class="chiffre"><strong>${t(p.chiffre, p.chiffreEn)}</strong><span>${tx(p.legende)}</span></p>
        <ul class="points">${tx(p.points).map(x => `<li>${x}</li>`).join("")}</ul>
        <p class="outils">${p.outils.join(", ")}</p>
        <p class="actions"><a class="lien plein" href="#${p.id}">${t("Lire l'étude de cas", "Read the case study")}</a>${boutonDepot(p)}${boutonDemo(p)}</p>
      </div></article>`).join("") || `<p class="vide">${t("Aucun projet pour cette combinaison. Choisissez « Tous » dans l'un des filtres.", "No project matches. Choose “All” in one of the filters.")}</p>`;
    $("#compte").textContent = t(`${vus.length} projet${vus.length > 1 ? "s" : ""} affiché${vus.length > 1 ? "s" : ""}`, `${vus.length} project${vus.length === 1 ? "" : "s"} shown`);
  }

  function dessinerEtude(p) {
    const e = p.etude, i = PROJETS.indexOf(p), suivant = PROJETS[(i + 1) % PROJETS.length];
    const bloc = (fr, en, cle) => `<section><h2>${t(fr, en)}</h2><p>${tx(e[cle])}</p></section>`;
    $("#etude").innerHTML = `<div class="tete"><div class="large">
        ${boutonRetour()}
        <h1 tabindex="-1">${tx(p.titre)}</h1><p>${tx(p.resume)}</p>
        <p class="chiffre"><strong>${t(p.chiffre, p.chiffreEn)}</strong><span>${tx(p.legende)}</span></p>
        <p class="actions">${boutonDepot(p)}${boutonDemo(p)}</p></div></div>
      <div class="large recit">
        ${p.image ? `<img class="grande" src="${p.image}" alt="${tx(p.titre)}">` : ""}
        <div class="deux">${bloc("Le problème", "The problem", "probleme")}${bloc("Les données", "The data", "donnees")}
        ${bloc("La méthode", "The method", "methode")}${bloc("Les résultats", "The results", "resultats")}</div>
        ${p.barres ? barres(p.barres) : ""}
        ${p.figures.map(([s, l]) => `<figure class="planche"><img src="${s}" alt="${tx(l)}" loading="lazy"><figcaption>${tx(l)}</figcaption></figure>`).join("")}
        <div class="deux">${bloc("Les limites", "Limitations", "limites")}${bloc("Ce que j'en retiens", "What I take from it", "retenu")}</div>
        <p class="note">${tx(p.equipe)} ${t("Outils", "Tools")} : ${p.outils.join(", ")}.</p>
        <div class="bas">${boutonRetour()}
          <a class="suivant" href="#${suivant.id}"><span><small>${t("Projet suivant", "Next project")}</small>${tx(suivant.titre)}</span>${fleche("droite")}</a>${boutonHaut()}</div>
      </div>`;
  }

  function route(e) {
    const p = PROJETS.find(x => "#" + x.id === location.hash);
    $("#accueil").hidden = !!p; $("#etude").hidden = !p;
    document.title = p ? `${tx(p.titre)} · Georges Ouedraogo` : "Georges Ouedraogo";
    if (p) { dessinerEtude(p); if (e) { scrollTo({ top: 0, behavior: "instant" }); $("#etude h1").focus({ preventScroll: true }); } }
    else if (e && location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }

  function traduire() {
    document.documentElement.lang = langue;
    $$("[data-en]").forEach(e => e.innerHTML = langue === "fr" ? e.dataset.fr : e.dataset.en);
    $("#langue").textContent = t("English", "Français"); $("#langue").lang = t("en", "fr");
    $("#haut-accueil").innerHTML = boutonHaut();
    dessinerFiltres(); dessinerCartes(); route();
  }

  /* Bas de page : l'année en cours, mise à jour automatiquement */
  $("#annee").textContent = new Date().getFullYear();

  /* Liens personnels : affichés seulement s'ils sont remplis dans config.js */
  const poser = (id, url) => { const e = $(id); if (url) { e.href = url; e.hidden = false; } };
  poser("#l-cvfr", CONFIG.cvFr); poser("#l-cven", CONFIG.cvEn); poser("#l-linkedin", CONFIG.linkedin);
  const articles = ["articleGan", "articleVolume"].filter(k => CONFIG[k]);
  articles.forEach(k => { $("#p-" + k).hidden = false; $(`#p-${k} a`).href = CONFIG[k]; });
  $("#publications").hidden = !articles.length;
  if (CONFIG.formspree) { $("#formulaire").action = "https://formspree.io/f/" + CONFIG.formspree; $("#formulaire").hidden = false; }

  document.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.cle) {
      filtre[b.dataset.cle] = b.dataset.val; dessinerFiltres(); dessinerCartes();
      $(`[data-cle="${b.dataset.cle}"][data-val="${b.dataset.val}"]`).focus({ preventScroll: true });
    }
    if (b.classList.contains("haut")) {
      scrollTo({ top: 0 });
      ($("#etude").hidden ? $(".nom") : $("#etude h1")).focus({ preventScroll: true });
    }
    if (b.id === "langue") { langue = t("en", "fr"); garde.ecrire("langue", langue); traduire(); }
    if (b.id === "theme") {
      const r = document.documentElement, nuit = r.dataset.theme ? r.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
      r.dataset.theme = nuit ? "light" : "dark"; garde.ecrire("theme", r.dataset.theme);
    }
    if (b.id === "copier") navigator.clipboard.writeText($("#courriel").textContent)
      .then(() => { b.textContent = t("Adresse copiée", "Address copied"); setTimeout(() => b.textContent = t("Copier l'adresse", "Copy address"), 2000); }).catch(() => {});
  });
  addEventListener("hashchange", route);
  traduire(); if (location.hash) route(true);
}
