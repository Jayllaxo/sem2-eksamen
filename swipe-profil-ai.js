// AI-GENERERET AF CODEX – prøvemodel til åbent og forståeligt uddannelsesmatch.
// Svarene gemmes kun midlertidigt i den aktuelle browserfane.
const swipeSvarNoegleAI = "pyt-swipe-svar-ai";

const swipeTemaerAI = {
    mennesker: {
        navn: "Mennesker", farve: "#b52e68", sekskant: "magenta",
        kategorier: ["sociale-relationer", "omsorg"], interesse: "samarbejde og andre menneskers trivsel",
    },
    kreativitet: {
        navn: "Kreativitet", farve: "#7843b5", sekskant: "lilla",
        kategorier: ["kreativitet", "frihed"], interesse: "kreative idéer og frihed til at prøve nyt",
    },
    handling: {
        navn: "Handling", farve: "#345bc4", sekskant: "blaa",
        kategorier: ["problemloesning", "praktisk-arbejde", "laering"], interesse: "at lære nyt og løse konkrete problemer",
    },
    ambition: {
        navn: "Ambition", farve: "#28764b", sekskant: "groen",
        kategorier: ["struktur", "ledelse", "konkurrence"], interesse: "at skabe struktur og arbejde mod et mål",
    },
};

// De faste eksempelværdier kommer fra kortet på forsiden.
const demoTalenterAI = {
    taenkende: { navn: "Tænkende", point: 4, farve: "#32c4df", styrke: "at undersøge detaljer og se sammenhænge" },
    relaterende: { navn: "Relaterende", point: 2, farve: "#09c9a8", styrke: "at forstå andre og skabe tillid" },
    fremaddrivende: { navn: "Fremaddrivende", point: 2, farve: "#c47bf5", styrke: "at tage initiativ og skabe fremdrift" },
    paavirkende: { navn: "Påvirkende", point: 2, farve: "#ffd041", styrke: "at engagere og formidle" },
};

function laesSwipeSvarAI() {
    try {
        const resultat = JSON.parse(sessionStorage.getItem(swipeSvarNoegleAI));
        return Array.isArray(resultat?.svar) ? resultat : null;
    } catch {
        return null;
    }
}

function swipeErFaerdigAI(resultat) {
    return resultat && resultat.antal > 0 && resultat.svar.filter(Boolean).length === resultat.antal;
}

const forsideSwipeAI = document.querySelector("[data-ai-swipe-forside]");
if (forsideSwipeAI) {
    const tekst = forsideSwipeAI.querySelector("span");
    const startTekst = tekst.textContent;
    const startLink = forsideSwipeAI.getAttribute("href");
    window.addEventListener("pageshow", () => {
        const faerdig = swipeErFaerdigAI(laesSwipeSvarAI());
        forsideSwipeAI.href = faerdig ? "resultat.html" : startLink;
        tekst.textContent = faerdig ? "Se dit resultat" : startTekst;
    });
}

function gemSwipeSvarAI(nummer, antal, kategori, point) {
    const tidligere = laesSwipeSvarAI();
    const svar = tidligere?.antal === antal ? tidligere.svar : [];
    // Svarer man om, erstatter det nye svar det gamle på samme plads i listen.
    svar[nummer - 1] = { kategori, point };
    try {
        sessionStorage.setItem(swipeSvarNoegleAI, JSON.stringify({ antal, svar }));
    } catch {
        // Hvis browseren blokerer lageret, vises den mærkede eksempelprofil.
    }
}

const startSwipeAI = document.querySelector("[data-ai-swipe-start]");
if (startSwipeAI) {
    // Læs fremdriften, også når man vender tilbage via browserens tilbageknap.
    window.addEventListener("pageshow", () => {
        const resultat = laesSwipeSvarAI();
        const tekst = startSwipeAI.querySelector("span");
        startSwipeAI.href = "swipe.html#spm-1";
        tekst.textContent = "Start din interesserejse";
        if (!resultat?.svar.some(Boolean)) return;

        const manglendeSvar = resultat.svar.findIndex((svar) => !svar);
        const besvaret = manglendeSvar === -1 ? resultat.svar.length : manglendeSvar;
        if (swipeErFaerdigAI(resultat)) {
            startSwipeAI.href = "resultat.html";
            tekst.textContent = "Se dit resultat";
        } else {
            startSwipeAI.href = "swipe.html#spm-" + (besvaret + 1);
            tekst.textContent = "Fortsæt din interesserejse";
        }
    });
}

// Først et tryk på Tag testen igen sletter svarene i fanen.
const tagTestIgenAI = document.querySelector("[data-ai-swipe-igen]");
tagTestIgenAI?.addEventListener("click", () => {
    try {
        sessionStorage.removeItem(swipeSvarNoegleAI);
    } catch {
        // Swipe kan åbnes, selv om browseren blokerer lageret.
    }
});

