 elements = document.querySelectorAll('.fade-in')
    observer = new IntersectionObserver(enteries =>{
      enteries.forEach(entery =>{
        if(entery.isIntersecting){
        entery.target.classList.add('visible')
        }
      })
    })
    elements.forEach(el => observer.observe(el))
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