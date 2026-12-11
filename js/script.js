var feltoltes = new Feltoltes();

var kategoria = document.querySelector(".kategorizalo");
var mentesGomb = document.querySelector(".mentesGomb");

var fooldal = document.querySelector(".fooldal")
var kepSav = document.querySelector(".kepek")
var allatKepSav = document.querySelector(".allatokKepek")
var etelKepSav = document.querySelector(".etelekKepek")
var tajKepSav = document.querySelector(".tajKepek")
var grayScaleKepSav = document.querySelector(".grayscaleKepek")


async function getPictures() {
    try {
        var kepek = document.querySelector(".kepek");
        var random;
        var response = await fetch("https://picsum.photos/v2/list?page=1&limit=1000");
        var data = await response.json();
        var hasznaltKepek = [];


        for (let i = 0; i < 20; i++) {
            do {
                random = Math.floor(Math.random() * data.length);
            } while (hasznaltKepek.includes(random));

            hasznaltKepek.push(random);

            var kepAdat = data[random];
            var kep = document.createElement("img");
            var random = Math.floor(Math.random() * data.length);
            var kepAdat = data[random];
            var width = 500;
            var height = 400;

            var url = kep.src = `https://picsum.photos/id/${kepAdat.id}/500/400`;
            var author = kep.alt = kepAdat.author;
            var id = kepAdat.id

            kep.title = kepAdat.author;
            kep.classList.add("img-fluid", "rounded-3", "kep");
            
            var kepek = new Kepek(id, url, author, height, width);

            var oszlop = document.createElement("div");
            oszlop.classList.add("col-12", "col-md-2", "col-lg-3");

            var select = document.createElement("select")
            select.classList.add("form-select", "mt-2")
            select.innerHTML = `
                        <option value="">-- Válassz kategóriát --</option>
                        <option value="allatok">Állatok</option>
                        <option value="etelek">Ételek</option>
                        <option value="tajak">Tájak</option>
                        <option value="grayscale">Grayscale</option>`

            select.addEventListener("change", () => {
                this.kategorizal[kepAdat.id] = select.value;
            })

            var button = document.createElement("button")
            button.classList.add("btn", "btn-success", "mentesGomb", "w-100", "mt-2")
            button.innerHTML = "Mentés"


            oszlop.appendChild(kep);
            kepek.appendChild(oszlop);

        }

    } catch (error) {
        alert(error + " Képek");
    }
}



async function betolt() {
    /*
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

*/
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