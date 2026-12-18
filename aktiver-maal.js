// Henter informationen efter spørgsmålstegnet i sidens URL
const soegning = new URLSearchParams(window.location.search);

// Finder id'et på det mål, brugeren har valgt.
// Hvis der ikke er valgt et mål, vises passende-uddannelse som standard
const valgtId = soegning.get("maal") || "passende-uddannelse";


// Henter vores skabelon med alle de prædefinerede mål fra HTML.
// Content giver adgang til indholdet i vores template
const maalListe = document.querySelector("#maal-liste").content;

// Finder det valgte mål ved hjælp af målets id
const valgtMaal = maalListe.getElementById(valgtId);


// Undersøger om det valgte mål findes.
// Hvis målet findes, køres funktionen visMaal.
// Hvis målet ikke findes, sendes brugeren tilbage til målkategorierne
if (valgtMaal) {
    visMaal();
} else {
    window.location.replace("maal.html");
}


// Funktion der viser det valgte mål og de tilhørende challenges.
// På den måde kan vi genbruge den samme HTML-side til forskellige mål
function visMaal() {

    // Closest finder den nærmeste overordnede ul,
    // som indeholder målets kategori og farve
    const kategori = valgtMaal.closest("ul");

    // Ændrer tilbageknappens link, så brugeren kommer tilbage
    // til den kategori, som målet tilhører.
    // Dataset henter informationen fra data-kategori i HTML
    document.querySelector("#tilbage-til-kategori").href =
        kategori.dataset.kategori + ".html";

    // Henter navnet på det valgte mål fra span i HTML
    // og indsætter det i tekstfeltet
    document.querySelector("#maal-navn").value =
        valgtMaal.querySelector("span").textContent;

    // Ændrer billedet af sekskanten, så farven passer
    // til den kategori, som brugeren har valgt
    document.querySelector("#maal-sekskant").src =
        "assets/figma/sekskant-" + kategori.dataset.farve + ".svg";


    // Finder alle de challenges, der hører til det valgte mål
    const challenges = valgtMaal.querySelectorAll("li");

    // Tilføjer CSS-klassen side-aktiver-tom,
    // hvis målet ikke har nogen prædefinerede challenges.
    // Dette gør det muligt at tilpasse sidens layout
    document.querySelector("#aktiver-side").classList.toggle(
        "side-aktiver-tom", challenges.length === 0
    );

    // Henter vores skabelon til challenge-felterne fra HTML
    const skabelon = document.querySelector("#challenge-skabelon");

    // Finder feltet, hvor brugeren kan skrive en ny challenge
    const tilfoejFelt = document.querySelector("#tilfoej-challenge");


    // ForEach gennemgår alle de challenges, der hører til målet.
    // Der bliver oprettet et tekstfelt for hver challenge
    challenges.forEach((challenge, indeks) => {

        // Kopierer skabelonen fra HTML.
        // True gør at alt indholdet i skabelonen også kopieres
        const kopi = skabelon.content.cloneNode(true);

        // Finder tekstfeltet i den kopierede skabelon
        const felt = kopi.querySelector("textarea");

        // Indsætter teksten fra den enkelte challenge i tekstfeltet
        felt.value = challenge.textContent;

        // Bestemmer antallet af rækker i tekstfeltet.
        // Number omdanner værdien fra data-raekker til et tal
        felt.rows = Number(challenge.dataset.raekker);

        // Giver hvert tekstfelt et navn, som skærmlæsere kan læse op.
        // Indeks starter ved 0, derfor lægger vi 1 til
        felt.setAttribute("aria-label", "Challenge " + (indeks + 1));

        // Indsætter den færdige challenge før feltet
        // Tilføj ny challenge
        tilfoejFelt.before(kopi);
    });
}