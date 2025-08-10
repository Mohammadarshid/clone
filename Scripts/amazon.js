let productsHTML = "";
products.forEach((product) => {
  productsHTML += `
      <div class="product-container">
          <div class="product-image-container">
            <img class="product-image"
              src="${product.image}">
          </div>

          <div class="product-name limit-text-to-2-lines">
          ${product.name}
          </div>

          <div class="product-rating-container">
            ${
              product.rating
                ? `<img class="product-rating-stars"
                    src="images/ratings/rating-${
                      product.rating.stars * 10
                    }.png">
                  <div class="product-rating-count link-primary">
                    ${product.rating.count}
                  </div>`
                : `<div class="product-rating-count link-primary">No rating</div>`
            }
          </div>

          <div class="product-price">
            $${(product.priceCents / 100).toFixed(2)}
          </div>

          <div class="product-quantity-container">
            <select>
              <option selected value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
              <option value="6">6</option>
              <option value="7">7</option>
              <option value="8">8</option>
              <option value="9">9</option>
              <option value="10">10</option>
            </select>
          </div>

          <div class="product-spacer"></div>

          <div class="added-to-cart">
            <img src="images/icons/checkmark.png">
            Added
          </div>

          <button class="add-to-cart-button button-primary js-add-to-cart" data-product-id="${
            product.id
          }">
            Add to Cart
          </button>
        </div>
    `;
});

/*
main idea of Javascript
1.Save the data
2.Generate the HTML
3.Make it interactive

*/
// console.log(productsHTML);
document.querySelector(".js-products-grid").innerHTML = productsHTML;

document.querySelectorAll(".js-add-to-cart").forEach((button) => {
  button.addEventListener("click", () => {
    const productId = button.dataset.productId;
    // console.log(productId);

    // console.log(productName);

    //    check in ui product avilable  in the cart
    //    if it  is in the cart   increase the  quantity
    //      if it's  not in the  add it to the cart
    let matchingItem;
    //     calculate the quantity
    //    2. Put the Quantity onthe Page
    //    (Using the Dom)

    Cart.forEach((item) => {
      if (productId === item.productId) {
        matchingItem = item;
      }
    });

    if (matchingItem) {
      matchingItem.quantity += 1;
    } else {
      Cart.push({
        productId: productId,
        quantity: 1,
      });
    }
    let cartQuantity = 0;
    Cart.forEach((item) => {
      cartQuantity += item.quantity;
    });

    document.querySelector(".js-cart-quatity").innerHTML = cartQuantity;
    // console.log(cartQuantity);
    // console.log(Cart);
  });
});
