// Find listen i HTML-skabelonen. querySelectorAll("ol li") henter alle dens udsagn.
const swipeIndhold = document.querySelector("#swipe-indhold").content;
const udsagn = swipeIndhold.querySelectorAll("ol li");
const swipeTrin = document.querySelector("#swipe-trin");
const fremdrift = document.querySelector(".swipe-fremdrift progress");
const fremdriftTekst = document.querySelector(".swipe-fremdrift span");
const forrige = document.querySelector("#forrige-sporgsmaal");
const svar = document.querySelectorAll(".swipe-svar");

function visSporgsmaal() {
    // Læs tallet efter #spm- i adressen. Hvis nummeret er ugyldigt, start ved 1.
    const hash = window.location.hash;
    let nummer = Number(hash.replace("#spm-", ""));
    if (hash !== "#spm-" + nummer || !udsagn[nummer - 1]) {
        nummer = 1;
    }

    // Lister starter ved 0 i JavaScript, så spørgsmål 1 ligger på plads 0.
    // AI-GENERERET AF CODEX: Giv svarregistreringen nummeret på det viste spørgsmål.
    swipeTrin.dataset.aiSpoergsmaal = nummer;
    const aktuelt = udsagn[nummer - 1];
    const kategoriId = aktuelt.dataset.kategori;
    const kategori = swipeIndhold.getElementById(kategoriId);
    document.querySelector(".swipe-kategori").textContent = kategori.textContent;
    document.querySelector(".swipe-billede").src = "assets/figma/" + kategori.dataset.billede;
    document.querySelector(".swipe-sporgsmaal").textContent = aktuelt.textContent.trim();

    // toggle slår en CSS-klasse til, når betingelsen er sand, og ellers fra.
    swipeTrin.classList.toggle("swipe-to", kategoriId === "kreativitet");
    swipeTrin.classList.toggle("swipe-tre", kategoriId === "problemloesning");

    fremdrift.max = udsagn.length;
    fremdrift.value = nummer;
    fremdriftTekst.textContent = nummer + " af " + udsagn.length;
    fremdrift.setAttribute("aria-label", "Spørgsmål " + fremdriftTekst.textContent);

    // ? vælger den første mulighed, hvis betingelsen er sand. Ellers vælges den efter kolon.
    forrige.href = nummer === 1 ? "swipe-intro.html" : "#spm-" + (nummer - 1);
    forrige.setAttribute("aria-label", nummer === 1 ? "Tilbage til introduktionen" : "Forrige spørgsmål");
    const naeste = nummer === udsagn.length ? "resultat.html" : "#spm-" + (nummer + 1);
    svar.forEach((link) => {
        link.href = naeste;
    });
}

// Kør funktionen ved start og igen, når adressens #spm-nummer ændres.
swipeTrin.hidden = false;
window.addEventListener("hashchange", visSporgsmaal);
visSporgsmaal();
