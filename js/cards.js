var selected = document.querySelector(".selected-all");
var options = document.querySelector(".options");

selected.onclick = () => {
  options.classList.toggle("open");
};

document.querySelectorAll(".option").forEach((opt) => {
  opt.onclick = () => {
    selected.innerHTML =
      opt.textContent + `<i class="fa-solid fa-angle-down"></i>`;
    options.classList.remove("open");
  };
});

// Cart icon click: go to cart page
var cartIcon = document.querySelector(".card-icon-link");
if (cartIcon) {
  cartIcon.addEventListener("click", function (e) {
    e.preventDefault();
    window.location.href = "./cards.html";
  });
}
var data_localStorage=JSON.parse(localStorage.getItem("cart"))||[];
// On cart page: display cart data from localStorage
document.addEventListener("DOMContentLoaded", function () {
  var num_item = document.querySelector("#num-cart");
  var totalQuantity = 0;
  if (data_localStorage.length > 0) {
    let tableRows = '';
    for (let i = 0; i < data_localStorage.length; i++) {
      totalQuantity += parseInt(data_localStorage[i].quantity);
      tableRows += `
      <tr>
        <td>
          <div class="product-info">
            <img
              src="${data_localStorage[i].image}"
              class="product-img"
              alt="Product 1"
            />
            <div class="product-text">
              ${data_localStorage[i].name}
              
            </div>
          </div>
        </td> 
        <td><button class="delete-btn btn-card-page" data-index="${i}">DELETE</button></td>
        <td>${data_localStorage[i].price}</td>
        <td>
          <div class="quantity-control-card">
            <span id="quantity">${data_localStorage[i].quantity}</span>
            
          </div>
        </td>
        <td>${data_localStorage[i].totalPrice}</td>
      </tr>
      `;
    }
    num_item.innerHTML = totalQuantity;
    document.querySelector("#cart-items-table").innerHTML = tableRows;
    // Add event listeners to all delete buttons
    document.querySelectorAll('.delete-btn').forEach(function(btn) {
      btn.addEventListener('click', function() {
        const idx = parseInt(this.getAttribute('data-index'));
        deleteProduct(idx);
        location.reload(); // reload to update cart display
      });
    });
  var mins_item = document.querySelectorAll(".quantity-control-b")[0];
  var plus_item = document.querySelectorAll(".quantity-control-b")[1];
  var num_item = document.querySelector("#quantity");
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
  } else {
    document.querySelector("#cart-items-table").innerHTML = `
        <tr>
          <td colspan="4" class="empty-cart">Your cart is empty...</td>
        </tr>`;
  }
});
function deleteProduct(itemIndex){
  var arr = JSON.parse(localStorage.getItem("cart")) || [];
  arr.splice(itemIndex, 1);
  localStorage.setItem("cart", JSON.stringify(arr));
}

 window.addEventListener('scroll', function(){
    navBar = document.querySelector('.header')
    if(window.scrollY > 50){
        navBar.classList.add('scrolled')
    }else{
    navBar.classList.remove('scrolled')
    }
  })