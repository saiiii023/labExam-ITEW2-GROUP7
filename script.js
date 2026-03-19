$(document).ready(function () {

    let books = [];
    let transactions = [];
    let transactionCounter = transactions.length + 1;

    books.push(new Book(1, "JavaScript Basics", "John Doe", "Programming", 3));
    books.push(new Book(2, "CSS Design Patterns", "Jane Smith", "Design", 2));
    books.push(new Book(3, "Data Science 101", "Alice Wong", "Data Science", 1));
    books.push(new Book(4, "Python Programming", "Bob Lee", "Programming", 2));
    books.push(new Book(5, "UI/UX Principles", "Cathy Tan", "Design", 1));
    books.push(new Book(6, "Machine Learning Guide", "David Kim", "Data Science", 2));

    function displayBooks(filterCategory = "All") {
        $("#bookTableBody").empty();

        for (let i = 0; i < books.length; i++) {
            let book = books[i];
            

            if (filterCategory !== "All" && book.getCategory() !== filterCategory) {
                continue;
            }

            let row = $("<tr></tr>");

            row.append($("<td></td>").text(book.getId()));
            row.append($("<td></td>").text(book.getTitle()));
            row.append($("<td></td>").text(book.getAuthor()));
            row.append($("<td></td>").text(book.getCategory()));
            row.append($("<td></td>").text(book.getQuantity()));

            let borrowBtn = $("<button class='btn btn-success btn-sm'>Borrow</button>");

            if (book.getQuantity() === 0) {
                borrowBtn.attr("disabled", "disabled");
                row.addClass("table-danger");
                borrowBtn.text("Out of Stock");
                borrowBtn.removeClass("btn btn-primary btn-sm");
                borrowBtn.addClass("btn btn-danger btn-sm");
            }

            borrowBtn.click(function () {
                borrowBook(i);
            });

            row.append($("<td></td>").append(borrowBtn));
            $("#bookTableBody").append(row);
        }
    }

    function borrowBook(index) {
        let borrower = prompt("Enter your name:");

        if (!borrower || borrower.trim() === "") {
            borrower = "Empty";
         
        }

        let book = books[index];

        book.borrowBook();

        let transaction = new Transaction(
            transactionCounter++,
            book.getId(),
            book.getAuthor(),
            book.getCategory(),
            book.getTitle(),
            borrower.trim()
        );

        transactions.push(transaction);

        displayBooks($("#categoryFilter").val());
        displayTransactions();
    }

    function displayTransactions() {
        $("#transactionTableBody").empty();

        for (let i = 0; i < transactions.length; i++) {
            let t = transactions[i];

            let row = $("<tr></tr>");
            row.append($("<td></td>").text(t.id));
            row.append($("<td></td>").text(t.bookId));
            row.append($("<td></td>").text(t.bookAuthor));
            row.append($("<td></td>").text(t.category));
            row.append($("<td></td>").text(t.bookTitle));
            row.append($("<td></td>").text(t.borrowerName));

            $("#transactionTableBody").append(row);
        }
    }

    $("#categoryFilter").change(function () {
        let selectedCategory = $(this).val();
        displayBooks(selectedCategory);
    });

    displayBooks();
    displayTransactions();

});