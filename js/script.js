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
        if (fooldal) {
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
                    <button type="button" class="btn btn-success mentesGomb w-100 mt-2" data-bs-toggle="modal" data-bs-target="#kategoriaModal">Kategorizálás</button>
                </div>
            </div>`

                document.querySelector("select").addEventListener("change", () => {
                    this.kategorizal[kepek1.getId()] = select.value;
                })

            }
        }

    } catch (error) {
        alert(error + " Képek");
    }
}

async function getAllatokKep() {
    try {
        var response = await fetch("https://reeldev.hu/api/6b12cc3f697fd834410652/kepgyujto")
        var data = await response.json()
        document.querySelector(".allatokKepek").innerHTML = ""

        for (let i = 0; i < data.length; i++) {
            var kep = data[i]

            if (kep.kategoria === "allatok") {
                document.querySelector(".allatokKepek").innerHTML += `
                <div class="col-12 col-md-2 col-lg-3">
                    <img src="${kep.kep}" class="img-fluid rounded-3 kep" title="${kep.title}" alt="${kep.title}">
                </div>`
            }
        }
    } catch (error) {
        alert(error + " Állatos képek")
    }
}

async function getEtelKep() {
    try {
        var response = await fetch("https://reeldev.hu/api/6b12cc3f697fd834410652/kepgyujto")
        var data = await response.json()
        document.querySelector(".etelekKepek").innerHTML = ""

        for (let i = 0; i < data.length; i++) {
            var kep = data[i]

            if (kep.kategoria === "etelek") {
                document.querySelector(".etelekKepek").innerHTML += `
                <div class="col-12 col-md-2 col-lg-3">
                    <img src="${kep.kep}" class="img-fluid rounded-3 kep" title="${kep.title}" alt="${kep.title}">
                </div>`


            }
        }
    } catch (error) {
        alert(error + " Ételes képek")
    }
}

async function getTajKep() {
    try {
        var response = await fetch("https://reeldev.hu/api/6b12cc3f697fd834410652/kepgyujto")
        var data = await response.json()
        document.querySelector(".tajakKepek").innerHTML = ""

        for (let i = 0; i < data.length; i++) {
            var kep = data[i]

            if (kep.kategoria === "tajak") {
                document.querySelector(".tajakKepek").innerHTML += `
                <div class="col-12 col-md-2 col-lg-3">
                    <img src="${kep.kep}" class="img-fluid rounded-3 kep" title="${kep.title}" alt="${kep.title}">
                </div>`


            }
        }
    } catch (error) {
        alert(error + " Tájas képek")
    }
}

async function getGrayScaleKep() {
    try {
        var response = await fetch("https://reeldev.hu/api/6b12cc3f697fd834410652/kepgyujto")
        var data = await response.json()
        document.querySelector(".grayscaleKepek").innerHTML = ""

        for (let i = 0; i < data.length; i++) {
            var kep = data[i]

            if (kep.kategoria === "grayscale") {
                document.querySelector(".grayscaleKepek").innerHTML += `
                <div class="col-12 col-md-2 col-lg-3">
                    <img src="${kep.kep}" class="img-fluid rounded-3 kep" title="${kep.title}" alt="${kep.title}">
                </div>`


            }
        }
    } catch (error) {
        alert(error + " Tájas képek")
    }
}

async function betolt() {

    if (kepSav) {
        await getPictures();
    }

    else if (allatKepSav) {
        await getAllatokKep()
    }

    else if (etelKepSav) {
        await getEtelKep()
    }

    else if (tajKepSav) {
        await getTajKep()
    }

    else if (grayScaleKepSav) {
        await getGrayScaleKep()
    }
}

async function kepekfeltolt(kep) {
    try {
        var response = await fetch("https://reeldev.hu/api/6b12cc3f697fd834410652/kepgyujto", {
            method: "POST",
            headers: {
                "Content-type": "application/json"
            },
            body: JSON.stringify(kep)
        })

        var data = await response.json()

        if (data["message"] == "Data Created") {
            alert("Adat mentve!")
        }
    }
    catch (error) {
        alert(error)
    }
}

if (mentesGomb && kategoria) {
    mentesGomb.addEventListener("click", function () {
        if (kategoria.value === "") {
            alert("Válassz kategóriát!");
            return;
        }

        kepekfeltolt({
            kep: kepek1.getUrl(),
            kategoria: kategoria.value,
            title: kepek1.getAuthor()
        });
    });
}
betolt();
getPictures();