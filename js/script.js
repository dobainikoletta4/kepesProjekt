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


        for (let i = 0; i < 21; i++) {
            do {
                random = Math.floor(Math.random() * data.length);
            } while (hasznaltKepek.includes(random));

            hasznaltKepek.push(random);

            var kepAdat = data[random];
            var random = Math.floor(Math.random() * data.length);
            var width = 500;
            var height = 400;

            var id = kepAdat.id
            var url = `https://picsum.photos/id/${id}/${width}/${height}`;
            var author = kepAdat.author;
            var kepek1 = new Kepek(id, url, author, height, width);
            console.log(i)
            kepek.innerHTML += `
            <div class="kep col-md-2 col-sm-12 px-2 d-flex justify-content-center align-items-center">
                <div>
                    <img src="${kepek1.getUrl()}" alt="${kepek1.getAuthor()}" title="${kepek1.getAuthor()}" class="img-fluid rounded-3">
                    <select class="form-select mt-2">
                        <option value="">-- Válassz kategóriát --</option>
                        <option value="allatok">Állatok</option>
                        <option value="etelek">Ételek</option>
                        <option value="tajak">Tájak</option>
                        <option value="grayscale">Grayscale</option>
                    </select>
                    <button type="button" class="btn btn-success mentesGomb w-100 mt-2">Mentés</button>
                </div>
            </div>`

            document.querySelector("select").addEventListener("change", () => {
                this.kategorizal[kepek1.getId()] = select.value;
            })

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
getPictures();