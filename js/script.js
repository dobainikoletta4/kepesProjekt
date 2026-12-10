var kepek = new Kepek();
var feltoltes = new Feltoltes();
var url = "";
var title = "";

var kategoria = document.querySelector(".kategorizalo");
var mentesGomb = document.querySelector(".mentesGomb");

var fooldal = document.querySelector(".fooldal")
var kepSav = document.querySelector(".kepek")
var allatKepSav = document.querySelector(".allatokKepek")
var etelKepSav = document.querySelector(".etelekKepek")
var tajKepSav = document.querySelector(".tajKepek")
var grayScaleKepSav = document.querySelector(".grayscaleKepek")

async function betolt() {
    if (kepSav) {
        await kepek.getPictures();
    }

    else if (allatKepSav) {
        await kepek.getAllatokKep()
    }

    else if (etelKepSav) {
        await kepek.getEtelKep()
    }

    else if (tajKepSav) {
        await kepek.getTajKep()
    }

    else if (grayScaleKepSav) {
        await kepek.getGrayScaleKep()
    }


    if (fooldal) {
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
                title = kepElem.title
            });

            gombok.appendChild(gomb);
            kepElem.parentElement.appendChild(gombok);
        });
    }
}

if (mentesGomb && kategoria) {
    mentesGomb.addEventListener("click", function () {
        if (kategoria.value === "") {
            alert("Válassz kategóriát!");
            return;
        }

        feltoltes.kepekfeltolt({
            kep: url,
            kategoria: kategoria.value,
            title: title
        });
    });
}
betolt();