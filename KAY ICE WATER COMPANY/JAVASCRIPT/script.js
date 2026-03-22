// CART SYSTEM
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(product) {
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(product + " added to cart!");
}

// DISPLAY CART
if(document.getElementById("cartItems")) {
    let container = document.getElementById("cartItems");

    if(cart.length === 0) {
        container.innerHTML = "<p>No items in cart</p>";
    } else {
        cart.forEach(item => {
            container.innerHTML += "<p>" + item + "</p>";
        });
    }
}

// CHECKOUT
function checkout() {
    alert("Order placed successfully!");
    localStorage.removeItem("cart");
    location.reload();
}

////////////////////////////////////////////////////

// LOGIN SYSTEM WITH SESSION
document.getElementById("loginForm")?.addEventListener("submit", function(e) {
    e.preventDefault();

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if(username === "kaywater" && password === "1234") {
        sessionStorage.setItem("loggedIn", "true");;
        alert("Login successful!");
        window.location.href = "index.html";
    } else {
        alert("Invalid login");
    }
});

// PROTECT PAGE (optional)
if(window.location.pathname.includes("cart.html")) {
    if(sessionStorage.getItem("loggedIn") !== "true") {
        alert("Please login first!");
        window.location.href = "login.html";
    }
}