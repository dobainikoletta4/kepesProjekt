class Kepek {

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

                oszlop.appendChild(kep);
                kepek.appendChild(oszlop);
            }

        } catch (error) {
            alert(error + "Képek");
        }
    }


    torol(item)
    { 
        for(i in arr)
           if(arr[i] == item)
              arr.splice(i,1)
    }

}


