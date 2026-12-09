class Kepek {

    constructor() {
        this.kategorizal = {}
    }

    async getPictures() {
        try {
            var kepek = document.querySelector(".kepek");

            var response = await fetch("https://picsum.photos/v2/list?page=1&limit=100");
            var data = await response.json();
            var hasznaltKepek = [];

            for (let i = 0; i < 18; i++) {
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
            alert(error + "Képek");
        }
    }



}


