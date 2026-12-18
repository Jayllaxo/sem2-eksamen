// HENTER ELEMENTER FRA HTML

// Henter vores template fra HTML.
// Content giver adgang til indholdet inde i skabelonen.
const swipeIndhold = document.querySelector("#swipe-indhold").content;

// Henter alle 30 udsagn fra den ordnede liste i vores template.
// QuerySelectorAll bruges, når vi skal hente flere elementer.
const udsagn = swipeIndhold.querySelectorAll("ol li");

// Henter sektionen, som indeholder spørgsmålskortet.
const swipeTrin = document.querySelector("#swipe-trin");

// Henter progressionsbaren.
const fremdrift = document.querySelector(".swipe-fremdrift progress");

// Henter teksten, som viser, hvor langt brugeren er nået.
const fremdriftTekst = document.querySelector(".swipe-fremdrift span");

// Henter knappen, som fører tilbage til det forrige udsagn.
const forrige = document.querySelector("#forrige-sporgsmaal");

// Henter alle tre svarknapper: Nej, Ved ikke og Ja.
const svar = document.querySelectorAll(".swipe-svar");



// FUNKTION TIL VISNING AF UDSAGN

// Funktionen samler den kode, der skal udføres,
// hver gang brugeren navigerer til et nyt udsagn.
function visSporgsmaal() {

    // HENTER NUMMERET PÅ DET AKTUELLE UDSAGN

    // Window.location.hash henter den del af URL'en,
    // som står efter og inklusive #, eksempelvis #spm-1.
    const hash = window.location.hash;

    // Replace fjerner teksten #spm-, så kun nummeret er tilbage.
    // Number omdanner teksten til et tal.
    // Vi bruger let, da nummerets værdi kan ændres.
    let nummer = Number(hash.replace("#spm-", ""));


    // Undersøger, om URL'en og nummeret er gyldige.
    // !== betyder "er ikke lig med".
    // || betyder "eller".
    // ! betyder "ikke".

    // Hvis URL'en er forkert, eller udsagnet ikke findes,
    // starter testen ved det første udsagn.
    if (hash !== "#spm-" + nummer || !udsagn[nummer - 1]) {
        nummer = 1;
    }


    // FINDER DET AKTUELLE UDSAGN OG DETS KATEGORI

    // AI-GENERERET AF CODEX: Giv svarregistreringen nummeret på det viste spørgsmål.

    // Dataset giver JavaScript adgang til HTML's data-attributter.
    // Her gemmes nummeret på det aktuelle udsagn i en data-attribut,
    // så svarregistreringen kan identificere udsagnet.
    swipeTrin.dataset.aiSpoergsmaal = nummer;


    // Lister starter ved 0 i JavaScript.
    // Derfor trækker vi 1 fra nummeret,
    // så udsagn 1 findes på plads 0 i listen.
    const aktuelt = udsagn[nummer - 1];


    // Henter værdien fra udsagnets data-kategori i HTML.
    // Eksempelvis kreativitet eller sociale-relationer.
    const kategoriId = aktuelt.dataset.kategori;


    // Finder kategorien i vores template ved hjælp af dens id.
    // Kategorien indeholder både en overskrift og et billede.
    const kategori = swipeIndhold.getElementById(kategoriId);



    // OPDATERER INDHOLDET PÅ SPØRGSMÅLSKORTET

    // TextContent bruges til at ændre teksten i et HTML-element.
    // Her indsættes overskriften fra den aktuelle kategori.
    document.querySelector(".swipe-kategori").textContent = kategori.textContent;


    // Henter billedets filnavn fra kategoriens data-billede.
    // Filnavnet sættes sammen med stien til vores billedmappe.
    // Src ændres, så det rigtige billede vises på kortet.
    document.querySelector(".swipe-billede").src = "assets/figma/" + kategori.dataset.billede;


    // Indsætter det aktuelle udsagn på spørgsmålskortet.
    // Trim fjerner eventuelle overflødige mellemrum
    // i begyndelsen og slutningen af teksten.
    document.querySelector(".swipe-sporgsmaal").textContent = aktuelt.textContent.trim();



    // TILPASSER DESIGNET EFTER KATEGORIEN

    // ClassList.toggle tilføjer en CSS-klasse,
    // hvis betingelsen er sand, og fjerner den, hvis den er falsk.

    // === undersøger, om to værdier er ens.

    // Klassen swipe-to tilføjes, når kategorien er kreativitet.
    swipeTrin.classList.toggle("swipe-to", kategoriId === "kreativitet");

    // Klassen swipe-tre tilføjes, når kategorien er problemløsning.
    // På den måde kan vi tilpasse bestemte kategoriers udseende i CSS.
    swipeTrin.classList.toggle("swipe-tre", kategoriId === "problemloesning");



    // OPDATERER PROGRESSIONSBAREN

    // Length finder antallet af udsagn i vores liste.
    // Progressionsbarens maksimum tilpasses derfor automatisk,
    // hvis vi tilføjer eller fjerner udsagn.
    fremdrift.max = udsagn.length;


    // Opdaterer progressionsbarens værdi
    // efter nummeret på det aktuelle udsagn.
    fremdrift.value = nummer;


    // Sætter nummeret og det samlede antal udsagn sammen til en tekst.
    // Eksempelvis "5 af 30".
    fremdriftTekst.textContent = nummer + " af " + udsagn.length;


    // SetAttribute ændrer en attribut på et HTML-element.
    // Her opdaterer vi aria-label, så skærmlæsere
    // også kan informere brugeren om progressionen.
    fremdrift.setAttribute("aria-label", "Spørgsmål " + fremdriftTekst.textContent);



    // NAVIGATION TIL FORRIGE UDSAGN

    // Her bruges en ternary operator, som er en kort måde
    // at skrive en if/else-betingelse på.

    // ? vælger den første mulighed, hvis betingelsen er sand.
    // : vælger den anden mulighed, hvis betingelsen er falsk.

    // Hvis brugeren er ved første udsagn,
    // fører tilbageknappen til introduktionssiden.

    // Ellers trækkes 1 fra nummeret,
    // så brugeren kommer tilbage til det forrige udsagn.
    forrige.href = nummer === 1 ? "swipe-intro.html" : "#spm-" + (nummer - 1);


    // Opdaterer tilbageknappens aria-label,
    // så dens beskrivelse passer til dens aktuelle funktion.
    forrige.setAttribute("aria-label", nummer === 1 ? "Tilbage til introduktionen" : "Forrige spørgsmål");



    // NAVIGATION TIL NÆSTE UDSAGN

    // Undersøger, om brugeren er nået til det sidste udsagn.

    // Hvis det er det sidste udsagn,
    // sendes brugeren videre til resultatsiden.

    // Ellers lægges 1 til nummeret,
    // så brugeren kommer videre til næste udsagn.
    const naeste = nummer === udsagn.length ? "resultat.html" : "#spm-" + (nummer + 1);


    // ForEach gennemgår alle tre svarknapper.

    // Link repræsenterer den enkelte svarknap,
    // som funktionen arbejder med.

    // Alle tre svarknapper får det samme link til næste udsagn,
    // uanset om brugeren svarer Nej, Ved ikke eller Ja.
    svar.forEach((link) => {
        link.href = naeste;
    });

}


