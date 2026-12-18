// Finder footeren med klassen bundmenu i vores HTML
const bundmenu = document.querySelector(".bundmenu");


// InnerHTML bruges til at indsætte HTML-kode i vores footer.
// På den måde kan vi genbruge den samme bundmenu på alle sider,
// uden at skulle skrive den samme kode flere gange.

// De skrå anførselstegn (backticks) gør det muligt
// at skrive HTML-koden over flere linjer i JavaScript
bundmenu.innerHTML = `

    <!-- HOVEDMENU -->

    <!-- Nav bruges til at samle vores navigation.
    Aria-label fortæller skærmlæsere, at dette er hovedmenuen -->
    <nav class="menu-punkter" aria-label="Hovedmenu">

        <!-- TALENTER -->

        <!-- Bruger a-tag, da menupunktet skal føre brugeren
        videre til forsiden. Href bestemmer hvilken side -->
        <a class="menu-punkt menu-talenter" href="index.html">
            <span class="menu-kompas">
                <img class="kompas" src="assets/figma/kompas.png" alt="">
            </span>
            <span>Talenter</span>
        </a>

        <!-- PROGRAMMER -->

        <!-- Bruger button i stedet for a-tag,
        da menupunktet skal åbne en pop-up og ikke en ny side.
        Popovertarget henviser til programlistens id længere nede -->
        <button type="button" class="menu-punkt menu-programmer" popovertarget="programmer-menu">
            <img class="menu-ikon" src="app-ikoner/05-oversigt.png" alt="">
            <span>Programmer</span>
        </button>

        <!-- KOLLEGAER -->

        <!-- Bruger span, da menupunktet kun er visuelt
        og ikke har en funktion i vores prototype.
        Aria-disabled fortæller skærmlæsere, at punktet er inaktivt -->
        <span class="menu-punkt" aria-disabled="true">
            <img class="menu-ikon" src="app-ikoner/06-faellesskab.png" alt="">
            <span>Kollegaer</span>
        </span>

        <!-- AI-BUDDY -->

        <!-- Dette menupunkt er også kun visuelt,
        da det ikke er en del af de funktioner, vi har videreudviklet -->
        <span class="menu-punkt" aria-disabled="true">
            <img class="menu-ikon" src="app-ikoner/07-uddannelse.png" alt="">
            <span>AI-Buddy</span>
        </span>


        <!-- MERE -->

        <!-- Inaktivt menupunkt i vores prototype -->
        <span class="menu-punkt" aria-disabled="true">
            <img class="menu-ikon" src="app-ikoner/08-indstillinger.png" alt="">
            <span>Mere</span>
        </span>

    </nav>

    <!-- POP-UP: PROGRAMLISTE -->

    <!-- Id'et programmer-menu hænger sammen med popovertarget
    på knappen Programmer i bundmenuen.
    Popover gør det muligt at åbne og lukke menuen
    uden at skulle kode selve åbne- og lukkefunktionen i JavaScript.
    Auto gør blandt andet, at menuen lukkes,
    når brugeren trykker uden for den -->
    <nav id="programmer-menu" class="programmer-menu" popover="auto" aria-label="Programmer">

        <!-- SWIPE YOUR TALENT -->

        <!-- Linker videre til introduktionssiden til Swipe Your Talent -->
        <a class="program-punkt" href="swipe-intro.html">
            <span class="menu-kompas program-kompas">
                <img class="kompas" src="assets/figma/kompas.png" alt="">
            </span>
            Swipe Your Talent
        </a>

        <!-- MÅL -->

        <!-- Linker videre til siden med de forskellige målkategorier -->
        <a class="program-punkt" href="maal.html">
            <img src="assets/figma/maal-ikon.png" alt="">Mål
        </a>

        <!-- TALENT CHECK-IN -->

        <!-- Bruger span, da funktionen ikke er implementeret
        i vores prototype -->
        <span class="program-punkt" aria-disabled="true">
            <img src="app-ikoner/06-faellesskab.png" alt="">Talent check-in
        </span>

        <!-- PULSMÅLING -->

        <!-- Visuelt menupunkt uden en funktion -->
        <span class="program-punkt" aria-disabled="true">
            <img src="app-ikoner/05-oversigt.png" alt="">Pulsmåling
        </span>

    </nav>
`;