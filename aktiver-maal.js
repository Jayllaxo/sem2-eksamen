// MÅL: Ret navne og de foreslåede challenges her.
// Navnet før kolon er det, der står efter ?maal= i kategoriens link.
const maal = {
    "passende-uddannelse": {
        kategori: "uddannelse",
        navn: "Find en uddannelse, der passer til mig.",
        challenges: [
            { rækker: 4, tekst: "Udvælg tre talenter fra din talentprofil, som du gerne vil bruge på din fremtidige uddannelse." },
            { rækker: 4, tekst: "Skriv fem aktiviteter eller emner, som du finder spændende og nyder at beskæftige dig med." },
            { rækker: 5, tekst: "Tag Swipe your talent testen og svar på forskellige arbejdsopgaver og faglige aktiviteter for at blive klogere på dine præferencer." },
        ],
    },
    "videreuddannelse": {
        kategori: "uddannelse",
        navn: "Undersøg mine muligheder for videreuddannelse.",
    },
    "uddannelsesmuligheder": {
        kategori: "uddannelse",
        navn: "Udforsk mine uddannelsesmuligheder.",
    },
    "overgang-til-arbejdsliv": {
        kategori: "uddannelse",
        navn: "Forbered mig på overgangen fra studie til arbejdsliv.",
    },
    "job-der-matcher": {
        kategori: "karriere",
        navn: "Find et job, der matcher mine talenter.",
        challenges: [
            { rækker: 3, tekst: "Tag Swipe Your Talent testen og bliv klogere på dine interesser." },
            { rækker: 3, tekst: "Sammenlign dine talenter og interesser med kompetencerne i et jobopslag." },
            { rækker: 3, tekst: "Fremhæv dine talenter og personlige styrker i dit CV." },
        ],
    },
    "arbejdsmiljoe": {
        kategori: "karriere",
        navn: "Find ud af, hvilket arbejdsmiljø jeg trives bedst i.",
    },
    "motivation-i-arbejdslivet": {
        kategori: "karriere",
        navn: "Find ud af, hvad der motiverer mig i mit arbejdsliv.",
    },
    "energi-paa-arbejdet": {
        kategori: "karriere",
        navn: "Bliv klogere på, hvad der giver og dræner min energi på arbejdet.",
    },
    "saet-ord-paa-styrker": {
        kategori: "personlig-udvikling",
        navn: "Lær at sætte ord på mine styrker.",
        challenges: [
            { rækker: 4, tekst: "Udvælg tre af dine talenter fra din talentprofil, og beskriv med dine egne ord, hvad de betyder for dig." },
            { rækker: 3, tekst: "Spørg to personer, der kender dig godt, hvilke styrker de ser hos dig." },
            { rækker: 4, tekst: "Beskriv en konkret situation, hvor du har brugt en af dine styrker, og hvilken forskel den gjorde." },
        ],
    },
    "brug-mine-talenter": {
        kategori: "personlig-udvikling",
        navn: "Lær at anvende mine talenter i praksis.",
    },
    "udvikl-kompetencer": {
        kategori: "personlig-udvikling",
        navn: "Identificér de kompetencer, jeg gerne vil udvikle.",
    },
    "tag-imod-feedback": {
        kategori: "personlig-udvikling",
        navn: "Bliv bedre til at tage imod feedback.",
    },
    "bedre-balance": {
        kategori: "trivsel",
        navn: "Skab en bedre balance mellem studie, arbejde og fritid.",
    },
    "find-min-energi": {
        kategori: "trivsel",
        navn: "Find ud af, hvad der giver mig energi.",
        challenges: [
            { rækker: 4, tekst: "Find tre arbejdsopgaver fra tidligere jobs eller uddannelse, som du har glædet dig til at udføre." },
            { rækker: 3, tekst: "Sammenlign dine valgte arbejdsopgaver med dine toptalenter fra Play Your Talent." },
            { rækker: 4, tekst: "Sammensæt en arbejdsdag med fem arbejdsopgaver, som du gerne vil have fylder mere i dit fremtidige arbejdsliv." },
        ],
    },
    "find-min-motivation": {
        kategori: "trivsel",
        navn: "Find ud af, hvad der motiverer mig.",
    },
    "kom-i-gang": {
        kategori: "trivsel",
        navn: "Bliv bedre til at komme i gang med mine opgaver.",
    },
    "haandter-konflikter": {
        kategori: "relationer",
        navn: "Bliv bedre til at håndtere konflikter.",
        challenges: [
            { rækker: 4, tekst: "Gennemgå din talentprofil, og identificér tre kompetencer, du allerede mestrer, og tre, du gerne vil blive bedre til." },
            { rækker: 4, tekst: "Find et jobopslag, der interesserer dig, og identificér de kompetencer, du mangler eller gerne vil styrke." },
            { rækker: 4, tekst: "Udvælg tre kompetencer, du gerne vil udvikle, og beskriv, hvordan de kan hjælpe dig i dit fremtidige arbejdsliv." },
        ],
    },
    "rolle-i-team": {
        kategori: "relationer",
        navn: "Find min naturlige rolle i et team.",
    },
    "forskellige-personligheder": {
        kategori: "relationer",
        navn: "Lær at samarbejde med forskellige personligheder.",
    },
    "andres-styrker": {
        kategori: "relationer",
        navn: "Lær at forstå og anerkende andres styrker.",
    },
};

const kategoriFarver = {
    "uddannelse": "blaa",
    "karriere": "orange",
    "personlig-udvikling": "lilla",
    "trivsel": "groen",
    "relationer": "lilla",
};

// Læs det valgte mål fra adressen. Det første uddannelsesmål bruges uden et valg.
const soegning = new URLSearchParams(window.location.search);
const valgtId = soegning.get("maal") || "passende-uddannelse";

if (Object.hasOwn(maal, valgtId)) {
    visMaal(maal[valgtId]);
} else {
    window.location.replace("maal.html");
}

function visMaal(valgtMaal) {
    // Kategori, navn og ikon udfyldes i den fælles formular.
    const { kategori, navn, challenges = [] } = valgtMaal;
    document.querySelector("#tilbage-til-kategori").href = kategori + ".html";
    document.querySelector("#maal-navn").value = navn;
    document.querySelector("#maal-sekskant").src =
        "assets/figma/sekskant-" + kategoriFarver[kategori] + ".svg";

    // Mål uden forslag får det kompakte layout fra prototypen.
    document.querySelector("#aktiver-side").classList.toggle("side-aktiver-tom", challenges.length === 0);
    const skabelon = document.querySelector("#challenge-skabelon");
    const tilfoejFelt = document.querySelector("#tilfoej-challenge");

    challenges.forEach((challenge, indeks) => {
        const kopi = skabelon.content.cloneNode(true);
        const felt = kopi.querySelector("textarea");
        felt.value = challenge.tekst;
        felt.rows = challenge.rækker;
        felt.setAttribute("aria-label", "Challenge " + (indeks + 1));
        tilfoejFelt.before(kopi);
    });
}
