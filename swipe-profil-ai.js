// AI-GENERERET AF CODEX – prøvemodel til åbent og forståeligt uddannelsesmatch.

// Svarene gemmes kun midlertidigt i den aktuelle browserfane.

// Navnet på den nøgle, som vi bruger til at gemme
// og finde brugerens svar i browserens sessionStorage.
const swipeSvarNoegleAI = "pyt-swipe-svar-ai";


// DE FIRE OVERORDNEDE INTERESSETEMAER

// Her opretter vi et objekt, som indeholder
// vores fire overordnede interessekategorier.

// Hvert tema indeholder et navn, en farvekode,
// en farve til sekskanterne, tilhørende underkategorier
// og en beskrivelse af brugerens interesse.

// Kategorierne henviser til data-kategori i swipe.html.
// På den måde kan vi samle svarene fra de 10 underkategorier
// i fire overordnede interessekategorier.
const swipeTemaerAI = {

    mennesker: {
        navn: "Mennesker",
        farve: "#b52e68",
        sekskant: "magenta",
        kategorier: ["sociale-relationer", "omsorg"],
        interesse: "samarbejde og andre menneskers trivsel",
    },

    kreativitet: {
        navn: "Kreativitet",
        farve: "#7843b5",
        sekskant: "lilla",
        kategorier: ["kreativitet", "frihed"],
        interesse: "kreative idéer og frihed til at prøve nyt",
    },

    handling: {
        navn: "Handling",
        farve: "#345bc4",
        sekskant: "blaa",
        kategorier: ["problemloesning", "praktisk-arbejde", "laering"],
        interesse: "at lære nyt og løse konkrete problemer",
    },

    ambition: {
        navn: "Ambition",
        farve: "#28764b",
        sekskant: "groen",
        kategorier: ["struktur", "ledelse", "konkurrence"],
        interesse: "at skabe struktur og arbejde mod et mål",
    },

};


// DEMOTALENTPROFIL

// De faste eksempelværdier kommer fra kortet på forsiden.

// Vi anvender en demotalentprofil, da vores prototype
// ikke er koblet sammen med Play Your Talents rigtige talenttest.

// Hvert talent indeholder et navn, point, en farve
// og en beskrivelse af talentets styrke.

// Oplysningerne bruges til talentdiagrammet,
// resultatbeskrivelsen og uddannelsesmatchene.
const demoTalenterAI = {

    taenkende: {
        navn: "Tænkende",
        point: 4,
        farve: "#32c4df",
        styrke: "at undersøge detaljer og se sammenhænge"
    },

    relaterende: {
        navn: "Relaterende",
        point: 2,
        farve: "#09c9a8",
        styrke: "at forstå andre og skabe tillid"
    },

    fremaddrivende: {
        navn: "Fremaddrivende",
        point: 2,
        farve: "#c47bf5",
        styrke: "at tage initiativ og skabe fremdrift"
    },

    paavirkende: {
        navn: "Påvirkende",
        point: 2,
        farve: "#ffd041",
        styrke: "at engagere og formidle"
    },

};


// HENTER BRUGERENS GEMTE SVAR

// Funktionen henter de svar, som brugeren tidligere
// har afgivet i Swipe Your Talent.
function laesSwipeSvarAI() {

    // Try og catch bruges til at håndtere eventuelle fejl.
    // Hvis der opstår en fejl i try, udføres catch i stedet.
    try {

        // SessionStorage gemmer oplysninger midlertidigt
        // i den aktuelle browsersession i fanen.

        // GetItem henter de gemte oplysninger ved hjælp af nøglen.

        // JSON.parse omdanner den gemte tekst tilbage
        // til et JavaScript-objekt.
        const resultat = JSON.parse(sessionStorage.getItem(swipeSvarNoegleAI));


        // Array.isArray undersøger, om svarene ligger i en liste.

        // ?. gør det muligt at undersøge resultatet,
        // uden at der opstår en fejl, hvis resultatet ikke findes.

        // Hvis der findes en liste med svar, returneres resultatet.
        // Ellers returneres null, som betyder, at der ikke er en værdi.
        return Array.isArray(resultat?.svar) ? resultat : null;

    } catch {

        // Hvis svarene ikke kan hentes eller læses,
        // returneres null, så resten af løsningen kan fortsætte.
        return null;

    }

}


