const cartCount = document.querySelector(".cart-count");
const toast = document.querySelector(".toast");
let cartItems = 0;

document.querySelector(".announcement button").addEventListener("click", (event) => {
  event.currentTarget.parentElement.remove();
  document.querySelector(".search-panel").style.top = "0";
});

document.querySelectorAll(".quick-add").forEach((button) => {
  button.addEventListener("click", () => {
    cartItems += 1;
    cartCount.textContent = cartItems;
    toast.textContent = `${button.dataset.name} added to your bag`;
    toast.classList.add("show");
    window.setTimeout(() => toast.classList.remove("show"), 2200);
  });
});

document.querySelectorAll(".wishlist").forEach((button) => {
  button.addEventListener("click", () => {
    button.classList.toggle("active");
  });
});

document.querySelectorAll(".filter-tabs button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(".filter-tabs .active").classList.remove("active");
    button.classList.add("active");
    const filter = button.dataset.filter;
    document.querySelectorAll(".product-card").forEach((card) => {
      card.classList.toggle("hidden", filter !== "all" && card.dataset.category !== filter);
    });
  });
});

const searchPanel = document.querySelector(".search-panel");
document.querySelector(".search-toggle").addEventListener("click", () => {
  searchPanel.classList.add("open");
  searchPanel.setAttribute("aria-hidden", "false");
  document.querySelector("#search-input").focus();
});
document.querySelector(".search-close").addEventListener("click", () => {
  searchPanel.classList.remove("open");
  searchPanel.setAttribute("aria-hidden", "true");
});
