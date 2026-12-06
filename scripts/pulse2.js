// Hver farve har tre billeder: forfra, fra siden og bagfra
const produkter = [
    {
        farve: "Grå",
        billeder: [
            {
                navn: "Gråt armbånd forfra",
                image: "images/efter/grå_foran.png"
            },
            {
                navn: "Gråt armbånd fra siden",
                image: "images/efter/grå_siden.png"
            },
            {
                navn: "Gråt armbånd bagfra",
                image: "images/efter/grå_midten.png"
            }
        ]
    },
    {
        farve: "Sort",
        billeder: [
            {
                navn: "Sort armbånd forfra",
                image: "images/efter/sort_foran.png"
            },
            {
                navn: "Sort armbånd fra siden",
                image: "images/efter/sort_siden.png"
            },
            {
                navn: "Sort armbånd bagfra",
                image: "images/efter/sort_midten.png"
            }
        ]
    },
    {
        farve: "Grøn",
        billeder: [
            {
                navn: "Grønt armbånd forfra",
                image: "images/efter/groen_foran.png"
            },
            {
                navn: "Grønt armbånd fra siden",
                image: "images/efter/groen_siden.png"
            },
            {
                navn: "Grønt armbånd bagfra",
                image: "images/efter/groen_midten.png"
            }
        ]
    }
];


// Starter med den første farve og det første billede
let farveNummer = 0;
let billedeNummer = 0;


// Køres, når man klikker på en pil
function skiftBillede(retning) {

    // Henter billederne til den valgte farve
    const billeder = produkter[farveNummer].billeder;

    billedeNummer += retning;

    // Efter det sidste billede starter vi forfra
    if (billedeNummer >= billeder.length) {
        billedeNummer = 0;
    }

    // Før det første billede går vi til det sidste
    if (billedeNummer < 0) {
        billedeNummer = billeder.length - 1;
    }

    visBillede();
}


// Køres, når man klikker på en farveknap
function skiftFarve(nummer) {

    // 0 = grå, 1 = sort, 2 = grøn
    farveNummer = nummer;

    // Starter med billedet forfra ved farveskift
    billedeNummer = 0;

    // Ændrer hele overskriften uden at bruge span
    document.getElementById("farvenavn").textContent =
        "Farve: " + produkter[farveNummer].farve;

    // Finder farveknapperne
    const knapper = document.querySelectorAll(".farve-knap");

    // Markerer den valgte farve med en lilla ring
    knapper.forEach(function (knap, index) {
        const erValgt = index === farveNummer;

        knap.classList.toggle("valgt", erValgt);
        knap.setAttribute("aria-pressed", erValgt);
    });

    visBillede();
}


// Viser det valgte billede
function visBillede() {

    const valgtBillede =
        produkter[farveNummer].billeder[billedeNummer];

    const billede = document.getElementById("produktbillede");

    billede.src = valgtBillede.image;
    billede.alt = valgtBillede.navn;
}