var data = JSON.parse(localStorage.getItem("storedProduct"));
document.addEventListener("DOMContentLoaded", function () {
  if (data && document.querySelector(".productData")) {
    document.querySelector(".productData").innerHTML = `
    <div> <img src="${data.image}" alt="Product Image" id="productImage"></div>
      <h2>${data.name}</h2>
      <div class="price">${data.price}</div>
      <div class="info">
        <span>Category</span> : <span class="value">Household</span>
      </div>
      <div class="info">
        <span>Availability</span> : <span class="value">In Stock</span>
        
      </div>
      <div class="desc">${data.description.replace(/\n/g, "<br>")}</div>
    `;
  }
});
var mins_item = document.querySelector("#mins-item");
var plus_item = document.querySelector("#plus_item");
var num_item = document.querySelector("#num-item");
var quantity = 1;

if (mins_item && plus_item && num_item) {
  mins_item.addEventListener("click", function () {
    if (quantity > 1) {
      quantity--;
      num_item.innerHTML = quantity;
    }
  });

  plus_item.addEventListener("click", function () {
    quantity++;
    num_item.innerHTML = quantity;
  });
}
const productData = JSON.parse(localStorage.getItem('selectedProduct'));
if (productData) {
  document.querySelector('#productName').textContent = productData.name;
  document.querySelector('#productPrice').textContent = productData.price;
  document.querySelector('#productImage').src = productData.image;
  document.querySelector('#productDesc').innerHTML = productData.description.replace(/\n/g, '<br>');
}
document.querySelector(".add-btn").addEventListener("click", function () {
  var newProduct = {
    name: productData.name,
    price: productData.price,
    quantity: quantity,
    totalPrice: parseFloat(productData.price.replace(/[^0-9.-]+/g, "")) * quantity,
    image: productData.image
  };
  console.log(newProduct);
  var existingCart = JSON.parse(localStorage.getItem("cart")) || [];
  existingCart.push(newProduct);
  localStorage.setItem("cart", JSON.stringify(existingCart));
  window.location.href = "./cards.html";
});

document.addEventListener("DOMContentLoaded", function () {
    var cart = JSON.parse(localStorage.getItem("cart")) || [];
    var totalQuantity = 0;

    for (var i = 0; i < cart.length; i++) {
      totalQuantity += parseInt(cart[i].quantity);
    }

    var cartBadge = document.querySelector("#num-cart");
    if (cartBadge) {
      cartBadge.textContent = totalQuantity;
    }
  });

 window.addEventListener('scroll', function(){
    navBar = document.querySelector('.header')
    if(window.scrollY > 50){
        navBar.classList.add('scrolled')
    }else{
    navBar.classList.remove('scrolled')
    }
  })