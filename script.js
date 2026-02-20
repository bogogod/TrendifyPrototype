const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
const chips = document.querySelectorAll(".chip");
const products = document.querySelectorAll(".product");
const cartCount = document.getElementById("cart-count");
const addButtons = document.querySelectorAll(".add-to-cart");
const newsletterForm = document.querySelector(".newsletter-form");

let count = 0;

menuToggle?.addEventListener("click", () => {
  nav?.classList.toggle("open");
});

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    chips.forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");

    const filter = chip.dataset.filter;
    products.forEach((product) => {
      const match = filter === "all" || product.dataset.category === filter;
      product.style.display = match ? "block" : "none";
    });
  });
});

addButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    count += 1;
    if (cartCount) cartCount.textContent = String(count);
  });
});

newsletterForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const button = newsletterForm.querySelector("button");
  if (!button) return;

  button.textContent = "Merci !";
  button.disabled = true;
});
