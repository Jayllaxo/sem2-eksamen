// KATEGORIER: Hver kategori har en overskrift og et billede fra assets/figma.
const kategorier = {
    "sociale-relationer": { navn: "Sociale relationer og fællesskaber", billede: "sociale-relationer.png" },
    "kreativitet": { navn: "Kreativitet og ideudvikling", billede: "kreativitet.png" },
    "problemloesning": { navn: "Problemløsning og fordybelse", billede: "problemloesning.png" },
    "omsorg": { navn: "Omsorg og hjælp", billede: "omsorg.png" },
    "struktur": { navn: "Struktur og organisering", billede: "struktur.png" },
    "praktisk-arbejde": { navn: "Praktisk arbejde og aktivitet", billede: "praktisk-arbejde.png" },
    "laering": { navn: "Læring og udvikling", billede: "laering.png" },
    "ledelse": { navn: "Ledelse og indflydelse", billede: "ledelse.png" },
    "konkurrence": { navn: "Konkurrence og resultater", billede: "konkurrence.png" },
    "frihed": { navn: "Frihed og selvstændighed", billede: "frihed.png" },
};

// Hent udsagnene fra listen i swipe.html i den rækkefølge, de står.
const udsagnSkabelon = document.querySelector("#swipe-udsagn");
const sporgsmaal = udsagnSkabelon.content.querySelectorAll("li");

const swipeTrin = document.querySelector("#swipe-trin");
const fremdrift = document.querySelector(".swipe-fremdrift progress");
const fremdriftTekst = document.querySelector(".swipe-fremdrift span");
const overskrift = document.querySelector(".swipe-kategori");
const billede = document.querySelector(".swipe-billede");
const udsagn = document.querySelector(".swipe-sporgsmaal");
const forrige = document.querySelector("#forrige-sporgsmaal");
const svar = document.querySelectorAll(".swipe-svar");

function visSporgsmaal() {
    // #spm-2 betyder spørgsmål 2. Adressen lader browserens Tilbage-knap virke.
    const match = window.location.hash.match(/^#spm-([1-9][0-9]*)$/);
    let nummer = match ? Number(match[1]) : 1;
    if (nummer > sporgsmaal.length) {
        nummer = 1;
    }

    const aktuelt = sporgsmaal[nummer - 1];
    const kategoriId = aktuelt.dataset.kategori;
    const kategori = kategorier[kategoriId];
    overskrift.textContent = kategori.navn;
    billede.src = "assets/figma/" + kategori.billede;
    udsagn.textContent = aktuelt.textContent.trim();
    // To illustrationer har særskilte størrelser i style.css.
    swipeTrin.classList.toggle("swipe-to", kategoriId === "kreativitet");
    swipeTrin.classList.toggle("swipe-tre", kategoriId === "problemloesning");

    fremdrift.max = sporgsmaal.length;
    fremdrift.value = nummer;
    fremdriftTekst.textContent = nummer + " af " + sporgsmaal.length;
    fremdrift.setAttribute("aria-label", "Spørgsmål " + fremdriftTekst.textContent);

    forrige.href = nummer === 1 ? "swipe-intro.html" : "#spm-" + (nummer - 1);
    forrige.setAttribute("aria-label", nummer === 1 ? "Tilbage til introduktionen" : "Forrige spørgsmål");

    // Alle tre svar går videre. Efter sidste spørgsmål åbnes demoresultatet.
    const naeste = nummer === sporgsmaal.length ? "resultat.html" : "#spm-" + (nummer + 1);
    svar.forEach((link) => {
        link.href = naeste;
    });
    swipeTrin.hidden = false;
}

window.addEventListener("hashchange", visSporgsmaal);
visSporgsmaal();
