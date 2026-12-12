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
        this.#id = id < 0 ? 1 : id
    }

    setUrl(url){
        this.#url = url;
    }

    setAuthor(author){
        this.#author = author;
    }

    setHeight(height){
        this.#height = height < 0 ? 400 : height;
    }

    setWidth(width){
        this.#width = width < 0 ? 500 : width;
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


