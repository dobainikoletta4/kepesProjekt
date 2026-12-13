var mentesGomb = document.querySelector(".mentesGomb");
var modalMentesGomb = document.querySelector(".modalMentesGomb")
var kepReset = document.querySelector(".kepReset")
var kepResetModal = document.querySelector(".kepResetModal")
var modalKepek = document.querySelector(".modalKepek")
var feltoltGomb = document.querySelector(".feltolt")
var titleInput = document.querySelector(".titleInput")
var selectInput = document.querySelector(".selectInput")
var fajlInput = document.querySelector(".fajl")
var kategorizalo = document.querySelector(".kategorizalo");


var modalKepUrl;
var kivalasztottUrl;
var kivalasztottAuthor;
var kepek1 = new Kepek()

var keresosav = document.querySelector(".keresosav");
var keresesGomb = document.querySelector(".kereses");

var fooldal = document.querySelector(".fooldal")
var kepSav = document.querySelector(".kepek")
var kedvencekSav = document.querySelector(".kedvencek")
var allatKepSav = document.querySelector(".allatokKepek")
var etelKepSav = document.querySelector(".etelekKepek")
var tajKepSav = document.querySelector(".tajakKepek")
var grayScaleKepSav = document.querySelector(".grayscaleKepek")
var egyebSav = document.querySelector(".egyebKepek")

// ---------------------------------------------------- API HÍVÁS  ---------------------------------------------------- //
async function getPictures() {
    try {
        if (fooldal) {
            var kepek = document.querySelector(".kepek");
            var random;
            var response = await fetch("https://picsum.photos/v2/list?page=1&limit=100");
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
                kepek1 = new Kepek(id, url, author, height, width);

                kepek.innerHTML += `
                <div class="col-12 col-md-6 col-lg-4 mb-4 d-flex">
                    <div class="kepKartya w-100 p-3 rounded-3">

                        <img src="${kepek1.getUrl()}"
                            class="img-fluid rounded-3 w-100"
                            title="${kepek1.getAuthor()}"
                            alt="${kepek1.getAuthor()}">

                        <p class="fw-bold text-black mt-3 text-center">
                            ${kepek1.getAuthor()}
                        </p>

                        <div class="d-flex gap-2 w-100">

                            <button type="button"
                                class="btn btn-success w-50"
                                onclick="kivalasztottUrl = '${url}'; kivalasztottAuthor = '${author}'"
                                data-bs-toggle="modal"
                                data-bs-target="#kategoriaModal">
                                Kategorizálás
                            </button>

                            <button type="button"
                                class="btn btn-info w-50"
                                onclick="kedvencekMentes('${kepek1.getUrl()}','${kepek1.getAuthor()}')">
                                Tetszik
                            </button>

                        </div>
                    </div>
                </div>
            `;
            }
        }

    } catch (error) {
        alert(error + " Képek");
    }
}

// ---------------------------------------------------- FELTÖLT MODALHOZ  ---------------------------------------------------- //
async function modalKepBetolt() {
    try {
        var response = await fetch("https://picsum.photos/v2/list?page=1&limit=100");
        var data = await response.json();
        var hasznaltKepek = [];

        modalKepek.innerHTML = "";

        for (var i = 0; i < 12; i++) {
            var random;

            do {
                random = Math.floor(Math.random() * data.length);
            } while (hasznaltKepek.includes(random));

            hasznaltKepek.push(random);

            var kep = data[random];
            var title = titleInput.value
            var url = "https://picsum.photos/id/" + kep.id + "/200/150";

            modalKepek.innerHTML += `
                <div class="col-4 mb-2">
                    <img
                        src="${url}"
                        class="img-fluid rounded-3 modalKep"
                        alt="${title}"
                        onclick="kivalasztKep('${url}', this)"
                    >
                </div>
            `;
        }
    }
    catch (error) {
        alert(error + " Modal kép")
    }
}

function kivalasztKep(url, kep) {
    modalKepUrl = url
    var kepek = document.querySelectorAll(".modalKep")
    for (let i = 0; i < kepek.length; i++) {
        kepek[i].classList.remove("valasztott")
    }

    kep.classList.add("valasztott")
}


if (modalKepek) {
    modalKepBetolt()
}

// ---------------------------------------------------- KÉPLEKÉRÉS  ---------------------------------------------------- //

async function getAllatokKep() {
    try {
        var response = await fetch("https://reeldev.hu/api/6b12cc3f697fd834410652/kepgyujto2")
        var data = await response.json()
        document.querySelector(".allatokKepek").innerHTML = ""

        for (let i = 0; i < data.length; i++) {
            var kep = data[i]

            if (kep.kategoria === "allatok") {
                document.querySelector(".allatokKepek").innerHTML += `
                <div class="col-12 col-md-6 col-lg-4 mb-4 d-flex">
                    <div class="kepKartya w-100 p-3 rounded-3">

                        <img src="${kep.kep}"
                        class="img-fluid rounded-3 w-100"
                        title="${kep.title}"
                        alt="${kep.title}">

                        <p class="fw-bold text-black mt-3 text-center">
                        ${kep.title}
                        </p>
                    </div>
                </div>
            `;

            }
        }
    } catch (error) {
        alert(error + " Állatos képek")
    }
}