// UNDERSØGER OM TESTEN ER GENNEMFØRT

// Funktionen undersøger, om brugeren har besvaret
// alle udsagn i Swipe Your Talent.
function swipeErFaerdigAI(resultat) {

    // && betyder "og".
    // Alle betingelser skal være opfyldt, før testen
    // betragtes som gennemført.

    // Resultatet skal eksistere.
    // Antallet af udsagn skal være større end 0.
    // Antallet af registrerede svar skal passe
    // med det samlede antal udsagn.

    // Filter(Boolean) fjerner tomme værdier fra listen.
    // Length finder antallet af registrerede svar.
    return resultat && resultat.antal > 0 && resultat.svar.filter(Boolean).length === resultat.antal;

}


// OPDATERER SWIPE-KNAPPEN PÅ FORSIDEN

// Finder knappen på forsiden ved hjælp af dens data-attribut.
const forsideSwipeAI = document.querySelector("[data-ai-swipe-forside]");


// Undersøger, om knappen findes på den aktuelle side.
// Vi gør dette, fordi JavaScript-filen genbruges på flere sider.
if (forsideSwipeAI) {

    // Finder teksten inde i knappen.
    const tekst = forsideSwipeAI.querySelector("span");

    // Gemmer knappens oprindelige tekst.
    const startTekst = tekst.textContent;

    // GetAttribute henter knappens oprindelige link.
    const startLink = forsideSwipeAI.getAttribute("href");


    // Pageshow registrerer, når siden vises.
    // Det gælder også, når brugeren vender tilbage
    // til siden via browserens tilbageknap.
    window.addEventListener("pageshow", () => {

        // Henter brugerens svar og undersøger,
        // om testen er gennemført.
        const faerdig = swipeErFaerdigAI(laesSwipeSvarAI());


        // Hvis testen er gennemført, fører knappen
        // direkte til resultatsiden.

        // Ellers beholdes knappens oprindelige link.
        forsideSwipeAI.href = faerdig ? "resultat.html" : startLink;


        // Opdaterer knappens tekst afhængigt af,
        // om brugeren har gennemført testen.
        tekst.textContent = faerdig ? "Se dit resultat" : startTekst;

    });

}


// GEMMER BRUGERENS SVAR

// Funktionen modtager fire oplysninger:

// Nummer: Nummeret på det aktuelle udsagn.
// Antal: Det samlede antal udsagn i testen.
// Kategori: Den kategori, som udsagnet tilhører.
// Point: Værdien af brugerens svar.
function gemSwipeSvarAI(nummer, antal, kategori, point) {

    // Henter eventuelle tidligere gemte svar.
    const tidligere = laesSwipeSvarAI();


    // Hvis antallet af udsagn stadig er det samme,
    // genbruges brugerens tidligere svar.

    // Ellers oprettes en ny, tom liste.
    const svar = tidligere?.antal === antal ? tidligere.svar : [];


    // Svarer man om, erstatter det nye svar det gamle på samme plads i listen.

    // JavaScript-lister starter ved 0.
    // Derfor trækker vi 1 fra udsagnets nummer.

    // Hvert svar gemmes som et objekt,
    // der indeholder kategorien og brugerens point.
    svar[nummer - 1] = { kategori, point };


    try {

        // JSON.stringify omdanner vores objekt til tekst,
        // da sessionStorage kun kan gemme tekstværdier.

        // SetItem gemmer oplysningerne i browserens sessionStorage
        // under den nøgle, vi har oprettet øverst i koden.
        sessionStorage.setItem(swipeSvarNoegleAI, JSON.stringify({ antal, svar }));

    } catch {

        // Hvis browseren blokerer lageret, vises den mærkede eksempelprofil.

    }

}


// OPDATERER STARTKNAPPEN PÅ INTRODUKTIONSSIDEN

// Finder knappen "Start din interesserejse".
const startSwipeAI = document.querySelector("[data-ai-swipe-start]");


