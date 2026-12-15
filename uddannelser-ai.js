// AI-GENERERET AF CODEX – lokalt prøvekatalog til Swipe Your Talent.
// Beskrivelserne er korte omskrivninger af UG. Interesse-tags og talentkoblinger er AI-forslag.
const ugVidere = "https://www.ug.dk/videregaaende-uddannelser/";
const ugErhverv = "https://www.ug.dk/uddannelser-til-unge/erhvervsuddannelser/";

const uddannelserAI = [
    {
        navn: "Multimediedesigner", interesser: ["kreativitet", "handling"], talent: "taenkende",
        beskrivelse: "Du designer brugerflader, tester brugeroplevelser og bygger digitale løsninger som hjemmesider og apps.",
        opgave: "undersøge, hvordan en digital løsning fungerer for brugerne",
        kilde: ugVidere + "erhvervsakademiuddannelser/multimediedesigner",
    },
    {
        navn: "Designteknolog", interesser: ["kreativitet", "ambition"], talent: "fremaddrivende",
        beskrivelse: "Du arbejder med design, materialer og forretning. Specialerne varierer mellem uddannelsesstederne.",
        opgave: "drive et designprojekt fra de første skitser til en løsning",
        kilde: ugVidere + "erhvervsakademiuddannelser/designteknolog",
    },
    {
        navn: "Arkitektur", interesser: ["kreativitet", "handling"], talent: "taenkende",
        beskrivelse: "Du tegner og bygger modeller af bygninger og rum og undersøger, hvordan de fungerer for mennesker og omgivelser.",
        opgave: "afprøve, hvordan form, materialer og funktion hænger sammen",
        kilde: ugVidere + "bacheloruddannelser/arkitektur",
    },
    {
        navn: "Mediegrafiker", interesser: ["kreativitet", "handling"], talent: "taenkende",
        beskrivelse: "Du lærer at formidle budskaber med grafik, typografi og billeder til både trykte og digitale medier.",
        opgave: "forbedre layoutet ud fra, hvad modtageren skal forstå",
        kilde: ugErhverv + "mediegrafiker",
    },
    {
        navn: "Digital konceptudvikling", interesser: ["kreativitet", "ambition"], talent: "fremaddrivende",
        beskrivelse: "På denne overbygning bruger du brugerundersøgelser og forretningsmål til at udvikle digitale koncepter.",
        opgave: "omsætte idéer og undersøgelser til et digitalt koncept",
        kilde: ugVidere + "overbygninger-til-erhvervsakademiuddannelser/digital-konceptudvikling",
    },
    {
        navn: "Datamatiker", interesser: ["handling", "kreativitet"], talent: "taenkende",
        beskrivelse: "Du lærer at programmere, bruge databaser og udvikle software, som løser konkrete problemer.",
        opgave: "finde fejl og opdele et problem i mindre dele",
        kilde: ugVidere + "erhvervsakademiuddannelser/datamatiker",
    },
    {
        navn: "Bygningskonstruktør", interesser: ["handling", "ambition"], talent: "fremaddrivende",
        beskrivelse: "Du lærer at projektere bygninger, lave digitale modeller og koordinere arbejdet fra idé til byggeri.",
        opgave: "holde styr på aftaler og gøre næste skridt klart på et byggeprojekt",
        kilde: ugVidere + "professionsbacheloruddannelser/bygningskonstruktoer",
    },
    {
        navn: "Fotograf", interesser: ["kreativitet", "handling"], talent: "taenkende",
        beskrivelse: "Du arbejder med lys, kamera, komposition og billedbehandling til fx portrætter og produktbilleder.",
        opgave: "afprøve lys og komposition, så billedet formidler den ønskede idé",
        kilde: ugErhverv + "fotograf",
    },
    {
        navn: "Webudvikler", interesser: ["handling", "kreativitet"], talent: "taenkende",
        beskrivelse: "Du lærer at bygge og programmere hjemmesider og arbejde med, hvordan brugere finder rundt på dem.",
        opgave: "teste en hjemmeside og finde årsagen til tekniske fejl",
        kilde: ugErhverv + "webudvikler",
    },
    {
        navn: "Film- og tv-produktion", interesser: ["kreativitet", "handling"], talent: "relaterende",
        beskrivelse: "Du lærer at planlægge optagelser og arbejde med kamera, lyd, lys og efterbehandling.",
        opgave: "koordinere med et filmhold om, hvordan en scene skal optages",
        kilde: ugErhverv + "film-og-tv-produktionsuddannelsen",
    },
    {
        navn: "Guld- og sølvsmed", interesser: ["kreativitet", "handling"], talent: "taenkende",
        beskrivelse: "Du lærer at tegne, fremstille og reparere smykker og genstande i ædle metaller.",
        opgave: "finde ud af, hvilken teknik der passer til materialet og formen",
        kilde: ugErhverv + "guld-og-soelvsmed",
    },
    {
        navn: "Laborant", interesser: ["handling", "ambition"], talent: "taenkende",
        beskrivelse: "Du arbejder med prøver, laboratorieudstyr og dokumentation af analyser.",
        opgave: "fortolke målinger og undersøge, hvorfor et resultat afviger",
        kilde: ugVidere + "erhvervsakademiuddannelser/laborant",
    },
    {
        navn: "Automationsteknolog", interesser: ["handling", "ambition"], talent: "taenkende",
        beskrivelse: "Du lærer at programmere og få automatiske styringer og produktionsanlæg til at fungere.",
        opgave: "fejlsøge i et anlæg og forstå, hvordan de forskellige dele spiller sammen",
        kilde: ugVidere + "erhvervsakademiuddannelser/automationsteknolog",
    },
    {
        navn: "Markedsføringsøkonom", interesser: ["ambition", "kreativitet"], talent: "paavirkende",
        beskrivelse: "Du arbejder med kunder, markedsanalyser, salg og planlægning af kampagner.",
        opgave: "præsentere en kampagneidé og forklare, hvorfor den rammer målgruppen",
        kilde: ugVidere + "erhvervsakademiuddannelser/markedsfoeringsoekonom",
    },
    {
        navn: "Service- og oplevelsesøkonom", interesser: ["mennesker", "ambition"], talent: "relaterende",
        beskrivelse: "Du planlægger og udvikler service og oplevelser inden for fx turisme, events og hotelbranchen.",
        opgave: "forstå gæsters behov og samarbejde med dem, der leverer oplevelsen",
        kilde: ugVidere + "erhvervsakademiuddannelser/service-og-oplevelsesoekonom",
    },
    {
        navn: "Logistikøkonom", interesser: ["ambition", "handling"], talent: "taenkende",
        beskrivelse: "Du arbejder med indkøb, lager, transport og planlægning af vareflow.",
        opgave: "finde årsagen til forsinkelser og foreslå en bedre arbejdsgang",
        kilde: ugVidere + "erhvervsakademiuddannelser/logistikoekonom",
    },
    {
        navn: "Finansøkonom", interesser: ["ambition", "mennesker"], talent: "taenkende",
        beskrivelse: "Du lærer om privatøkonomi, finansiel rådgivning og økonomistyring.",
        opgave: "gennemgå tal og forklare kundens forskellige muligheder",
        kilde: ugVidere + "erhvervsakademiuddannelser/finansoekonom-0",
    },
    {
        navn: "Pædagog", interesser: ["mennesker", "kreativitet"], talent: "relaterende",
        beskrivelse: "Du lærer at tilrettelægge aktiviteter og støtte menneskers trivsel, udvikling og fællesskaber.",
        opgave: "skabe tryghed og få flere med i en aktivitet",
        kilde: ugVidere + "professionsbacheloruddannelser/paedagog",
    },
    {
        navn: "Sygeplejerske", interesser: ["mennesker", "handling"], talent: "relaterende",
        beskrivelse: "Du lærer at observere patienters tilstand, yde pleje og samarbejde om behandling.",
        opgave: "skabe tillid og lytte til patienter og pårørende",
        kilde: ugVidere + "professionsbacheloruddannelser/sygeplejerske",
    },
    {
        navn: "Socialrådgiver", interesser: ["mennesker", "ambition"], talent: "relaterende",
        beskrivelse: "Du lærer at vejlede mennesker i svære situationer og træffe faglige beslutninger ud fra sociale forhold og lovgivning.",
        opgave: "forstå borgerens situation og finde frem til relevante muligheder sammen",
        kilde: ugVidere + "professionsbacheloruddannelser/socialraadgiver",
    },
    {
        navn: "Ergoterapeut", interesser: ["mennesker", "kreativitet"], talent: "relaterende",
        beskrivelse: "Du hjælper mennesker med at kunne klare aktiviteter i hverdagen, fx ved at tilpasse opgaver eller bruge hjælpemidler.",
        opgave: "finde løsninger, der passer til det, borgeren selv prioriterer",
        kilde: ugVidere + "professionsbacheloruddannelser/ergoterapeut",
    },
    {
        navn: "Fysioterapeut", interesser: ["mennesker", "handling"], talent: "relaterende",
        beskrivelse: "Du lærer at undersøge bevægelse og planlægge træning og behandling ved skader eller funktionsproblemer.",
        opgave: "tilpasse træningen sammen med den person, der skal udføre den",
        kilde: ugVidere + "professionsbacheloruddannelser/fysioterapeut",
    },
    {
        navn: "Lærer i folkeskolen", interesser: ["mennesker", "ambition"], talent: "paavirkende",
        beskrivelse: "Du lærer at undervise i de fag, du vælger, og planlægge forløb, der tager højde for forskellige elever.",
        opgave: "forklare fagligt stof på måder, der giver eleverne lyst til at deltage",
        kilde: ugVidere + "professionsbacheloruddannelser/laerer-i-folkeskolen",
    },
    {
        navn: "Handelsuddannelsen", interesser: ["ambition", "mennesker"], talent: "paavirkende",
        beskrivelse: "Du lærer om salg mellem virksomheder, indkøb, forhandling og varetransport.",
        opgave: "forhandle aftaler og forklare værdien af en løsning for kunden",
        kilde: ugErhverv + "handelsuddannelsen",
    },
    {
        navn: "Detailhandelsuddannelsen", interesser: ["mennesker", "ambition"], talent: "paavirkende",
        beskrivelse: "Du lærer at rådgive kunder, sælge varer og bidrage til driften af en butik eller webshop.",
        opgave: "forklare produktvalg, så kunden kan træffe en beslutning",
        kilde: ugErhverv + "detailhandelsuddannelsen",
    },
    {
        navn: "Lager og terminal", interesser: ["handling", "ambition"], talent: "fremaddrivende",
        beskrivelse: "Du lærer at modtage, registrere, opbevare og sende varer og arbejde sikkert med lagerudstyr.",
        opgave: "prioritere opgaver, når flere forsendelser skal ud samtidig",
        kilde: ugErhverv + "lager-og-terminaluddannelsen",
    },
    {
        navn: "Social- og sundhedsassistent", interesser: ["mennesker", "handling"], talent: "relaterende",
        beskrivelse: "Du lærer at pleje, observere og støtte borgere og patienter i deres hverdag og behandling.",
        opgave: "skabe tillid og opdage ændringer i en borgers behov",
        kilde: ugErhverv + "social-og-sundhedsassistent",
    },
    {
        navn: "Gastronom", interesser: ["handling", "kreativitet"], talent: "fremaddrivende",
        beskrivelse: "Du arbejder med råvarer, madlavning og planlægning af arbejdet i et professionelt køkken.",
        opgave: "koordinere arbejdet, så flere retter bliver færdige samtidig",
        kilde: ugErhverv + "gastronom",
    },
];
