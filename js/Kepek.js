class Kepek {
    #id;
    #url;
    #author;
    #height;
    #width;

    constructor(id, url, author, height, width) {
        this.setId(id);
        this.setUrl(url);
        this.setAuthor(author);
        this.setHeight(height);
        this.setWidth(width);
    }

    setId(id){
        if (this.#id < 0) {
            this.#id = 1;
        }
        this.#id = id;
    }

    setUrl(url){
        this.#url = url;
    }

    setAuthor(author){
        this.#author = author;
    }

    setHeight(height){
        if (this.#height < 0) {
            this.#height = 400;
        }
        this.#height = height;
    }

    setWidth(width){
        if (this.#width < 0) {
            this.#width = 500;
        }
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

}