// Undersøger, om knappen findes på den aktuelle side.
if (startSwipeAI) {

    // Læs fremdriften, også når man vender tilbage via browserens tilbageknap.
    window.addEventListener("pageshow", () => {

        // Henter brugerens tidligere svar.
        const resultat = laesSwipeSvarAI();

        // Finder teksten inde i startknappen.
        const tekst = startSwipeAI.querySelector("span");


        // Som udgangspunkt starter testen ved første udsagn.
        startSwipeAI.href = "swipe.html#spm-1";
        tekst.textContent = "Start din interesserejse";


        // Some(Boolean) undersøger, om der findes
        // mindst ét registreret svar i listen.

        // ! betyder "ikke".

        // Hvis brugeren endnu ikke har besvaret et udsagn,
        // afsluttes funktionen med return.
        if (!resultat?.svar.some(Boolean)) return;


        // FindIndex finder placeringen af det første
        // udsagn, som mangler et svar.

        // Hvis der ikke findes en tom plads i listen,
        // returnerer findIndex værdien -1.
        const manglendeSvar = resultat.svar.findIndex((svar) => !svar);


        // Hvis der ikke findes et manglende svar i listen,
        // bruges listens længde.

        // Ellers bruges placeringen af det første manglende svar.
        const besvaret = manglendeSvar === -1 ? resultat.svar.length : manglendeSvar;



        // Hvis brugeren har gennemført testen,
        // ændres knappen, så den fører til resultatet.
        if (swipeErFaerdigAI(resultat)) {

            startSwipeAI.href = "resultat.html";
            tekst.textContent = "Se dit resultat";


            // Hvis brugeren ikke er færdig,
            // ændres knappen, så testen kan fortsættes.
        } else {

            // Lægger 1 til, da udsagnene starter ved 1,
            // mens placeringerne i JavaScript-listen starter ved 0.
            startSwipeAI.href = "swipe.html#spm-" + (besvaret + 1);

            tekst.textContent = "Fortsæt din interesserejse";

        }

    });

}


// TAG TESTEN IGEN

// Først et tryk på Tag testen igen sletter svarene i fanen.

// Finder linket til at tage testen igen på resultatsiden.
const tagTestIgenAI = document.querySelector("[data-ai-swipe-igen]");


// ?. gør, at eventListener kun tilføjes,
// hvis linket findes på den aktuelle side.
tagTestIgenAI?.addEventListener("click", () => {

    try {

        // RemoveItem fjerner de tidligere gemte svar
        // fra sessionStorage.

        // På den måde kan brugeren starte testen forfra
        // uden at genbruge sine tidligere svar.
        sessionStorage.removeItem(swipeSvarNoegleAI);

    } catch {

        // Swipe kan åbnes, selv om browseren blokerer lageret.

    }

});


// REGISTRERER SVAR FRA SVARKNAPPERNE

// Finder sektionen med spørgsmålskortet i swipe.html.
const swipeTrinAI = document.querySelector("#swipe-trin");


// Koden udføres kun, hvis spørgsmålskortet findes.
if (swipeTrinAI) {

    // Henter alle udsagn fra vores HTML-template.
    const udsagnAI = document.querySelector("#swipe-indhold").content.querySelectorAll("ol li");


    // For of gennemgår alle svarknapper,
    // som har data-attributten data-ai-svar.

    // Det er knapperne Nej, Ved ikke og Ja.
    for (const knap of swipeTrinAI.querySelectorAll("[data-ai-svar]")) {


        // Lytter efter, om brugeren trykker på en svarknap.
        knap.addEventListener("click", () => {


            // Henter nummeret på det aktuelle udsagn.

            // Nummeret er blevet indsat i data-attributten
            // gennem vores anden JavaScript-fil, swipe.js.

            // Number omdanner værdien fra tekst til et tal.
            const nummer = Number(swipeTrinAI.dataset.aiSpoergsmaal);


            // Kalder funktionen, som gemmer brugerens svar.

            // Sender udsagnets nummer, det samlede antal udsagn,
            // udsagnets kategori og værdien af brugerens svar.

            // Nej = 0 point.
            // Ved ikke = 1 point.
            // Ja = 2 point.
            gemSwipeSvarAI(nummer, udsagnAI.length, udsagnAI[nummer - 1].dataset.kategori, Number(knap.dataset.aiSvar));

        });

    }

}


