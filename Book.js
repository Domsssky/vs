/**
 * Book Class - Encapsulates book data
 */
class Book {
    constructor(id, title, author, category, isAvailable = true) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.category = category;
        this.isAvailable = isAvailable;
    }
}