// STARTER TESTEN

// Fjerner hidden fra sektionen,
// så spørgsmålskortet bliver synligt.
swipeTrin.hidden = false;


// AddEventListener lytter efter en bestemt handling.

// Hashchange registrerer, når den del af URL'en,
// som starter med #, ændres.

// Når brugeren navigerer til et nyt udsagn,
// køres funktionen visSporgsmaal igen,
// så indholdet på kortet opdateres.
window.addEventListener("hashchange", visSporgsmaal);


// Kalder funktionen første gang siden indlæses,
// så det aktuelle udsagn bliver vist.
visSporgsmaal();



// SWIPEFUNKTIONEN

// Formålet med swipefunktionen er at give brugeren
// mulighed for at besvare udsagn ved hjælp af fingerbevægelser
// frem for udelukkende at trykke på svarknapperne.

// Swipe til højre = Ja.
// Swipe til venstre = Nej.
// Swipe opad = Ved ikke.


// Henter spørgsmålskortet fra HTML.
// Det er på dette kort, vi registrerer fingerbevægelserne.
const kort = document.querySelector(".swipe-kort");


// OPRETTER VARIABLER TIL FINGERENS STARTPOSITION

// X angiver den vandrette placering på skærmen.
// Y angiver den lodrette placering på skærmen.

