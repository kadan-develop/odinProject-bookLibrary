const container = document.getElementById('container');
const buttonAdd = document.getElementById('addBookBtn');
const submitBtn = document.getElementById('submitButton');
const formContainer = document.getElementById('formContainer'); 

const myLibrary = [];


// SHOW FORM
buttonAdd.addEventListener('click', () => {
    buttonAdd.classList.add('hidden');
    formContainer.style.display = 'block';
});

// SUBMIT FORM
submitBtn.addEventListener('click', function(event) {

    event.preventDefault();

    const title = document.getElementById('title').value;
    const author = document.getElementById('author').value;
    const pages = document.getElementById('pages').value;
    const read = document.getElementById('read').checked;

    if (title === '' || author === '' || pages === '') {
        alert('Please fill in all fields');
        return;
    }

    const userNewBook = new Book(title, author, pages, read);

    myLibrary.push(userNewBook);

    displayBooks();

    document.getElementById('bookForm').reset();
    formContainer.style.display = 'none';
    buttonAdd.classList.remove('hidden');

});


function Book(title, author,pages,read) {

    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.id = crypto.randomUUID(); 

    this.info = function() {
        return `${this.title} by ${this.author}, ${this.pages} pages, ${this.read ? 'read' : 'not read yet'}`;
    }
}

function toggleReadStatus(id) {
    const book = myLibrary.find(book => book.id === id);
    if (book) {
        book.read = !book.read;
        displayBooks();
    }
}

function addBookToLibrary() {
    const myBook = new Book("How To Succed in Life", "Daniel Doe", 250, false);
    const joshBook = new Book("How To Succed in Life", "John Doe", 250, false);
    const danielBook = new Book("How To Succed in Life", "Julia Doe", 250, false);


    myLibrary.push(myBook);
    myLibrary.push(joshBook);
    myLibrary.push(danielBook);
    
}


function displayBooks() {
    let html = '';

    myLibrary.forEach(book => {
        
        html += `<div class="book">
                    <h2>${book.title}</h2>
                    <p>${book.author}</p>
                    <p>${book.pages} pages</p>
                    <p>${book.read ? 'Read' : 'Not read yet'}</p>
                    <button class="toggleReadBtn" onclick="toggleReadStatus('${book.id}')">${book.read ? 'Mark as Unread' : 'Mark as Read'}</button>
                    <button class="removeBtn" onclick="removeBook('${book.id}')">Remove</button>
                </div>`;   

    });

    container.innerHTML = html;

}

function removeBook(id) {
    const bookIndex = myLibrary.findIndex(book => book.id === id);
    if (bookIndex !== -1) {
        myLibrary.splice(bookIndex, 1);
        displayBooks();
    }
}

// Initial setup

addBookToLibrary();
displayBooks();