const swipeTrinAI = document.querySelector("#swipe-trin");
if (swipeTrinAI) {
    const udsagnAI = document.querySelector("#swipe-indhold").content.querySelectorAll("ol li");
    for (const knap of swipeTrinAI.querySelectorAll("[data-ai-svar]")) {
        knap.addEventListener("click", () => {
            const nummer = Number(swipeTrinAI.dataset.aiSpoergsmaal);
            gemSwipeSvarAI(nummer, udsagnAI.length, udsagnAI[nummer - 1].dataset.kategori, Number(knap.dataset.aiSvar));
        });
    }
}

function beregnSwipeProfilAI() {
    const resultat = laesSwipeSvarAI();
    const klar = swipeErFaerdigAI(resultat);
    const interesser = { mennesker: 25, kreativitet: 92, handling: 65, ambition: 50 };
    if (klar) {
        for (const [id, tema] of Object.entries(swipeTemaerAI)) {
            const svar = resultat.svar.filter((svar) => tema.kategorier.includes(svar.kategori));
            // Ja giver 2, ved ikke 1 og nej 0. Divider med maksimum, så grupperne kan sammenlignes.
            const point = svar.reduce((sum, svar) => sum + svar.point, 0);
            interesser[id] = svar.length ? Math.round(point / (svar.length * 2) * 100) : 0;
        }
    }
    return { interesser, demo: !klar };
}

const swipeProfilAI = beregnSwipeProfilAI();
if (tagTestIgenAI) {
    tagTestIgenAI.hidden = swipeProfilAI.demo;
}

function tegnRingAI(element, grupper, point) {
    const sum = Object.values(point).reduce((sum, tal) => sum + tal, 0);
    let start = 0;
    const farver = [];
    for (const [id, gruppe] of Object.entries(grupper)) {
        const slut = sum ? start + point[id] / sum * 100 : 0;
        if (slut > start) {
            farver.push(gruppe.farve + " " + start + "%", gruppe.farve + " " + slut + "%");
        }
        start = slut;
    }
    element.style.background = farver.length ? "conic-gradient(" + farver.join(", ") + ")" : "#e4e9ef";
    element.setAttribute("aria-label", Object.entries(grupper).map(([id, gruppe]) => gruppe.navn + " " + point[id]).join(", "));
}

const interesseRingAI = document.querySelector("[data-ai-interesse-ring]");
if (interesseRingAI) {
    tegnRingAI(interesseRingAI, swipeTemaerAI, swipeProfilAI.interesser);
}
const talentRingAI = document.querySelector("[data-ai-talent-ring]");
if (talentRingAI) {
    const talentPoint = Object.fromEntries(Object.entries(demoTalenterAI).map(([id, talent]) => [id, talent.point]));
    tegnRingAI(talentRingAI, demoTalenterAI, talentPoint);
}
for (const tal of document.querySelectorAll("[data-ai-interesse-tal]")) {
    tal.textContent = swipeProfilAI.interesser[tal.dataset.aiInteresseTal] + " %";
}
for (const tal of document.querySelectorAll("[data-ai-talent-tal]")) {
    tal.textContent = demoTalenterAI[tal.dataset.aiTalentTal].point;
}

for (const note of document.querySelectorAll("[data-ai-profil-kilde]")) {
    note.textContent = swipeProfilAI.demo
        ? "AI-prøvevisning · Eksempelsvar og demotalentprofil"
        : "AI-prøvevisning · Dine Swipe-svar og en demotalentprofil";
}

const profiltekstAI = document.querySelector("[data-ai-profiltekst]");
if (profiltekstAI) {
    const [foerste, anden] = Object.keys(swipeTemaerAI)
        .sort((a, b) => swipeProfilAI.interesser[b] - swipeProfilAI.interesser[a]);
    if (swipeProfilAI.interesser[foerste] < 50 || swipeProfilAI.interesser[foerste] === swipeProfilAI.interesser[anden]) {
        profiltekstAI.textContent = "Dine Swipe-svar peger bredt. Brug forslagene til at undersøge, hvilke fag og arbejdsformer du bliver mest nysgerrig på.";
    } else {
        const interesse = swipeTemaerAI[foerste].interesse;
        const styrke = demoTalenterAI.taenkende.styrke;
        profiltekstAI.textContent = (swipeProfilAI.demo ? "Eksempelsvarene" : "Dine Swipe-svar")
            + " peger på en interesse for " + interesse + ". Demotalentprofilen peger på en styrke i " + styrke + ".";
    }
}