// Vi bruger let, fordi værdierne ændres,
// hver gang brugeren starter en ny swipebevægelse.
let startX;
let startY;



// REGISTRERER FINGERENS STARTPOSITION

// Touchstart registrerer, når brugeren
// placerer en finger på spørgsmålskortet.

// Event indeholder information om brugerens berøring.
kort.addEventListener("touchstart", (event) => {

    // Touches[0] henter den første aktive berøring.

    // ClientX registrerer fingerens vandrette startposition.
    startX = event.touches[0].clientX;

    // ClientY registrerer fingerens lodrette startposition.
    startY = event.touches[0].clientY;

});



// REGISTRERER FINGERENS SLUTPOSITION

// Touchend registrerer, når brugeren
// løfter fingeren fra skærmen.
kort.addEventListener("touchend", (event) => {

    // ChangedTouches[0] henter information om den berøring,
    // som netop er afsluttet.

    // Registrerer fingerens vandrette slutposition.
    const slutX = event.changedTouches[0].clientX;

    // Registrerer fingerens lodrette slutposition.
    const slutY = event.changedTouches[0].clientY;


    // BEREGNER FINGERENS BEVÆGELSE

    // Trækker startpositionen fra slutpositionen,
    // så vi kan finde ud af, hvor langt fingeren har bevæget sig.

    // Positiv afstandX betyder bevægelse mod højre.
    // Negativ afstandX betyder bevægelse mod venstre.
    const afstandX = slutX - startX;


    // Positiv afstandY betyder bevægelse nedad.
    // Negativ afstandY betyder bevægelse opad.
    const afstandY = slutY - startY;


    // UNDERSØGER SWIPEBEVÆGELSENS RETNING

    // Math.abs omdanner en værdi til dens absolutte værdi.
    // Eksempelvis bliver -80 til 80.

    // På den måde kan vi sammenligne længden af bevægelserne,
    // uanset hvilken retning fingeren har bevæget sig i.

    // Hvis den vandrette bevægelse er større end den lodrette,
    // registreres bevægelsen som et vandret swipe.
    if (Math.abs(afstandX) > Math.abs(afstandY)) {


        // SWIPE TIL HØJRE = JA

        // Fingeren skal have bevæget sig mere end 50 pixels,
        // før bevægelsen registreres som et swipe.

        // Dette mindsker risikoen for, at små fingerbevægelser
        // bliver registreret som et svar.
        if (afstandX > 50) {

            // Svar[2] er den tredje svarknap i HTML,
            // som er det grønne hjerte.

            // Click aktiverer knappen gennem JavaScript,
            // som hvis brugeren selv havde trykket på den.
            svar[2].click();



            // SWIPE TIL VENSTRE = NEJ

            // En værdi under -50 betyder, at fingeren
            // har bevæget sig mere end 50 pixels mod venstre.
        } else if (afstandX < -50) {

            // Svar[0] er den første svarknap i HTML,
            // som er det røde kryds.
            svar[0].click();

        }


        // SWIPE OPAD = VED IKKE

        // Hvis den vandrette bevægelse ikke er størst,
        // undersøger vi, om fingeren har bevæget sig opad.

        // En værdi under -50 betyder, at fingeren
        // har bevæget sig mere end 50 pixels opad.
    } else if (afstandY < -50) {

        // Svar[1] er den anden svarknap i HTML,
        // som er Ved ikke-knappen.
        svar[1].click();

    }

});