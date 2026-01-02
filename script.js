// Script.js

// 1. Dynamic Greeting & Date
const greeting =
    document.getElementById('greeting');
if (greeting) {
    const hours = new Date().getHours();
    const dateStr = new
        Date().toDateString();
    let text = hours < 12 ? "Good morning" : hours < 18 ? "Good afternoon" : "Good evening";
    greeting.innerText = `${text}! Welcome to our bakery.`;
    document.getElementById('date-display').innerText = `Today is ${dateStr}`;
}

// 2. Shopping Cart Count
let count = 0;
const cartCount = document.getElementById('cart-count');


document.querySelectorAll('.add-btn')
    .forEach(btn => {
        btn.onclick = () => {
            count++
            cartCount.innerText = count;
        };
    });

// 3. Theme Toggle
const toggle =
    document.getElementById('theme-toggle');
if (toggle) {
    toggle.onclick = () =>

        document.body.classList.toggle('dark');
};

// 4. Form Validation
const form =
    document.getElementById('contact-form');
if (form) {
    form.onsubmit = (e) => {
        e.preventDefault();
        const emailValue =
            document.getElementById('email').value;
        const formMsg =
            document.getElementById('form-msg');

        if (email.includes("@")) {
            formMsg.innerText = "Message Sent successfully!";
            formMsg.style.color = "green"
        } else {
            formMsg.innerText = "Error:  Email must contain @";
            formMsg.style.color = "red";

        }
    };
}







