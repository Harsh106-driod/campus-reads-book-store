// Book Details

const books = [
    {
        id: 1,
        name: "The Alchemist",
        author: "Paulo Coelho",
        price: 299,
        image: "https://covers.openlibrary.org/b/isbn/9780061122415-L.jpg"
    },
    {
        id: 2,
        name: "Atomic Habits",
        author: "James Clear",
        price: 399,
        image: "https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg"
    },
    {
        id: 3,
        name: "Wings of Fire",
        author: "A.P.J. Abdul Kalam",
        price: 250,
        image: "https://covers.openlibrary.org/b/isbn/9788173711466-L.jpg"
    },
    {
        id: 4,
        name: "Ikigai",
        author: "Hector Garcia",
        price: 350,
        image: "https://covers.openlibrary.org/b/isbn/9780143130727-L.jpg"
    },
    {
        id: 5,
        name: "Rich Dad Poor Dad",
        author: "Robert Kiyosaki",
        price: 320,
        image: "https://covers.openlibrary.org/b/isbn/9781612680194-L.jpg"
    }
];

let cart = [];


// Display Books

function displayBooks() {

    let bookList = document.getElementById("book-list");

    bookList.innerHTML = "";

    books.forEach(book => {

        bookList.innerHTML += `
            <div class="book-card">

                <img src="${book.image}"
                     alt="${book.name}"
                     onerror="this.style.display='none'">

                <h3>${book.name}</h3>

                <p>Author: ${book.author}</p>

                <p>Price: ₹${book.price}</p>

                <button onclick="addToCart(${book.id})">
                    Add to Cart
                </button>

            </div>
        `;
    });
}


// Add to Cart

function addToCart(id) {

    let selectedBook = books.find(book => book.id === id);

    let existingBook = cart.find(book => book.id === id);

    if (existingBook) {
        existingBook.quantity++;
    } else {
        cart.push({
            ...selectedBook,
            quantity: 1
        });
    }

    updateCart();
}


// Remove from Cart

function removeFromCart(id) {

    cart = cart.filter(book => book.id !== id);

    updateCart();
}


// Clear Cart

function clearCart() {

    cart = [];

    updateCart();
}


// Update Cart

function updateCart() {

    let cartItems = document.getElementById("cart-items");

    let total = 0;

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = "Your cart is empty.";
    }

    cart.forEach(book => {

        let subtotal = book.price * book.quantity;

        total += subtotal;

        cartItems.innerHTML += `
            <div class="cart-item">

                <p>
                    ${book.name} × ${book.quantity}
                    - ₹${subtotal}
                </p>

                <button onclick="removeFromCart(${book.id})">
                    Remove
                </button>

            </div>
        `;
    });

    document.getElementById("cart-total").innerText = "₹" + total;
}


// Clear Cart Button

document.getElementById("clear-cart")
    .addEventListener("click", clearCart);


// Start Website

displayBooks();
updateCart();