// HENTER ELEMENTER FRA HTML

// Const bruges til at oprette variabler, som ikke skal tildeles en ny værdi.
// Document.querySelector finder et bestemt element i vores HTML.
// # efterfølges af det id, som elementet har i HTML.

const introduktion = document.querySelector("#introduktion");
const aabnIntroduktion = document.querySelector("#aabn-introduktion");
const skjulIntroduktion = document.querySelector("#skjul-introduktion");


// NØGLER TIL LAGRING

// Vi opretter to nøgler, som bruges til at gemme
// og finde brugerens valg i browserens lager.

const skjulNoegle = "pyt-skjul-introduktion";
const setNoegle = "pyt-introduktion-set";


// UNDERSØGER OM BRUGEREN HAR SET INTRODUKTIONEN

// LocalStorage gemmer information mellem brugerens besøg,
// også når browseren lukkes.

// SessionStorage gemmer information i den aktuelle browserfane,
// indtil fanen lukkes.

// Let bruges, fordi variablens værdi kan ændres undervejs.
// False betyder, at introduktionen som udgangspunkt ikke er set.

let setIFanen = false;


// Try og catch bruges til at håndtere eventuelle fejl.
// Try forsøger at udføre koden.
// Catch fanger en fejl, hvis koden ikke kan udføres.

try {

    // GetItem henter det valg, der tidligere er gemt i localStorage.
    // === sammenligner den gemte værdi med teksten "ja".
    // Hvis værdien er "ja", bliver afkrydsningsfeltet krydset af.

    skjulIntroduktion.checked = localStorage.getItem(skjulNoegle) === "ja";


    // Undersøger om brugeren allerede har set introduktionen
    // i den aktuelle browserfane.

    setIFanen = sessionStorage.getItem(setNoegle) === "ja";

} catch {

    // Hvis browseren blokerer adgangen til lageret,
    // kan resten af koden stadig forsøge at køre.

}


// ÅBNER INTRODUKTIONSVINDUET

// AddEventListener lytter efter en bestemt handling.
// Click betyder, at funktionen udføres, når brugeren trykker på knappen.

// ?. sikrer, at vi kun tilføjer funktionen,
// hvis åbningsknappen findes i HTML.

// ShowModal åbner introduktionen som et dialogvindue,
// der placeres oven på sidens øvrige indhold.

aabnIntroduktion?.addEventListener("click", () => introduktion.showModal());


// NÅR BRUGEREN LUKKER INTRODUKTIONEN

// Lytter efter close, som udløses, når dialogvinduet lukkes.

introduktion.addEventListener("close", () => {

    // Flytter fokus tilbage til knappen, der åbner introduktionen.
    // PreventScroll forhindrer siden i at scrolle automatisk.
    // Dette hjælper blandt andet brugere, der navigerer med tastaturet.

    aabnIntroduktion?.focus({ preventScroll: true });

    try {

        // SetItem gemmer information i browserens lager.
        // Vi gemmer værdien "ja" i sessionStorage,
        // så browseren kan huske, at introduktionen er blevet lukket
        // i den aktuelle fane.

        sessionStorage.setItem(setNoegle, "ja");

    } catch {

        // Hvis lageret ikke er tilgængeligt,
        // kan browseren ikke huske, at introduktionen er blevet lukket.

    }
});


// AFKRYDSNINGSFELTET "VIS IKKE IGEN"

// Change lytter efter ændringer i afkrydsningsfeltet.
// Funktionen udføres, når brugeren sætter eller fjerner fluebenet.

skjulIntroduktion.addEventListener("change", () => {

    try {

        // Checked undersøger, om afkrydsningsfeltet er krydset af.

        // ? og : fungerer som en kort udgave af if og else.
        // Hvis feltet er krydset af, bliver værdien "ja".
        // Hvis feltet ikke er krydset af, bliver værdien "nej".

        const valg = skjulIntroduktion.checked ? "ja" : "nej";


        // Gemmer brugerens valg i localStorage,
        // så valget også huskes ved fremtidige besøg.

        localStorage.setItem(skjulNoegle, valg);

    } catch {

        // Hvis lageret ikke er tilgængeligt,
        // kan browseren ikke huske brugerens valg.

    }
});


// AUTOMATISK ÅBNING AF INTRODUKTIONEN

// If undersøger, om en bestemt betingelse er opfyldt.

// ! betyder "ikke".
// && betyder "og", hvilket betyder,
// at begge betingelser skal være opfyldt.

// Introduktionen åbnes automatisk, hvis brugeren:
// 1. Ikke allerede har set introduktionen i den aktuelle fane.
// 2. Ikke har krydset "Vis ikke igen" af.

if (!setIFanen && !skjulIntroduktion.checked) {

    introduktion.showModal();

}