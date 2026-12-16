document.addEventListener("DOMContentLoaded", () => {
    // Menu mobile
    const toggle = document.querySelector(".menu-toggle");
    const menu = document.getElementById("menu");
    if (toggle && menu) {
        const setOpen = (open) => {
            menu.classList.toggle("open", open);
            toggle.setAttribute("aria-expanded", String(open));
            toggle.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
        };
        toggle.addEventListener("click", () => setOpen(!menu.classList.contains("open")));
        menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
    }

    // Formulaire de contact : envoi par e-mail via FormSubmit
    const form = document.getElementById("contactForm");
    if (!form) return;

    const ENDPOINT = "https://formsubmit.co/ajax/64701cab02c46343e5692a9c03582ee0";
    const status = document.getElementById("formStatus");

    const show = (text, type) => {
        status.textContent = text;
        status.className = "form-status " + type;
    };

    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        const bouton = form.querySelector("button[type=submit]");
        const texte = bouton.textContent;
        bouton.disabled = true;
        bouton.textContent = "Envoi en cours...";
        show("", "");

        const data = new FormData(form);
        data.append("_subject", "Nouveau message depuis le site 18 EITHING SARL");
        data.append("_captcha", "false");
        data.append("_template", "table");

        try {
            const rep = await fetch(ENDPOINT, {
                method: "POST",
                headers: { "Accept": "application/json" },
                body: data
            });
            const res = await rep.json();
            if (rep.ok && String(res.success) === "true") {
                show("Merci pour votre message ! L'équipe 18 EITHING SARL vous recontactera rapidement.", "ok");
                form.reset();
            } else {
                throw new Error(res.message || "Erreur d'envoi");
            }
        } catch (err) {
            show("L'envoi a échoué. Écrivez-nous au +229 01 44 66 95 87.", "error");
        } finally {
            bouton.disabled = false;
            bouton.textContent = texte;
        }
    });
});

/* Bande de photos : prend automatiquement les fichiers du dossier "photos"
   nommés photo1, photo2 ... photo12 (jpg, jpeg, png ou webp).
   S'il n'y en a aucun, les vignettes de couleur restent affichées. */
(function () {
    var track = document.querySelector('.gallery-track');
    if (!track) return;
    var EXTS = ['jpg', 'jpeg', 'png', 'webp', 'JPG', 'JPEG', 'PNG'];
    var MAX = 12;
    var found = new Array(MAX + 1);
    var pending = MAX;

    function finish() {
        var urls = found.filter(Boolean);
        if (!urls.length) return;
        var items = [];
        while (items.length < 6) {
            urls.forEach(function (u) { items.push(u); });
        }
        var html = '';
        for (var round = 0; round < 2; round++) {
            items.forEach(function (u) {
                html += '<figure class="tile tile-photo"><img src="' + u + '" alt="Photo 18 EITHING SARL" loading="lazy"></figure>';
            });
        }
        track.innerHTML = html;
    }

    function tryIndex(i, e) {
        if (e >= EXTS.length) { if (--pending === 0) finish(); return; }
        var url = 'photos/photo' + i + '.' + EXTS[e];
        var img = new Image();
        img.onload = function () { found[i] = url; if (--pending === 0) finish(); };
        img.onerror = function () { tryIndex(i, e + 1); };
        img.src = url;
    }

    for (var i = 1; i <= MAX; i++) tryIndex(i, 0);
})();
