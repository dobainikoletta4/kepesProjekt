class Kepek {

    constructor() {
        this.kategorizal = {}
    }

    async getPictures() {
        try {
            var kepek = document.querySelector(".kepek");

            var response = await fetch("https://picsum.photos/v2/list?page=1&limit=1000");
            var data = await response.json();
            var hasznaltKepek = [];

            for (let i = 0; i < 20; i++) {
                var random;

                do {
                    random = Math.floor(Math.random() * data.length);
                } while (hasznaltKepek.includes(random));

                hasznaltKepek.push(random);

                var kepAdat = data[random];
                var kep = document.createElement("img");
                var random = Math.floor(Math.random() * data.length);
                var kepAdat = data[random];

                kep.src = `https://picsum.photos/id/${kepAdat.id}/500/400`;
                kep.alt = kepAdat.author;
                kep.title = kepAdat.author;
                kep.classList.add("img-fluid", "rounded-3", "kep");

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


    async getAllatokKep() {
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

    async getEtelKep() {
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

    async getTajKep() {
        try {
            var response = await fetch("https://reeldev.hu/api/6b12cc3f697fd834410652/kepgyujto")
            var data = await response.json()
            document.querySelector(".tajakKepek").innerHTML = ""

            for (let i = 0; i < data.length; i++) {
                var kep = data[i]

                if (kep.kategoria === "etelek") {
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

    async getGrayScaleKep() {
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


}


