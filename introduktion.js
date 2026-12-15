// # efterfølges af det id, som elementet har i index.html.
const introduktion = document.querySelector("#introduktion");
const aabnIntroduktion = document.querySelector("#aabn-introduktion");
const skjulIntroduktion = document.querySelector("#skjul-introduktion");
const skjulNoegle = "pyt-skjul-introduktion";
const setNoegle = "pyt-introduktion-set";

// localStorage husker valget mellem besøg. sessionStorage gælder for den aktuelle fane.
let setIFanen = false;
try {
    skjulIntroduktion.checked = localStorage.getItem(skjulNoegle) === "ja";
    setIFanen = sessionStorage.getItem(setNoegle) === "ja";
} catch {
    // Hvis browseren blokerer lageret, kan dialogen stadig åbnes og lukkes.
}

// addEventListener kører funktionen, når brugeren klikker på knappen.
aabnIntroduktion.addEventListener("click", () => introduktion.showModal());

introduktion.addEventListener("close", () => {
    aabnIntroduktion.focus({ preventScroll: true });
    try {
        sessionStorage.setItem(setNoegle, "ja");
    } catch {
        // Uden lager kan browseren ikke huske lukningen.
    }
});

skjulIntroduktion.addEventListener("change", () => {
    try {
        const valg = skjulIntroduktion.checked ? "ja" : "nej";
        localStorage.setItem(skjulNoegle, valg);
    } catch {
        // Uden lager kan browseren ikke huske fluebenet.
    }
});

// ! betyder "ikke", og && betyder "og": Åbn kun, hvis begge udsagn passer.
if (!setIFanen && !skjulIntroduktion.checked) {
    introduktion.showModal();
}
