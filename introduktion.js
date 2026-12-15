const introduktion = document.querySelector("#introduktion");
const aabnIntroduktion = document.querySelector("#aabn-introduktion");
const skjulIntroduktion = document.querySelector("#skjul-introduktion");
const skjulNoegle = "pyt-skjul-introduktion";
const setNoegle = "pyt-introduktion-set";

// Vis dialogen ved første besøg i fanen. Den kan altid åbnes fra forsiden.
let setIFanen = false;
try {
    skjulIntroduktion.checked = localStorage.getItem(skjulNoegle) === "ja";
    setIFanen = sessionStorage.getItem(setNoegle) === "ja";
} catch {
    // Hvis browseren blokerer lageret, kan dialogen stadig åbnes og lukkes.
}

aabnIntroduktion.addEventListener("click", () => {
    introduktion.showModal();
});

introduktion.addEventListener("close", () => {
    aabnIntroduktion.focus({ preventScroll: true });
    try {
        sessionStorage.setItem(setNoegle, "ja");
    } catch {
        // Valget om lukning kan ikke huskes mellem sidebesøg.
    }
});

// Afkrydsningen huskes, også når appen åbnes i en ny fane.
skjulIntroduktion.addEventListener("change", () => {
    try {
        if (skjulIntroduktion.checked) {
            localStorage.setItem(skjulNoegle, "ja");
        } else {
            localStorage.removeItem(skjulNoegle);
        }
    } catch {
        // Afkrydsningen fungerer kun frem til næste besøg, hvis lageret er slået fra.
    }
});

if (!setIFanen && !skjulIntroduktion.checked) {
    introduktion.showModal();
}
