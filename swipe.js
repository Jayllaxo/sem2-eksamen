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

// SPØRGSMÅL: Rækkefølgen her bestemmer rækkefølgen i Swipe Your Talent.
const sporgsmaal = [
    { kategori: "sociale-relationer", tekst: "Jeg bliver glad af at tilbringe tid sammen med min familie." },
    { kategori: "kreativitet", tekst: "Jeg kan godt lide at omsætte mine idéer til virkelighed." },
    { kategori: "problemloesning", tekst: "Jeg er nysgerrig på, hvordan ting fungerer." },
    { kategori: "omsorg", tekst: "Jeg bliver glad, når jeg kan hjælpe andre." },
    { kategori: "struktur", tekst: "Jeg kan godt lide at planlægge ting på forhånd." },
    { kategori: "praktisk-arbejde", tekst: "Jeg trives med opgaver, hvor jeg bruger mine hænder." },
    { kategori: "laering", tekst: "Jeg bliver motiveret af at tilegne mig ny viden." },
    { kategori: "ledelse", tekst: "Jeg bliver motiveret af at sætte nye projekter i gang." },
    { kategori: "konkurrence", tekst: "Jeg trives med at have et klart mål at arbejde hen imod." },
    { kategori: "frihed", tekst: "Jeg kan godt lide at løse opgaver på min egen måde." },
    { kategori: "sociale-relationer", tekst: "Jeg kan godt lide at lære nye mennesker at kende." },
    { kategori: "kreativitet", tekst: "Jeg synes, det er spændende at udforske nye idéer." },
    { kategori: "problemloesning", tekst: "Jeg trives med opgaver, der kræver problemløsning." },
    { kategori: "omsorg", tekst: "Jeg synes, det er spændende at høre om andres oplevelser." },
    { kategori: "struktur", tekst: "Jeg kan godt lide at skabe orden og struktur." },
    { kategori: "praktisk-arbejde", tekst: "Jeg nyder at bygge, fremstille eller reparere ting." },
    { kategori: "laering", tekst: "Jeg synes, det er spændende at fordybe mig i nye emner." },
    { kategori: "ledelse", tekst: "Jeg går op i at inspirere andre til at gøre deres bedste." },
    { kategori: "konkurrence", tekst: "Jeg kan godt lide at udfordre mig selv." },
    { kategori: "frihed", tekst: "Jeg kan godt lide at opleve nye ting og steder." },
    { kategori: "sociale-relationer", tekst: "Jeg foretrækker at være sammen med andre frem for at være alene." },
    { kategori: "kreativitet", tekst: "Jeg kan godt lide at sætte mit personlige præg på ting." },
    { kategori: "problemloesning", tekst: "Jeg kan lide at samle forskellige informationer for at forstå helheden." },
    { kategori: "omsorg", tekst: "Jeg finder glæde i at se andre udvikle sig." },
    { kategori: "struktur", tekst: "Jeg kan godt lide at skabe overblik ved at organisere ting." },
    { kategori: "praktisk-arbejde", tekst: "Jeg trives bedst, når jeg er i bevægelse." },
    { kategori: "laering", tekst: "Jeg bliver motiveret af nye udfordringer." },
    { kategori: "ledelse", tekst: "Jeg kan godt lide at være med til at træffe vigtige beslutninger." },
    { kategori: "konkurrence", tekst: "Jeg bliver motiveret af at konkurrere mod andre." },
    { kategori: "frihed", tekst: "Jeg kan godt lide, at mine dage er forskellige." },
];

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
    const kategori = kategorier[aktuelt.kategori];
    overskrift.textContent = kategori.navn;
    billede.src = "assets/figma/" + kategori.billede;
    udsagn.textContent = aktuelt.tekst;
    // To illustrationer har særskilte størrelser i style.css.
    swipeTrin.classList.toggle("swipe-to", aktuelt.kategori === "kreativitet");
    swipeTrin.classList.toggle("swipe-tre", aktuelt.kategori === "problemloesning");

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
