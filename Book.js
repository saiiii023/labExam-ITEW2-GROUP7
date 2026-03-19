class Book {
    #id;
    #title;
    #author;
    #category;
    #quantity;

    constructor(id, title, author, category, quantity) {
        this.#id = id;
        this.#title = title;
        this.#author = author;
        this.#category = category;
        this.#quantity = quantity;
    }

    

    getId() { return this.#id; }
    getTitle() { return this.#title; }
    getAuthor() { return this.#author; }
    getCategory() { return this.#category; }
    getQuantity() { return this.#quantity; }

    borrowBook() {
        if (this.#quantity > 0) {
            this.#quantity--;
        }
    }
}