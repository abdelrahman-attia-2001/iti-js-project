let allData = [];

fetch('fur.json')
    .then(response => response.json())
    .then(data => {
        allData = data;
        displayProducts(); 
    });

function displayProducts(category) {
    const container = document.querySelector('.section3-imgs');
    container.innerHTML = ''; 

    let items = [];
    items = [].concat(...Object.values(allData));

    for (let i = 0; i < items.length; i++) {
        const item = items[i];
        const productHTML = `
            <div class="section5-imgs-margin" onclick='viewProduct(${JSON.stringify(item)})'>
                <img src="${item.image}">
                <a>${item.name}</a>
                <span>${item.price}</span>
            </div>
        `;
        container.innerHTML += productHTML;
    }
}

function viewProduct(product) {
  localStorage.setItem('selectedProduct', JSON.stringify(product));
  console.log(product)
  window.location.href = 'product-details.html';
}

 window.addEventListener('scroll', function(){
    navBar = document.querySelector('.header')
    if(window.scrollY > 50){
        navBar.classList.add('scrolled')
    }else{
    navBar.classList.remove('scrolled')
    }
  })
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
