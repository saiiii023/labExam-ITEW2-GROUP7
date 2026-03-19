class Transaction {
    constructor(id, bookId,bookAuthor,category, bookTitle, borrowerName) {
        this.id = id;
        this.bookId = bookId;
        
        this.bookAuthor = bookAuthor;
        this.category = category;
        this.bookTitle = bookTitle;
        this.borrowerName = borrowerName;
    }
}