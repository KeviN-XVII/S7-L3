const URL = "https://striveschool-api.herokuapp.com/books";
const cartContainer = document.getElementById("cart");
const ulCart = document.getElementById("cart-items");
const totalPrice = document.getElementById("cart-total");
ulCart.innerHTML = "";
let totale = 0;

const KEY = "cart";
const cart = JSON.parse(localStorage.getItem(KEY)) || [];
// salvo il carrello nel localStorage
localStorage.setItem(KEY, JSON.stringify(cart));
// calcolo il totale del carrello
cart.forEach((book) => {
  totale += book.price;
});
totalPrice.innerText = `Totale: ${totale}€`;
// aggiuno gli elementi del carrello alla lista

const library = function () {
  fetch(URL)
    .then((response) => {
      if (response.ok === true) {
        return response.json();
      } else {
        throw new Error("Errore nella chiamata");
      }
    })
    .then((data) => {
      console.log(data);
      console.log(data[0].img);
      console.log(data[0].title);
      console.log(data[0].price);
      const cardContainer = document.getElementById("book-list");
      data.forEach((book) => {
        cardContainer.innerHTML += `
            <div class="col-6 col-md-4 col-lg-2 mb-4 d-flex">
              <div class="card h-100 d-flex flex-column">
                <img src="${book.img}" class="card-img-top" alt="${book.title}" />
                <div class="card-body d-flex flex-column">
                  <h5 class="card-title text-muted">${book.title}</h5>
                  <p class="card-text">${book.price} €</p>
                  <div class="mt-auto">
                  <button class="btn btn-danger mt-auto discard-btn"><i class="bi bi-trash-fill"></i></button>
                  <button id="addbook" class="btn btn-primary mt-auto discard-btn"><i class="bi bi-cart-plus-fill"></i></button>
                  <button id="removebook" class="btn btn-outline-danger mt-auto discard-btn"><i class="bi bi-cart-x-fill"></i></button>
                </div>
                </div>
              </div>
            </div>
          `;
      });
    })
    .catch((err) => {
      console.log("Errore", err);
    });
};
library();
