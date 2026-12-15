// Find sidens footer og indsæt den fælles HTML nedenfor.
// popovertarget åbner programlisten med samme id. Browseren håndterer åbning og lukning.
const bundmenu = document.querySelector(".bundmenu");

bundmenu.innerHTML = `
    <nav class="menu-punkter" aria-label="Hovedmenu">
        <a class="menu-punkt menu-talenter" href="index.html">
            <span class="menu-kompas"><img class="kompas" src="assets/figma/kompas.png" alt=""></span>
            <span>Talenter</span>
        </a>
        <button type="button" class="menu-punkt menu-programmer" popovertarget="programmer-menu">
            <img class="menu-ikon" src="app-ikoner/05-oversigt.png" alt="">
            <span>Programmer</span>
        </button>
        <span class="menu-punkt" aria-disabled="true">
            <img class="menu-ikon" src="app-ikoner/06-faellesskab.png" alt="">
            <span>Kollegaer</span>
        </span>
        <span class="menu-punkt" aria-disabled="true">
            <img class="menu-ikon" src="app-ikoner/07-uddannelse.png" alt="">
            <span>AI-Buddy</span>
        </span>
        <span class="menu-punkt" aria-disabled="true">
            <img class="menu-ikon" src="app-ikoner/08-indstillinger.png" alt="">
            <span>Mere</span>
        </span>
    </nav>

    <!-- PROGRAMLISTE: Links kan åbne en side. De to inaktive punkter er almindelig tekst. -->
    <nav id="programmer-menu" class="programmer-menu" popover="auto" aria-label="Programmer">
        <a class="program-punkt" href="swipe-intro.html">
            <span class="menu-kompas program-kompas"><img class="kompas" src="assets/figma/kompas.png" alt=""></span>
            Swipe Your Talent
        </a>
        <a class="program-punkt" href="maal.html">
            <img src="assets/figma/maal-ikon.png" alt="">Mål
        </a>
        <span class="program-punkt" aria-disabled="true">
            <img src="app-ikoner/06-faellesskab.png" alt="">Talent check-in
        </span>
        <span class="program-punkt" aria-disabled="true">
            <img src="app-ikoner/05-oversigt.png" alt="">Pulsmåling
        </span>
    </nav>
`;
