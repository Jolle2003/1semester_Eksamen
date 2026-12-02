




// ---------------------------------------------------

const popup = document.querySelector("#feature-popup");

// Tilføj klik til de fire kort
document.querySelectorAll(".feature-card button").forEach(button => {
    button.addEventListener("click", () => {

        // Hent kortets billede og overskrift
        const image = button.querySelector("img");
        const title = button.querySelector(".feature-label span");

        // Indsæt billede, overskrift og længere tekst
        popup.querySelector(".popup-image").src = image.src;
        popup.querySelector("#popup-title").textContent = title.textContent;
        popup.querySelector(".popup-text").textContent = button.dataset.text;

        // Åbn popup
        popup.showModal();
    });
});

// Luk popup med krydset
popup.querySelector(".popup-close").addEventListener("click", () => {
    popup.close();
});
