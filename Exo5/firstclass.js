"use strict";
class Book {
    title;
    author;
    pages;
    constructor(title, author, pages) {
        this.title = title;
        this.author = author;
        this.pages = pages;
    }
    getSummary() {
        console.log(`Title : ${this.title}
            Author : ${this.author}
            Pages : ${this.pages}
            `);
    }
}
class Ebook extends Book {
    fileSize;
    constructor(title, author, pages, files) {
        super(title, author, pages);
        this.fileSize = files;
    }
    getSummary() {
        super.getSummary(),
            console.log(`File Size: ${this.fileSize}`);
    }
}
const book = new Ebook("Intro a l'Algo", "DER Moustapha", 320, 2);
console.log(book);
