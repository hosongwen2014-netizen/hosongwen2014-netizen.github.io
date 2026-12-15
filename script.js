document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contactForm");
    if (!form) return;

    const ENDPOINT = "https://formsubmit.co/ajax/64701cab02c46343e5692a9c03582ee0";

    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const bouton = form.querySelector("button[type=submit]");
        bouton.disabled = true;
        const texte = bouton.textContent;
        bouton.textContent = "Envoi en cours...";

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
                alert("Merci pour votre message ! L'équipe 18 EITHING SARL vous recontactera rapidement.");
                form.reset();
            } else {
                throw new Error(res.message || "Erreur d'envoi");
            }
        } catch (err) {
            alert("Désolé, l'envoi a échoué. Écrivez-nous au +229 01 44 66 95 87.");
        } finally {
            bouton.disabled = false;
            bouton.textContent = texte;
        }
    });
});
