// script.js
document.querySelector('button').addEventListener('click', () => {
    alert('Welcome to Coffee Bliss!');
});


// script.js

// Scroll animation for sections
const sections = document.querySelectorAll('section');

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            }
        });
    },
    {
        threshold: 0.2,
    }
);

sections.forEach((section) => {
    section.classList.add('hidden'); // Initial state
    observer.observe(section);
});




// Modal functionality
const items = document.querySelectorAll('.menu-items .item');
const modal = document.querySelector('.modal');
const closeModal = document.querySelector('.close');

items.forEach((item) => {
    item.addEventListener('click', () => {
        modal.classList.add('show');
    });
});

closeModal.addEventListener('click', () => {
    modal.classList.remove('show');
});

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('show');
    }
});


// script.js

// Initialize cart array
let cart = [];

// Function to update the cart display
function updateCart() {
    const cartItems = document.querySelector('.cart-items');
    const totalPrice = document.querySelector('.total-price');

    // Clear current cart display
    cartItems.innerHTML = '';

    // Check if cart is empty
    if (cart.length === 0) {
        cartItems.innerHTML = '<li>Your cart is empty.</li>';
        totalPrice.innerHTML = '<strong>Total: R0.00</strong>';
        return;
    }

    // Display cart items
    cart.forEach((item, index) => {
        const li = document.createElement('li');
        li.innerHTML = `${item.name} - R${item.price.toFixed(2)} 
            <button class="remove-item" data-index="${index}">Remove</button>`;
        cartItems.appendChild(li);
    });

    // Calculate and display total price
    const total = cart.reduce((sum, item) => sum + item.price, 0).toFixed(2);
    totalPrice.innerHTML = `<strong>Total: R${total}</strong>`;

    // Add event listeners to remove buttons
    document.querySelectorAll('.remove-item').forEach((button) => {
        button.addEventListener('click', (e) => {
            const index = e.target.dataset.index;
            cart.splice(index, 1); // Remove item from cart
            updateCart(); // Update cart display
        });
    });
}

// Event listener for "Add to Cart" buttons
document.querySelectorAll('.add-to-cart').forEach((button) => {
    button.addEventListener('click', (e) => {
        const itemName = e.target.dataset.item;
        const itemPrice = parseFloat(e.target.dataset.price);

        // Add item to the cart array
        cart.push({ name: itemName, price: itemPrice });

        // Alert user and update the cart
        alert(`${itemName} has been added to the cart!`);
        updateCart();
    });
});

