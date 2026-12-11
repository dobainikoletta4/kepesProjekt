class Kepek {
    #id;
    #url;
    #author;
    #height;
    #width;

    constructor(id, url, author, height, width) {
        this.kategorizal = {}
        this.setId(id);
        this.setUrl(url);
        this.setAuthor(author);
        this.setHeight(height);
        this.setWidth(width);
    }

    setId(id){
        this.#id = id;
    }

    setUrl(url){
        this.#url = url;
    }

    setAuthor(author){
        this.#author = author;
    }

    setHeight(height){
        this.#height = height;
    }

    setWidth(width){
        this.#width = width;
    }

    getId(){
        return this.#id;
    }

    getUrl(){
        return this.#url;
    }

    getAuthor(){
        return this.#author;
    }

    getHeight(){
        return this.#height;
    }

    getWidth(){
        return this.#width;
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


