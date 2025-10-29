
let myLibrary = [];

function Book(title, author, pages, read) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
}

function render(){
    let libraryBook = document.querySelector(".library");
    libraryBook.innerHTML = "";
    
    myLibrary.forEach((book, index) => {
        const card = document.createElement("div");
        card.classList.add("book-card");
        card.innerHTML = `
            <button class="delete-btn" data-index="${index}">x</button>
            <h3>${book.title}</h3>
            <p><strong>Author:</strong> ${book.author}</p>
            <p><strong>Pages:</strong> ${book.pages}</p>
            <p><strong>Status:</strong> ${book.read ? 'Read' : 'Not Read'}</p>
        `;
        libraryBook.appendChild(card);
    });
    deleteBook();
}

function deleteBook(){
    const deleteButtons = document.querySelectorAll(".delete-btn");
    deleteButtons.forEach(button => {
        button.addEventListener("click", function() {
            const index = this.dataset.index;
            myLibrary.splice(index, 1);
            render();
        });
    });
}


function addBookToLibrary() {
    let title = document.querySelector("#title").value;
    let author = document.querySelector("#author").value;
    let pages = document.querySelector("#pages").value;
    let read = document.querySelector("#read").checked;
    let newBook = new Book(title, author, pages, read);
    myLibrary.push(newBook);
    render();
}

let newBookbtn = document.querySelector("#new-book-btn");
newBookbtn.addEventListener("click", function(){

    let newBookForm = document.querySelector("#new-book-form");
    newBookForm.style.display = "flex";
})

const newBookForm = document.querySelector('#new-book-form');
const authorInput = document.getElementById('author');
const titleInput = document.getElementById('title');
const pagesInput = document.getElementById('pages');

const authorError = document.getElementById('author-error');
const titleError = document.getElementById('title-error');
const pagesError = document.getElementById('pages-error');


newBookForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const isTitleValid = isValidInput(titleInput);
    setInputClass(titleInput, isTitleValid);
    updateError(titleError, isTitleValid, "Please enter a title!");

    const isAuthorValid = isValidInput(authorInput);
    setInputClass(authorInput, isAuthorValid);
    updateError(authorError, isAuthorValid, "Please enter an author name!");

    const isPagesValid = isValidInput(pagesInput);
    setInputClass(pagesInput, isPagesValid);
    updateError(pagesError, isPagesValid, "Please enter the page amount!");

    const isFormValid = isTitleValid && isAuthorValid && isPagesValid;

    if (isFormValid){
        addBookToLibrary();
        newBookForm.reset();
    }
});


/** 
  @param {HTMLElement} inputElement 
  @returns {boolean}
*/
const isValidInput = (inputElement) => {
    return inputElement.value.length !== 0;
};

/**
 * @param {HTMLElement} inputElement
 * @param {boolean} isValid
 */

const setInputClass = (inputElement, isValid) => {
    inputElement.className = isValid ? "valid" : "invalid";
};

/**
 * @param {HTMLElement} errorElement
 * @param {boolean} isValid
 * @param {string} errorMessage
 */

const updateError = (errorElement, isValid, errorMessage) => {
    if (isValid) {
        errorElement.textContent = "";
        errorElement.removeAttribute("class");
    } else {
        errorElement.textContent = errorMessage;
        errorElement.setAttribute("class", "active");
    }
};

// const handleInput = () => {
//     const validity = isValidAuthor();
//     setAuthorClass(validity);
//     updateAuthorError(validity);
// }

// const handleSubmit = (event) => {
//     event.preventDefault();
//     const validity = isValidAuthor();
//     setAuthorClass(validity);
//     updateAuthorError(validity);
// }




