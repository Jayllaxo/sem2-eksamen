// AI-GENERERET AF CODEX – rangerer uddannelser og udfylder den fælles detalje-pop-up.


// HENTER ELEMENTER FRA HTML

// Finder den beholder, hvor de mest oplagte
// uddannelsesmatch skal vises.
const fremhaevedeAI = document.querySelector("[data-ai-match-gode]");

// Finder den beholder, hvor de mindre oplagte
// uddannelsesmatch skal vises.
const mindreOplagteAI = document.querySelector("[data-ai-match-mindre]");

// Finder vores fælles pop-up med information om uddannelserne.
const popoverAI = document.querySelector("#uddannelse-detaljer");



// BEREGNER UDDANNELSERNES INTERESSEMATCH

// Funktionen beregner, hvor godt en uddannelse
// matcher brugerens interesseprofil.
function interessePointAI(uddannelse) {

    // Hver uddannelse har en primær og en sekundær interesse.

    // De firkantede parenteser gør det muligt at hente
    // begge værdier fra listen og gemme dem i hver sin variabel.
    const [primaer, sekundaer] = uddannelse.interesser;

    // Den primære interesse ganges med 2,
    // da den skal vægte højere end den sekundære interesse.

    // Derefter lægges værdien for den sekundære interesse til.

    // Return sender den beregnede værdi tilbage,
    // så den kan bruges til at rangere uddannelserne.
    return swipeProfilAI.interesser[primaer] * 2 + swipeProfilAI.interesser[sekundaer];
}



// RANGERER UDDANNELSERNE

// Interesser afgør rækkefølgen. Ved lige mange interessepoint afgør demotalentet placeringen.

// De tre punktummer (...) kaldes spread operator.
// De bruges her til at lave en kopi af listen med uddannelser,
// så vi ikke ændrer rækkefølgen i den oprindelige liste.

// Sort sammenligner uddannelserne to ad gangen.
// A og b repræsenterer de to uddannelser, der sammenlignes.

// Vi trækker a's interessepoint fra b's interessepoint,
// så uddannelserne med flest point placeres først.

// || betyder "eller".
// Hvis uddannelserne har samme interessepoint,
// sammenlignes deres point fra demotalentprofilen i stedet.
const ranglisteAI = [...uddannelserAI].sort((a, b) =>
    interessePointAI(b) - interessePointAI(a) || demoTalenterAI[b.talent].point - demoTalenterAI[a.talent].point
);



// VISER INFORMATION OM DEN VALGTE UDDANNELSE

// Funktionen udfylder vores fælles pop-up med information
// om den uddannelse, som brugeren har trykket på.

// Uddannelse indeholder oplysningerne om den valgte uddannelse.

// MindreOplagt angiver, om uddannelsen tilhører
// de mest oplagte eller de mindre oplagte match.
function visUddannelseAI(uddannelse, mindreOplagt) {


    // HENTER UDDANNELSENS INTERESSER OG TALENT

    // Henter uddannelsens primære og sekundære interesse.
    const [primaer, sekundaer] = uddannelse.interesser;

    // Finder det talent fra demotalentprofilen,
    // som er knyttet til uddannelsen.
    const talent = demoTalenterAI[uddannelse.talent];


    // SAMMENSÆTTER INTERESSERNES NAVNE

    // Henter navnene på uddannelsens to interessekategorier.

    // ToLowerCase ændrer bogstaverne til små bogstaver,
    // så kategoriernes navne passer ind i en almindelig sætning.

    // Plus bruges til at sætte teksterne sammen.
    const temaer = swipeTemaerAI[primaer].navn.toLowerCase() + " og " + swipeTemaerAI[sekundaer].navn.toLowerCase();


    // UNDERSØGER HVILKE SVAR RESULTATET ER BASERET PÅ

    // Her bruges en ternary operator, som er en kort
    // måde at skrive en if/else-betingelse på.

    // Hvis demo er sand, bruges teksten "eksempelsvarene".
    // Ellers bruges teksten "dine Swipe-svar".

    // På den måde fremgår det, om resultatet er baseret
    // på eksempelsvar eller brugerens egne svar.
    const svar = swipeProfilAI.demo ? "eksempelsvarene" : "dine Swipe-svar";


    // FORKLARER UDDANNELSENS PLACERING

    // Sammensætter en forklaring på, hvorfor uddannelsen
    // ligger højt eller længere nede på listen.

    // Teksten afhænger af, hvilken gruppe
    // uddannelsen bliver vist i.

    // Hvis mindreOplagt er sand, vælges den første tekst.
    // Ellers vælges den anden tekst.
    const grund = mindreOplagt
        ? "Her fylder " + temaer + ". Ud fra " + svar + " og demotalentprofilen ligger forslaget længere nede på listen."
        : "Her fylder " + temaer + ". Ud fra " + svar + " og demotalentprofilen ligger forslaget højt på listen.";



    // UDFYLDER POP-UP-VINDUET

    // Finder overskriften i pop-up-vinduet
    // og indsætter navnet på den valgte uddannelse.
    popoverAI.querySelector("h2").textContent = uddannelse.navn;


    // Indsætter uddannelsens beskrivelse.
    // Data-attributten bruges til at finde det rigtige element.
    popoverAI.querySelector("[data-ai-beskrivelse]").textContent = uddannelse.beskrivelse;


    // Indsætter forklaringen på uddannelsens placering
    // blandt brugerens uddannelsesmatch.
    popoverAI.querySelector("[data-ai-match-grund]").textContent = grund;


    // Sammensætter en tekst, der giver et eksempel på,
    // hvordan det tilknyttede talent kan anvendes
    // i forbindelse med uddannelsen.
    popoverAI.querySelector("[data-ai-match-talent]").textContent =
        "Talent i demomodellen · " + talent.navn + " kan bruges til at " + uddannelse.opgave + ".";


    // Opdaterer linket til uddannelsens kilde,
    // så brugeren kan læse mere om den valgte uddannelse.
    popoverAI.querySelector("[data-ai-match-kilde]").href = uddannelse.kilde;

}


