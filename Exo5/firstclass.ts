class Book{
    title : string;
    author : string;
    pages : number;
    constructor(title: string, author: string, pages: number ){
        this.title = title
        this.author = author
        this.pages = pages
    
    }
    getSummary():void{
        console.log(
            `Title : ${this.title}
            Author : ${this.author}
            Pages : ${this.pages}
            `
        ); 
    }

}

class Ebook extends Book{
    fileSize : number;
    constructor(title:string, author: string, pages: number, files: number){
        super(title,author,pages)
        this.fileSize = files
    
    }

    getSummary():void{
        super.getSummary(),
        console.log(`File Size: ${this.fileSize}`);
        
    }
}



const book = new Ebook("Intro a l'Algo", "DER Moustapha",  320, 2);
console.log(book);
