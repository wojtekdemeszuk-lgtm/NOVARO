const count = document.getElementById("cartCount");
const overlay = document.getElementById("cartOverlay");
const message = document.getElementById("cartMessage");
let cartItems = 0;

document.getElementById("year").textContent = new Date().getFullYear();

function openCart() {
  overlay.classList.add("open");
  overlay.setAttribute("aria-hidden", "false");
}
function closeCart() {
  overlay.classList.remove("open");
  overlay.setAttribute("aria-hidden", "true");
}

document.getElementById("cartOpen").addEventListener("click", openCart);
document.getElementById("cartClose").addEventListener("click", closeCart);
document.getElementById("continueShopping").addEventListener("click", closeCart);

document.getElementById("addToCart").addEventListener("click", () => {
  // Demo only: this placeholder product cannot be purchased yet.
  cartItems += 1;
  count.textContent = cartItems;
  message.textContent = `Dodano przykładową pozycję (${cartItems}). To tylko demonstracja — sklep nie przyjmuje jeszcze zamówień.`;
  openCart();
});

overlay.addEventListener("click", (event) => {
  if (event.target === overlay) closeCart();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeCart();
});