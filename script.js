let cart = [];
let total = 0;

function addToCart(pizza, price) {
  cart.push({ pizza, price });
  total += price;
  updateCart();
}

function updateCart() {
  const cartItems = document.getElementById("cart-items");
  cartItems.innerHTML = "";
  cart.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.pizza} - $${item.price}`;
    cartItems.appendChild(li);
  });
  document.getElementById("total").textContent = `Total: $${total}`;
}

function checkout() {
  alert(`Thank you for your order! Total: $${total}`);
  cart = [];
  total = 0;
  updateCart();
}