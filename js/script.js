var kepek = new Kepek();
var feltoltes = new Feltoltes();
var url = "";

var kategoria = document.querySelector(".kategorizalo");
var mentesGomb = document.querySelector(".mentesGomb");

async function betolt() {
    await kepek.getPictures();

    document.querySelectorAll(".kep").forEach(function (kepElem) {
        var gomb = document.createElement("button");
        var gombok = document.createElement("div");

        gomb.type = "button";
        gomb.textContent = "Kategorizálás";
        gomb.classList.add("btn", "btn-info", "mt-2");

        gomb.setAttribute("data-bs-toggle", "modal");
        gomb.setAttribute("data-bs-target", "#kategoriaModal");

        gomb.addEventListener("click", function () {
            url = kepElem.src;
        });

        gombok.appendChild(gomb);
        kepElem.parentElement.appendChild(gombok);
    });
}

mentesGomb.addEventListener("click", function () {
    if (kategoria.value === "") {
        alert("Válassz kategóriát!");
        return;
    }

    feltoltes.kepekfeltolt({
        kep: url,
        kategoria: kategoria.value
    });
});

betolt();