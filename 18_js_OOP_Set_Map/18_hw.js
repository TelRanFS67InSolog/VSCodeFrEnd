// 1 Book

class Book {
    #id;
    #title;
    #author;
    #year;
    #pages;
    constructor(id, title, author, year, pages) {

        this.#id = (Number.isInteger(id) && id > 0) ? id : 0;
        this.#title = !(typeof title !== 'string' || title.trim() === "") ? title : "";
        this.#author = !(typeof author !== 'string' || author.trim() === "") ? author : "";
        this.#year = (Number.isInteger(year) && year > 0) ? year : 0;
        this.#pages = (Number.isInteger(pages) && pages > 0) ? pages : 0;
    }
    get id(){
        return this.#id;
    }
    get title(){
        return this.#title;
    }
    get author(){
        return this.#author;
    }
    get year(){
        return this.#year;
    }
    get pages(){
        return this.#pages;
    }
    isValid() {
        let id = this.#id;
        let title = this.#title;
        let author = this.#author;
        let year = this.#year;
        let pages = this.#pages;
        if (!Number.isInteger(id) && !Number.isInteger(year) && !Number.isInteger(pages) && year <= 0 && pages <= 0 && id <= 0
            && (typeof title !== 'string') && (typeof author !== 'string')) {
            return false;
        }
        if (title.trim() == '' || author.trim() == '') {
            return false;
        }
        return true;

    }

    isValid2() {
        return this.isValidNumber(this.#id) && this.isValidString(this.#title) && this.isValidString(this.#author)
            && this.isValidNumber(this.#year) && this.isValidNumber(this.#pages);
    }

    isValidNumber(value) {
        return (Number.isInteger(value) && value > 0);
    }

    isValidString(value) {
        return (value !== "" && typeof value === 'string' && value.trim() !== "");
    }

    getInfo() {
        return `${this.#id}-${this.#title}-${this.#author}-${this.#year}-${this.#pages}pages.`;
    }

    isWrittenBy(author) {
        let uniAuthor = this.#author
        return (author.trim().toLowerCase() === uniAuthor.trim().toLowerCase());
    }

}

// 2 

class Library {
    #books = [];
    #bookById = new Map();
    //#bookSetId = new Set([this.#bookById.keys()]);
    addBook(book) {
        if (!(book instanceof Book && book.isValid)) {
            return false;
        }
        if (this.#books.some(i => i.id === book.id)) {
            return false;
        }
        this.#books.push(book);
        this.#bookById.set(book.id,book);
        return true;
    }

    findBookById(id){
        return this.#bookById.get(id) ?? null;
    }
    removeBook(id){
        const del = this.#books.findIndex(dl=>dl.id===id);
        if(del===-1){
            return false;
        }
        this.#books.splice(del, 1);
        this.#bookById.delete(id);
        return true;
    }
    getAllBooks(){
        return [...this.#books]
    }
    getBooksByAuthor(author){
        return this.#books.filter((b)=>(b.isWrittenBy(author)))
    }
    getUniqueAuthors(){
        let authorArr = this.#books.map((b)=>b.author);
        authorArr = new Set(authorArr);
        return [...authorArr].sort();
    }
    countBooksByYear(){
        let years = this.#books.map(yr=>yr.year);
        let yearsMap = years.reduce((acc,yr)=>{
            acc.set(yr,(acc.get(yr)??0)+1);
            return acc;
        },new Map());
        return yearsMap;
    }
}

const book1 = new Book(123, "title3", "author1", 1984, 543);
console.log(book1.getInfo());
console.log(book1.isWrittenBy("author1"));
const book2 = new Book(124, "title2", "author2", 1780, 234);
const book3 = new Book(126, "title4", "author2", 1785, 234);
const book4 = new Book(128, "title1", "author1", 1984, 234);
console.log(book2.isValid());
console.log(book1.isValid2());
console.log(book1.id)
const library = new Library();
console.log(library.addBook(book1));
console.log(library.findBookById(128));
console.log(library.getAllBooks());
console.log(library.removeBook(123));
console.log(library.getAllBooks());
console.log(library.addBook(book2));
console.log(library.addBook(book3));
console.log(library.addBook(book1));
console.log(library.addBook(book4));
console.log(library.addBook(book4));
console.log(library.findBookById(128));
console.log(library.getAllBooks());
console.log(library.getUniqueAuthors());
console.log(library.getBooksByAuthor("author1"))
console.log(library.getUniqueAuthors());
console.log(library.getAllBooks());
console.log(library.countBooksByYear());
