class Kepek {

    async getPictures() {
        try {
            var kepek = document.querySelector(".kepek");
            kepek.innerHTML = "";

            for (let i = 1; i <= 16; i++) {
                var kep = document.createElement("img");
                var random = Math.floor(Math.random() * 1000);
                var response = await fetch(`https://picsum.photos/v2/list?page=1&limit=100`);
                var data = await response.json();

                kep.src = `https://picsum.photos/seed/${random}/500/400`;
                kep.alt = data.author;
                kep.title = data.author;
                kep.className = "img-fluid rounded-3 kep";

                var oszlop = document.createElement("div");
                oszlop.className = "col-12 col-md-2 col-lg-3";

                oszlop.appendChild(kep);
                kepek.appendChild(oszlop);
            }

        } catch (error) {
            alert(error);
        }
    }

}