// BEREGNER BRUGERENS INTERESSEPROFIL

// Funktionen beregner brugerens resultat
// ud fra de registrerede svar.
function beregnSwipeProfilAI() {

    // Henter brugerens gemte svar.
    const resultat = laesSwipeSvarAI();

    // Undersøger, om alle udsagn er besvaret.
    const klar = swipeErFaerdigAI(resultat);


    // Disse værdier fungerer som en eksempelprofil,
    // hvis brugeren endnu ikke har gennemført testen.

    // Værdierne erstattes af brugerens egne resultater,
    // når testen er gennemført.
    const interesser = {
        mennesker: 25,
        kreativitet: 92,
        handling: 65,
        ambition: 50
    };


    // Beregner kun en personlig interesseprofil,
    // hvis brugeren har gennemført hele testen.
    if (klar) {


        // Object.entries gør det muligt at gennemgå
        // både navnet og oplysningerne for hvert interessetema.

        // Id er temaets nøgle, eksempelvis mennesker.
        // Tema indeholder oplysningerne om interessekategorien.
        for (const [id, tema] of Object.entries(swipeTemaerAI)) {


            // Filter udvælger de svar, der tilhører
            // det aktuelle interessetema.

            // Includes undersøger, om udsagnets kategori
            // findes blandt temaets tilhørende underkategorier.
            const svar = resultat.svar.filter((svar) => tema.kategorier.includes(svar.kategori));


            // Ja giver 2, ved ikke 1 og nej 0. Divider med maksimum, så grupperne kan sammenlignes.

            // Reduce lægger alle pointene i kategorien sammen.

            // Sum er den samlede værdi undervejs i beregningen.
            // 0 angiver, at beregningen starter ved 0 point.
            const point = svar.reduce((sum, svar) => sum + svar.point, 0);


            // Beregner resultatet på en skala fra 0 til 100.

            // Svar.length finder antallet af udsagn i kategorien.

            // Antallet ganges med 2, fordi hvert udsagn
            // maksimalt kan give 2 point.

            // De opnåede point divideres med det maksimale antal
            // point og ganges med 100.

            // Math.round afrunder resultatet til et helt tal.

            // Hvis der ikke findes nogen svar i kategorien,
            // sættes resultatet til 0.
            interesser[id] = svar.length ? Math.round(point / (svar.length * 2) * 100) : 0;

        }

    }


    // Returnerer de fire interesseværdier.

    // Demo angiver, om resultatet er baseret på eksempelsvar.

    // !klar betyder, at testen ikke er gennemført.
    return { interesser, demo: !klar };

}


// OPRETTER DEN SAMLEDE INTERESSEPROFIL

// Kalder funktionen og gemmer resultatet i swipeProfilAI.

// Denne variabel bruges også i swipe-match-ai.js
// til at rangere uddannelserne.
const swipeProfilAI = beregnSwipeProfilAI();



// VISER ELLER SKJULER LINKET TIL AT TAGE TESTEN IGEN

// Undersøger først, om linket findes på siden.
if (tagTestIgenAI) {

    // Hvis resultatet er en eksempelprofil, skjules linket.

    // Hvis brugeren har gennemført testen,
    // bliver linket synligt.
    tagTestIgenAI.hidden = swipeProfilAI.demo;

}


// TEGNER RINGDIAGRAMMERNE

// Funktionen bruges til både interesseprofilens
// og demotalentprofilens ringdiagram.