async function getEtelKep() {
    try {
        var response = await fetch("https://reeldev.hu/api/6b12cc3f697fd834410652/kepgyujto2")
        var data = await response.json()
        document.querySelector(".etelekKepek").innerHTML = ""

        for (let i = 0; i < data.length; i++) {
            var kep = data[i]

            if (kep.kategoria === "etelek") {
                document.querySelector(".etelekKepek").innerHTML += `
                <div class="col-12 col-md-6 col-lg-4 mb-4 d-flex">
                    <div class="kepKartya w-100 p-3 rounded-3">

                        <img src="${kep.kep}"
                        class="img-fluid rounded-3 w-100"
                        title="${kep.title}"
                        alt="${kep.title}">

                        <p class="fw-bold text-black mt-3 text-center">
                        ${kep.title}
                        </p>
                    </div>
                </div>
            `;
            }
        }
    } catch (error) {
        alert(error + " Ételes képek")
    }
}

async function getTajKep() {
    try {
        var response = await fetch("https://reeldev.hu/api/6b12cc3f697fd834410652/kepgyujto2")
        var data = await response.json()
        document.querySelector(".tajakKepek").innerHTML = ""

        for (let i = 0; i < data.length; i++) {
            var kep = data[i]

            if (kep.kategoria === "tajak") {
                document.querySelector(".tajakKepek").innerHTML += `
                <div class="col-12 col-md-6 col-lg-4 mb-4 d-flex">
                    <div class="kepKartya w-100 p-3 rounded-3">

                        <img src="${kep.kep}"
                        class="img-fluid rounded-3 w-100"
                        title="${kep.title}"
                        alt="${kep.title}">

                        <p class="fw-bold text-black mt-3 text-center">
                        ${kep.title}
                        </p>
                    </div>
                </div>
            `;
            }
        }
    } catch (error) {
        alert(error + " Tájas képek")
    }
}

async function getGrayScaleKep() {
    try {
        var response = await fetch("https://reeldev.hu/api/6b12cc3f697fd834410652/kepgyujto2")
        var data = await response.json()
        document.querySelector(".grayscaleKepek").innerHTML = ""

        for (let i = 0; i < data.length; i++) {
            var kep = data[i]

            if (kep.kategoria === "grayscale") {
                document.querySelector(".grayscaleKepek").innerHTML += `
                <div class="col-12 col-md-6 col-lg-4 mb-4 d-flex">
                    <div class="kepKartya w-100 p-3 rounded-3">

                        <img src="${kep.kep}"
                        class="img-fluid rounded-3 w-100"
                        title="${kep.title}"
                        alt="${kep.title}">

                        <p class="fw-bold text-black mt-3 text-center">
                        ${kep.title}
                        </p>
                    </div>
                </div>
            `;
            }
        }
    } catch (error) {
        alert(error + " Tájas képek")
    }
}

async function getEgyebKep() {
    try {
        var response = await fetch("https://reeldev.hu/api/6b12cc3f697fd834410652/kepgyujto2")
        var data = await response.json()
        document.querySelector(".egyebKepek").innerHTML = ""

        for (let i = 0; i < data.length; i++) {
            var kep = data[i]

            if (kep.kategoria === "egyeb") {
                document.querySelector(".egyebKepek").innerHTML += `
                <div class="col-12 col-md-6 col-lg-4 mb-4 d-flex">
                    <div class="kepKartya w-100 p-3 rounded-3">

                        <img src="${kep.kep}"
                        class="img-fluid rounded-3 w-100"
                        title="${kep.title}"
                        alt="${kep.title}">

                        <p class="fw-bold text-black mt-3 text-center">
                        ${kep.title}
                        </p>
                    </div>
                </div>
            `;
            }
        }
    } catch (error) {
        alert(error + " Egyéb képek")
    }
}

// ---------------------------------------------------- BETÖLTÉS & GOMBOK, MENTÉS  ---------------------------------------------------- //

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

    else if (egyebSav) {
        await getEgyebKep()
    }

    if (kedvencekSav) {
        await getKedvencek()


    }
}

async function save(url, title, kategoriaValue) {
    try {

        if (!url) {
            alert("Válassz képet")
            return
        }

        else if (kategoriaValue === "") {
            alert("Válassz kategoriát!")
            return
        }
        var nagyobbKepUrl = url.replace("200/150", "500/400")
        var response = await fetch("https://reeldev.hu/api/6b12cc3f697fd834410652/kepgyujto2", {
            method: "POST",
            headers: {
                "Content-type": "application/json"
            },
            body: JSON.stringify({
                kep: nagyobbKepUrl,
                kategoria: kategoriaValue,
                title: title
            })
        });

        var data = await response.json();

        if (data["message"] == "Data Created") {
            alert("Adat sikeresen mentve!");
        }

    } catch (error) {
        alert(error);
    }
}

