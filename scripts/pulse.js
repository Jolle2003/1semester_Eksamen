// OPLYSNINGER TIL DE FIRE FUNKTIONSKORT
const funktioner = [
    {
        navn: "Batteritid",
        image: "images/efter/batteri.png",
        tekst: "PULSE Core har op til 10 dages batteritid, så du kan følge din hverdag med færre opladninger. Se batteriniveauet i appen, så du ved, hvornår det er tid til at lade op."
    },
    {
        navn: "Træning",
        image: "images/efter/løbe.png",
        tekst: "Saml dine træningsaktiviteter ét sted. Se dine registrerede træningspas, følg din aktivitet, og få et overblik over din udvikling fra uge til uge."
    },
    {
        navn: "Sundhed",
        image: "images/efter/Hverdag.png",
        tekst: "Få et samlet overblik over dine daglige målinger og vaner. Følg udviklingen over tid, og lær dine mønstre i hverdagen bedre at kende."
    },
    {
        navn: "Søvn",
        image: "images/efter/søvn.png",
        tekst: "Se din registrerede søvnlængde, og følg dine søvnvaner gennem ugen. Appen samler oplysningerne i et overskueligt overblik, så du kan sammenligne dine nætter."
    }
];


// Finder den fælles popup
const popup = document.getElementById("feature-popup");


// ÅBN POPUP
function aabnPopup(nummer) {

    // Finder oplysningerne til det kort, man har klikket på
    const valgtFunktion = funktioner[nummer];

    // Indsætter billedet
    const billede = popup.querySelector(".popup-image");

    billede.src = valgtFunktion.image;
    billede.alt = valgtFunktion.navn;

    // Indsætter overskrift og tekst
    popup.querySelector("#popup-title").textContent =
        valgtFunktion.navn;

    popup.querySelector(".popup-text").textContent =
        valgtFunktion.tekst;

    // Åbner popup med mørk baggrund bagved
    popup.showModal();
}


// LUK POPUP
function lukPopup() {
    popup.close();
}


// OPLYSNINGER TIL ANMELDELSERNE
const anmeldelser = [
    {
        overskrift: "Komfortabel pasform",
        tekst: "“Diskret og behagelig at have på — både til træning, på arbejde og i fritiden.”"
    },
    {
        overskrift: "Stilrent",
        tekst: "“Jeg kan godt lide, at armbåndet passer ind i hverdagen uden at fylde for meget.”"
    },
     {
        overskrift: "Godt overblik",
        tekst: "“Det samlede overblik gør det lettere at få øje på mine vaner fra uge til uge.”"
    },
    {
        overskrift: "Lang batteritid",
        tekst: "“Jeg er meget glad for, at der er så lang batteritid på armbåndet, så man ikke skal lade den hele tiden.”"
    }
];


// Starter med den første anmeldelse
let anmeldelseNummer = 0;


// SKIFT ANMELDELSE MED PILENE
function skiftAnmeldelse(retning) {

    anmeldelseNummer += retning;

    // Efter den sidste anmeldelse starter vi forfra
    if (anmeldelseNummer >= anmeldelser.length) {
        anmeldelseNummer = 0;
    }

    // Før den første anmeldelse går vi til den sidste
    if (anmeldelseNummer < 0) {
        anmeldelseNummer = anmeldelser.length - 1;
    }

    visAnmeldelser();
}


// VÆLG ANMELDELSE MED PRIKKERNE
function vaelgAnmeldelse(nummer) {

    anmeldelseNummer = nummer;

    visAnmeldelser();
}


// OPDATER ANMELDELSESKORTENE
function visAnmeldelser() {

    const kort = document.querySelectorAll(
        ".anmeldelser-kort article"
    );

    // Opdaterer de to kort
    kort.forEach(function (anmeldelsesKort, index) {

        // Første kort viser den valgte anmeldelse.
        // Andet kort viser den næste.
        let nummer = anmeldelseNummer + index;

        if (nummer >= anmeldelser.length) {
            nummer = 0;
        }

        const valgtAnmeldelse = anmeldelser[nummer];

        anmeldelsesKort.querySelector("h3").textContent =
            valgtAnmeldelse.overskrift;

        anmeldelsesKort.querySelector("p").textContent =
            valgtAnmeldelse.tekst;
    });


}