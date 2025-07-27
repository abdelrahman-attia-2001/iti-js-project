let allData = []
fetch('fur.json')
    .then(response => response.json())
    .then(data => {
        allData = data;
        displayProducts('sofa');
    })

function displayProducts(category) {
    container = document.querySelectorAll('.section3-imgs')
    for (var i = 0; i < container.length; i++) {
        container[i].innerHTML = '';
    }
    items = allData[category.toLowerCase()];
    for (var i = 0; i < items.length; i++) {
        item = items[i]
        productHTML = `
    <div class="section5-imgs-margin" onclick='viewProduct(${JSON.stringify(item)})'>
      <img src="${item.image}">
      <a>${item.name}</a>
      <span>${item.price}</span>
    </div>
  `;
        for (var j = 0; j < container.length; j++) {
            container[j].innerHTML += productHTML;
        }
    }
}

tabs = document.querySelectorAll('.section3-tabs')
for (i = 0; i < tabs.length; i++) {
    tabs[i].addEventListener('click', function () {
        for (j = 0; j < tabs.length; j++) {
            tabs[j].classList.remove('active-tab')
        }
        this.classList.add('active-tab')
        selectedCategory = this.getAttribute('data-category')
        displayProducts(selectedCategory);
    }
    )
}

const elements = document.querySelectorAll('.fade-in');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  });

  elements.forEach(el => observer.observe(el));

  window.addEventListener('scroll', function(){
    navBar = document.querySelector('.header')
    if(window.scrollY > 50){
        navBar.classList.add('scrolled')
    }else{
    navBar.classList.remove('scrolled')
    }
  })

  function viewProduct(product) {
  localStorage.setItem('selectedProduct', JSON.stringify(product));
  console.log(product)
  window.location.href = 'product-details.html';
}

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