// OPRETTER UDDANNELSERNES SEKSKANTER

// Funktionen opretter automatisk en sekskantet knap
// til hver uddannelse, der skal vises på siden.

// Beholder er det HTML-element, hvor sekskanterne indsættes.

// Liste indeholder de uddannelser, der skal vises.

// MindreOplagt bruges til at bestemme,
// hvilken forklaring der skal vises i pop-up-vinduet.
function visSekskanterAI(beholder, liste, mindreOplagt) {


    // Opretter en variabel til den aktuelle række af sekskanter.

    // Vi bruger let, fordi variablen skal ændres,
    // hver gang der oprettes en ny række.
    let raekke;


    // For of gennemgår alle uddannelserne i listen.

    // Entries giver adgang til både uddannelsens placering
    // i listen og selve uddannelsens oplysninger.

    // Indeks starter ved 0.
    for (const [indeks, uddannelse] of liste.entries()) {


        // PLACERER SEKSKANTERNE I RÆKKER

        // Sekskanterne skifter mellem rækker med 3 og 2, som i Figma.

        // % kaldes modulo og finder resten af en division.

        // Ved at dividere indekset med 5 får vi et mønster,
        // der gentager sig fra 0 til 4.
        const position = indeks % 5;


        // Der oprettes en ny række ved position 0 og 3.

        // Det betyder, at den første række får 3 sekskanter,
        // mens den næste række får 2 sekskanter.

        // Derefter gentages mønstret.
        if (position === 0 || position === 3) {


            // CreateElement opretter et nyt HTML-element
            // gennem JavaScript.

            // Her oprettes en div til den nye række.
            raekke = document.createElement("div");


            // ClassName tildeler elementet en CSS-klasse,
            // så rækken kan styles i vores CSS-fil.
            raekke.className = "sekskant-raekke";


            // Append indsætter den nye række
            // i den tilhørende beholder på siden.
            beholder.append(raekke);

        }


        // OPRETTER EN KNAP TIL UDDANNELSEN

        // Opretter et nyt button-element gennem JavaScript.

        // Vi bruger en knap, fordi brugeren skal kunne
        // trykke på sekskanten og åbne en pop-up.
        const knap = document.createElement("button");


        // Angiver, at elementet er en almindelig knap.
        knap.type = "button";


        // Tildeler knappen dens CSS-klasser.

        // Match-sekskant bruges til sekskantens fælles udseende.

        // Den anden klasse bestemmes af uddannelsens
        // primære interessekategori.

        // På den måde får sekskanten en farve,
        // der passer til uddannelsens primære interesse.
        knap.className = "match-sekskant match-" + swipeTemaerAI[uddannelse.interesser[0]].sekskant;


        // Indsætter uddannelsens navn som tekst i sekskanten.
        knap.textContent = uddannelse.navn;



        // FORBINDER SEKSKANTEN MED POP-UP-VINDUET

        // SetAttribute tilføjer attributten popovertarget
        // til den nye knap.

        // Attributten henviser til id'et på vores fælles pop-up,
        // så vinduet åbnes, når brugeren trykker på sekskanten.
        knap.setAttribute("popovertarget", popoverAI.id);


        // AddEventListener lytter efter, om brugeren
        // trykker på knappen.

        // Når brugeren trykker, køres funktionen visUddannelseAI.

        // Funktionen indsætter oplysningerne om den valgte
        // uddannelse i vores fælles pop-up.
        knap.addEventListener("click", () => visUddannelseAI(uddannelse, mindreOplagt));


        // Indsætter den færdige knap i den aktuelle række.
        raekke.append(knap);

    }

}


// BESTEMMER ANTALLET AF UDDANNELSESMATCH

// Henter antallet af mest oplagte match fra HTML.

// Dataset giver adgang til elementets data-attributter.

// Number omdanner værdien fra tekst til et tal,
// så den kan bruges til at vælge et bestemt antal uddannelser.
const antalGodeAI = Number(fremhaevedeAI.dataset.aiMatchGode);


// Henter antallet af mindre oplagte match fra HTML.
const antalMindreAI = Number(mindreOplagteAI.dataset.aiMatchMindre);



// VISER DE MEST OPLAGTE MATCH

// Slice udvælger en bestemt del af listen
// uden at ændre den oprindelige liste.

// 0 betyder, at vi starter ved den første uddannelse,
// som har den højeste placering på ranglisten.

// AntalGodeAI bestemmer, hvor mange uddannelser der vises.

// False fortæller funktionen, at uddannelserne
// tilhører de mest oplagte match.
visSekskanterAI(fremhaevedeAI, ranglisteAI.slice(0, antalGodeAI), false);


// VISER DE MINDRE OPLAGTE MATCH

// Laveste først i begge visninger. Dermed bevarer de første tre deres placering.

// Et negativt tal i slice gør, at uddannelserne
// hentes fra slutningen af ranglisten.

// Reverse vender rækkefølgen om,
// så uddannelsen med den laveste placering vises først.

// True fortæller funktionen, at uddannelserne
// tilhører de mindre oplagte match.
visSekskanterAI(mindreOplagteAI, ranglisteAI.slice(-antalMindreAI).reverse(), true);