// MOBILE NAVIGATION
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');

menuToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');

    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.textContent = isOpen ? '✕' : '☰';
});

nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.textContent = '☰';
    });
});

// AUTOMATIC COPYRIGHT YEAR
document.getElementById('year').textContent = new Date().getFullYear();


// SHOPPING CART
const cart = [];

const formatUGX = amount =>
    Number(amount).toLocaleString('en-UG');


// UPDATE CART DISPLAY
function renderCart() {

    const cartItems = document.getElementById('cart-items');
    const cartCount = document.getElementById('cart-count');
    const cartTotal = document.getElementById('cart-total');

    let itemCount = 0;
    let total = 0;

    if (cart.length === 0) {

        cartItems.innerHTML =
            '<p class="empty-cart">Your cart is empty. Add something delicious from the menu.</p>';

    } else {

        cartItems.innerHTML = cart.map((item, index) => {

            itemCount += item.quantity;
            total += item.price * item.quantity;

            return `
                <div class="cart-row">

                    <div>
                        <div class="cart-item-name">
                            ${item.name}
                        </div>

                        <div class="cart-item-price">
                            UGX ${formatUGX(item.price)} each
                        </div>
                    </div>

                    <div class="quantity-controls">

                        <button type="button"
                            data-action="decrease"
                            data-index="${index}">−</button>

                        <span>${item.quantity}</span>

                        <button type="button"
                            data-action="increase"
                            data-index="${index}">+</button>

                    </div>

                    <button type="button"
                        class="remove-item"
                        data-action="remove"
                        data-index="${index}">
                        Remove
                    </button>

                </div>
            `;

        }).join('');
    }

    cartCount.textContent = itemCount;
    cartTotal.textContent = formatUGX(total);
}


// ADD PRODUCTS TO CART
document.querySelectorAll('.add-cart-btn').forEach(button => {

    button.addEventListener('click', () => {

        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        const existing = cart.find(item =>
            item.name === name
        );

        if (existing) {
            existing.quantity++;
        } else {
            cart.push({
                name: name,
                price: price,
                quantity: 1
            });
        }

        renderCart();

        button.textContent = 'Added ✓';

        setTimeout(() => {
            button.textContent = 'Add to Cart +';
        }, 900);

    });

});


// INCREASE, DECREASE AND REMOVE PRODUCTS
document.getElementById('cart-items').addEventListener('click', event => {

    const button = event.target.closest('button[data-action]');

    if (!button) return;

    const index = Number(button.dataset.index);
    const action = button.dataset.action;

    if (action === 'increase') {
        cart[index].quantity++;
    }

    if (action === 'decrease') {

        cart[index].quantity--;

        if (cart[index].quantity <= 0) {
            cart.splice(index, 1);
        }
    }

    if (action === 'remove') {
        cart.splice(index, 1);
    }

    renderCart();

});


// PLACE ORDER THROUGH WHATSAPP
document.getElementById('place-order').addEventListener('click', () => {

    if (cart.length === 0) {
        alert('Your cart is empty. Please add an item first.');
        return;
    }

    const customerName =
        document.getElementById('customer-name').value.trim();

    const customerPhone =
        document.getElementById('customer-phone').value.trim();

    const orderType =
        document.getElementById('order-type').value;

    const address =
        document.getElementById('customer-address').value.trim();

    const notes =
        document.getElementById('order-notes').value.trim();


    if (!customerName || !customerPhone) {
        alert('Please enter your name and phone number.');
        return;
    }

    if (orderType === 'Delivery' && !address) {
        alert('Please enter your delivery address.');
        return;
    }


    const total = cart.reduce((sum, item) => {
        return sum + item.price * item.quantity;
    }, 0);


    let message =
        `Hello S&S Chicken Roasters! I would like to place an order.\n\n`;

    message += `Name: ${customerName}\n`;
    message += `Phone: ${customerPhone}\n`;
    message += `Order type: ${orderType}\n`;

    if (orderType === 'Delivery') {
        message += `Address: ${address}\n`;
    }

    message += '\nORDER DETAILS\n';

    cart.forEach(item => {

        message += `${item.name} x ${item.quantity} - UGX ${formatUGX(item.price * item.quantity)}\n`;

    });

    message += `\nTOTAL: UGX ${formatUGX(total)}`;

    if (notes) {
        message += `\nInstructions: ${notes}`;
    }

    message += '\n\nPlease confirm availability and delivery details.';


    // RESTAURANT WHATSAPP NUMBER
    const whatsappNumber = '256756470157';

    const whatsappURL =
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, '_blank', 'noopener');

});


// INITIALIZE CART
renderCart();