// Element er det HTML-element, hvor diagrammet skal vises.
// Grupper indeholder kategoriernes navne og farver.
// Point indeholder værdierne for de forskellige kategorier.
function tegnRingAI(element, grupper, point) {


    // Object.values henter alle værdierne fra point-objektet.

    // Reduce lægger værdierne sammen,
    // så vi får den samlede sum af alle kategorierne.
    const sum = Object.values(point).reduce((sum, tal) => sum + tal, 0);


    // Angiver, hvor den første farve starter i diagrammet.
    // Diagrammet starter ved 0 procent.
    let start = 0;


    // Opretter en tom liste, som skal indeholde
    // farverne og deres placeringer i ringdiagrammet.
    const farver = [];



    // Gennemgår alle kategorierne i diagrammet.
    for (const [id, gruppe] of Object.entries(grupper)) {


        // Beregner, hvor stor en del af diagrammet
        // den aktuelle kategori skal fylde.

        // Kategoriens point divideres med den samlede sum
        // og ganges med 100.

        // Start lægges til, så farven fortsætter
        // fra den foregående farves slutposition.

        // Hvis summen er 0, sættes slutpositionen til 0.
        const slut = sum ? start + point[id] / sum * 100 : 0;


        // Undersøger, om kategorien fylder noget i diagrammet.
        // Hvis værdien er 0, tilføjes der ikke et farveområde.
        if (slut > start) {


            // Push tilføjer værdier til listen.

            // Her tilføjes farvens start- og slutposition,
            // så CSS ved, hvor stor en del af cirklen
            // den enkelte farve skal fylde.
            farver.push(gruppe.farve + " " + start + "%", gruppe.farve + " " + slut + "%");

        }


        // Den aktuelle farves slutposition bliver
        // startpositionen for den næste farve.
        start = slut;

    }


    // VISUALISERER DIAGRAMMET MED CSS

    // Conic-gradient er en CSS-funktion,
    // som fordeler farver rundt om et centrum.

    // Join samler alle farverne og deres placeringer
    // til én tekst med kommaer imellem.

    // JavaScript indsætter denne tekst direkte
    // som baggrund på HTML-elementet.

    // Hvis der ikke er nogen farver at vise,
    // får diagrammet en neutral grå baggrund.
    element.style.background = farver.length ? "conic-gradient(" + farver.join(", ") + ")" : "#e4e9ef";


    // TILGÆNGELIGHED

    // Map gennemgår kategorierne og laver en tekst
    // med hver kategoris navn og resultatværdi.

    // Join samler teksterne med kommaer imellem.

    // SetAttribute indsætter teksten i diagrammets aria-label,
    // så skærmlæsere kan formidle de forskellige resultatværdier.
    element.setAttribute("aria-label", Object.entries(grupper).map(([id, gruppe]) => gruppe.navn + " " + point[id]).join(", "));

}


// VISER INTERESSEPROFILENS RINGDIAGRAM

// Finder HTML-elementet med data-ai-interesse-ring.
const interesseRingAI = document.querySelector("[data-ai-interesse-ring]");


// Hvis diagrammet findes på siden,
// kaldes funktionen tegnRingAI.

// Funktionen modtager HTML-elementet,
// interessekategorierne og brugerens resultat.
if (interesseRingAI) {

    tegnRingAI(interesseRingAI, swipeTemaerAI, swipeProfilAI.interesser);

}


// VISER DEMOTALENTPROFILENS RINGDIAGRAM

// Finder HTML-elementet med data-ai-talent-ring.
const talentRingAI = document.querySelector("[data-ai-talent-ring]");


// Undersøger, om talentdiagrammet findes på siden.
if (talentRingAI) {


    // Object.entries henter alle talenterne
    // og deres tilhørende oplysninger.

    // Map udvælger talentets id og point.

    // Object.fromEntries omdanner listen til et nyt objekt,
    // som kun indeholder talenternes point.

    // På den måde får vi de værdier,
    // som funktionen tegnRingAI skal bruge.
    const talentPoint = Object.fromEntries(Object.entries(demoTalenterAI).map(([id, talent]) => [id, talent.point]));


    // Kalder den samme funktion, som bruges til interesseprofilen.

    // På den måde genbruger vi koden til begge diagrammer,
    // selvom diagrammerne indeholder forskellige værdier.
    tegnRingAI(talentRingAI, demoTalenterAI, talentPoint);

}


// VISER INTERESSEPROFILENS PROCENTVÆRDIER

// Finder alle HTML-elementer med data-ai-interesse-tal.