async function kedvencekMentes(kep, cim) {
    try {
        var response = await fetch("https://reeldev.hu/api/6b12cc3f697fd834410652/kedvencKepek2", {
            method: "POST",
            headers: {
                "Content-type": "application/json"
            },
            body: JSON.stringify({
                kep: kep,
                title: cim
            })
        });
        var data = await response.json();
        await getKedvencek();
    } catch (error) {
        alert(error);
    }
};

async function getKedvencek() {
    try {
        var response = await fetch("https://reeldev.hu/api/6b12cc3f697fd834410652/kedvencKepek2");
        var data = await response.json();
        document.querySelector(".kedvencek").innerHTML = "";

        for (let i = 0; i < data.length; i++) {
            const kep = data[i];
            document.querySelector(".kedvencek").innerHTML += `
            <div class="col-12 col-md-6 col-lg-4 mb-4 d-flex">
                <div class="kepKartya w-100 p-3 rounded-3">

                    <img src="${kep.kep}"
                    class="img-fluid rounded-3 w-100"
                    title="${kep.title}"
                    alt="${kep.title}">

                    <p class="fw-bold text-black text-center">
                        ${kep.title}
                    </p>

                </div>
            </div>`;
        }
    } catch (error) {
        alert(error);
    }
}
// ---------------------------------------------------- FÁJL MENTÉS ---------------------------------------------------- //

if (modalMentesGomb) {
    modalMentesGomb.addEventListener("click", function () {

        if (titleInput.value.trim() === "") {
            alert("Kérlek, adj meg egy címet!");
            return;
        }

        var fajl = fajlInput.files[0]

        if (!fajl) {
            save(modalKepUrl, titleInput.value, selectInput.value)
            return
        }

        var reader = new FileReader()

        reader.onload = function () {
            save(reader.result, titleInput.value, selectInput.value)
            selectInput.value = ""
        }

        reader.onerror = function () {
            alert("Nem lehet beolvasni a képet.")
        }

        reader.readAsDataURL(fajl)

        if (kategorizalo) {
            kategorizalo.value = "";
        }
    })
}

if (mentesGomb) {
    mentesGomb.addEventListener("click", function () {
        if (kivalasztottUrl == null) {
            alert("Válassz képet!");
            return;
        }


        save(kivalasztottUrl, kivalasztottAuthor, kategorizalo.value);

        kategorizalo.value = ""
    });
}

if (kepReset) {
    kepReset.addEventListener("click", () => {
        document.querySelector(".kepek").innerHTML = ""
        getPictures()
    })
}

if (kepResetModal) {
    kepResetModal.addEventListener("click", () => {
        document.querySelector(".modalKepek").innerHTML = ""
        modalKepBetolt()
    })
}

async function kereses() {
    try {
        var response = await fetch("https://reeldev.hu/api/6b12cc3f697fd834410652/kepgyujto2");
        var data = await response.json();

        var keresettSzo = (keresosav.value).toLowerCase().trim();

        if (keresettSzo === "") {
            alert("Írj be egy keresési kifejezést!");
            return;
        }
        var kepek =
            document.querySelector(".kepek") ||
            document.querySelector(".allatokKepek") ||
            document.querySelector(".etelekKepek") ||
            document.querySelector(".tajakKepek") ||
            document.querySelector(".grayscaleKepek") ||
            document.querySelector(".egyebKepek");

        kepek.innerHTML = "";
        var talalat = 0;


        for (let i = 0; i < data.length; i++) {
            var kep = data[i];

            var kategoria = String(kep.kategoria || "").toLowerCase();
            var cim = String(kep.title || "").toLowerCase();

            if (kategoria.includes(keresettSzo) || cim.includes(keresettSzo)) {

                if (!kep.kep) {
                    continue;
                }

                talalat++;

                kepek.innerHTML += `
                    <div class="kep col-12 col-sm-6 col-md-4 col-lg-3 px-2 mb-3">
                        <div>
                            <img src="${kep.kep}" alt="${kep.title || "Kép"}" title="${kep.title || "Kép"}" class="img-fluid rounded-3">
                            <p class="fw-bold text-black mt-2 text-center">
                                ${kep.title || "Névtelen kép"}
                            </p>
                        </div>
                    </div>
                `;
            }
        }

        if (talalat === 0) {
            kepek.innerHTML = `
                <p class="text-black text-center">
                    Nincs találat!
                </p>
            `;
        }

    } catch (error) {
        alert(error);
    }
}

if (keresesGomb) {
    keresesGomb.addEventListener("click", () => {
        kereses();
    });
}

betolt();