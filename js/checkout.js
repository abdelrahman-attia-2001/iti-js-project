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
const cart = JSON.parse(localStorage.getItem("cart")) || [];
const list = document.querySelector(".list");
let total = 0;

cart.forEach((product) => {
  const li = document.createElement("li");
  li.innerHTML = `
      <a href="#">
        ${product.name} => ${product.quantity} 
        <span class="last">${product.price}</span>
      </a>
    `;
  list.appendChild(li);
  total += product.totalPrice;
});
const subtotalSpan = document.querySelector(".subtotal");
if (subtotalSpan) {
  subtotalSpan.textContent = `$${total.toFixed(2)}`;
}

const grandTotalSpan = document.querySelector(".grand-total");
const shipping = 50;
if (grandTotalSpan) {
  grandTotalSpan.textContent = `$${(total + shipping).toFixed(2)}`;
}

const inputs = document.querySelectorAll(".login-sec__inputs");
const errors = document.querySelectorAll(".errorPara");

document.querySelector(".login-btn").addEventListener("click", function () {
  var email = inputs[0].value;
  var password = inputs[1].value;
  var emailRegex = /^[\w.-]+@[a-zA-Z]+\.[a-zA-Z]{2,}$/;
  var emaillocal = window.localStorage.getItem("email");
  var users = JSON.parse(window.localStorage.getItem("users")) || [];
  let isValid = true;
  const user = users.find((u) => u.email === email);
  if (!emailRegex.test(email)) {
    inputs[0].style.border = "2px solid red";
    errors[0].innerHTML = "Invalid Email";
    isValid = false;
  } else if (!user) {
    inputs[0].style.border = "2px solid red";
    errors[0].innerHTML = "This email does not exist";
    isValid = false;
  } else if (user.password !== password) {
    inputs[1].style.border = "2px solid red";
    errors[1].innerHTML = "Invalid Password";
    isValid = false;
  }
  if (isValid) {
    document.getElementById("login-sec").innerHTML="";
  }
});
inputs.forEach((input, i) => {
  input.addEventListener("input", function () {
    if (
      (i === 0 && /^[\w.-]+@[a-zA-Z]+\.[a-zA-Z]{2,}$/.test(input.value)) ||
      (i === 1 && input.value.trim().length > 0)
    ) {
      input.style.border = "";
      errors[i].innerText = "";
    }
  });
});
