// Find målets id i adressen, fx ?maal=arbejdsmiljoe. || giver et valg, hvis id'et mangler.
const soegning = new URLSearchParams(window.location.search);
const valgtId = soegning.get("maal") || "passende-uddannelse";

// querySelector finder HTML-elementet. .content giver adgang til indholdet i <template>.
const maalListe = document.querySelector("#maal-liste").content;
const valgtMaal = maalListe.getElementById(valgtId);

if (valgtMaal) {
    visMaal();
} else {
    // Ved et ukendt id viser browseren oversigten over målkategorier.
    window.location.replace("maal.html");
}

function visMaal() {
    // closest finder målets kategoriliste. dataset læser listens data-attributter.
    const kategori = valgtMaal.closest("ul");
    document.querySelector("#tilbage-til-kategori").href = kategori.dataset.kategori + ".html";
    document.querySelector("#maal-navn").value = valgtMaal.querySelector("span").textContent;
    document.querySelector("#maal-sekskant").src =
        "assets/figma/sekskant-" + kategori.dataset.farve + ".svg";

    // Klassen giver et mere kompakt udseende, hvis der er 0 forslag.
    const challenges = valgtMaal.querySelectorAll("li");
    document.querySelector("#aktiver-side").classList.toggle("side-aktiver-tom", challenges.length === 0);
    const skabelon = document.querySelector("#challenge-skabelon");
    const tilfoejFelt = document.querySelector("#tilfoej-challenge");

    // forEach laver ét felt for hvert forslag. cloneNode(true) kopierer også indholdet.
    challenges.forEach((challenge, indeks) => {
        const kopi = skabelon.content.cloneNode(true);
        const felt = kopi.querySelector("textarea");
        felt.value = challenge.textContent;
        felt.rows = Number(challenge.dataset.raekker);
        felt.setAttribute("aria-label", "Challenge " + (indeks + 1));
        tilfoejFelt.before(kopi);
    });
}
