// AI-GENERERET AF CODEX – rangerer uddannelser og udfylder den fælles detalje-pop-up.
const fremhaevedeAI = document.querySelector("[data-ai-match-gode]");
const mindreOplagteAI = document.querySelector("[data-ai-match-mindre]");
const popoverAI = document.querySelector("#uddannelse-detaljer");

function interessePointAI(uddannelse) {
    const [primaer, sekundaer] = uddannelse.interesser;
    return swipeProfilAI.interesser[primaer] * 2 + swipeProfilAI.interesser[sekundaer];
}

// Interesser afgør rækkefølgen. Ved lige mange interessepoint afgør demotalentet placeringen.
const ranglisteAI = [...uddannelserAI].sort((a, b) =>
    interessePointAI(b) - interessePointAI(a) || demoTalenterAI[b.talent].point - demoTalenterAI[a.talent].point
);

function visUddannelseAI(uddannelse, mindreOplagt) {
    const [primaer, sekundaer] = uddannelse.interesser;
    const talent = demoTalenterAI[uddannelse.talent];
    const temaer = swipeTemaerAI[primaer].navn.toLowerCase() + " og " + swipeTemaerAI[sekundaer].navn.toLowerCase();
    const svar = swipeProfilAI.demo ? "eksempelsvarene" : "dine Swipe-svar";
    const grund = mindreOplagt
        ? "Her fylder " + temaer + ". Ud fra " + svar + " og demotalentprofilen ligger forslaget længere nede på listen."
        : "Her fylder " + temaer + ". Ud fra " + svar + " og demotalentprofilen ligger forslaget højt på listen.";

    popoverAI.querySelector("h2").textContent = uddannelse.navn;
    popoverAI.querySelector("[data-ai-beskrivelse]").textContent = uddannelse.beskrivelse;
    popoverAI.querySelector("[data-ai-match-grund]").textContent = grund;
    popoverAI.querySelector("[data-ai-match-talent]").textContent =
        "Talent i demomodellen · " + talent.navn + " kan bruges til at " + uddannelse.opgave + ".";
    popoverAI.querySelector("[data-ai-match-kilde]").href = uddannelse.kilde;
}

function visSekskanterAI(beholder, liste, mindreOplagt) {
    let raekke;
    for (const [indeks, uddannelse] of liste.entries()) {
        // Sekskanterne skifter mellem rækker med 3 og 2, som i Figma.
        const position = indeks % 5;
        if (position === 0 || position === 3) {
            raekke = document.createElement("div");
            raekke.className = "sekskant-raekke";
            beholder.append(raekke);
        }

        const knap = document.createElement("button");
        knap.type = "button";
        knap.className = "match-sekskant match-" + swipeTemaerAI[uddannelse.interesser[0]].sekskant;
        knap.textContent = uddannelse.navn;
        knap.setAttribute("popovertarget", popoverAI.id);
        knap.addEventListener("click", () => visUddannelseAI(uddannelse, mindreOplagt));
        raekke.append(knap);
    }
}

const antalGodeAI = Number(fremhaevedeAI.dataset.aiMatchGode);
const antalMindreAI = Number(mindreOplagteAI.dataset.aiMatchMindre);
visSekskanterAI(fremhaevedeAI, ranglisteAI.slice(0, antalGodeAI), false);
// Laveste først i begge visninger. Dermed bevarer de første tre deres placering.
visSekskanterAI(mindreOplagteAI, ranglisteAI.slice(-antalMindreAI).reverse(), true);