// For of gennemgår elementerne ét ad gangen.
for (const tal of document.querySelectorAll("[data-ai-interesse-tal]")) {


    // Dataset fortæller, hvilken interessekategori
    // det enkelte HTML-element tilhører.

    // Henter kategoriens resultat fra swipeProfilAI
    // og tilføjer et procenttegn til teksten.
    tal.textContent = swipeProfilAI.interesser[tal.dataset.aiInteresseTal] + " %";

}


// VISER DEMOTALENTPROFILENS POINT

// Finder alle HTML-elementer med data-ai-talent-tal.
for (const tal of document.querySelectorAll("[data-ai-talent-tal]")) {


    // Finder det tilhørende talent i demotalentprofilen
    // og indsætter talentets point i HTML-elementet.
    tal.textContent = demoTalenterAI[tal.dataset.aiTalentTal].point;

}


// VISER HVAD RESULTATET ER BASERET PÅ

// Finder alle HTML-elementer med data-ai-profil-kilde.

// Formålet er at gøre det tydeligt for brugeren,
// om resultatet er baseret på eksempelsvar eller egne svar.
for (const note of document.querySelectorAll("[data-ai-profil-kilde]")) {


    // Hvis demo er sand, vises teksten om eksempelsvar.

    // Ellers vises teksten om brugerens egne Swipe-svar.

    // Begge tekster gør opmærksom på,
    // at talentprofilen er en demotalentprofil.
    note.textContent = swipeProfilAI.demo
        ? "AI-prøvevisning · Eksempelsvar og demotalentprofil"
        : "AI-prøvevisning · Dine Swipe-svar og en demotalentprofil";

}


// SKRIFTLIG OPSUMMERING AF BRUGERENS RESULTAT

// Finder HTML-elementet, hvor den skriftlige
// opsummering af interesseprofilen skal vises.
const profiltekstAI = document.querySelector("[data-ai-profiltekst]");


// Undersøger, om elementet findes på siden.
if (profiltekstAI) {


    // FINDER DE TO HØJESTE INTERESSEKATEGORIER

    // Object.keys henter navnene på de fire interessekategorier.

    // Sort sorterer kategorierne efter deres resultatværdi.

    // Ved at trække a's værdi fra b's værdi
    // placeres kategorierne med de højeste værdier først.

    // Foerste og anden gemmer de to øverste kategorier.
    const [foerste, anden] = Object.keys(swipeTemaerAI)
        .sort((a, b) => swipeProfilAI.interesser[b] - swipeProfilAI.interesser[a]);



    // UNDERSØGER OM BRUGEREN HAR EN TYDELIG INTERESSE

    // Hvis den højeste interesseværdi er under 50,
    // eller de to højeste værdier er ens,
    // vises en mere generel opsummering.

    // || betyder "eller".
    // === undersøger, om to værdier er ens.
    if (swipeProfilAI.interesser[foerste] < 50 || swipeProfilAI.interesser[foerste] === swipeProfilAI.interesser[anden]) {


        // Viser en bred beskrivelse, så vi ikke udpeger
        // én bestemt interesse som brugerens primære interesse.
        profiltekstAI.textContent = "Dine Swipe-svar peger bredt. Brug forslagene til at undersøge, hvilke fag og arbejdsformer du bliver mest nysgerrig på.";


    } else {


        // HENTER DEN MEST FREMTREDENDE INTERESSE

        // Finder den tilhørende beskrivelse
        // fra vores objekt med interessekategorier.
        const interesse = swipeTemaerAI[foerste].interesse;


        // Henter beskrivelsen af det tænkende talent
        // fra vores faste demotalentprofil.
        const styrke = demoTalenterAI.taenkende.styrke;


        // SAMMENSÆTTER RESULTATTEKSTEN

        // Undersøger først, om resultatet er baseret
        // på eksempelsvar eller brugerens egne svar.

        // Derefter sættes teksten sammen med brugerens
        // mest fremtrædende interesse og en beskrivelse
        // af styrken fra demotalentprofilen.

        // TextContent indsætter den færdige tekst på resultatsiden.
        profiltekstAI.textContent = (swipeProfilAI.demo ? "Eksempelsvarene" : "Dine Swipe-svar")
            + " peger på en interesse for " + interesse + ". Demotalentprofilen peger på en styrke i " + styrke + ".";

    }

}