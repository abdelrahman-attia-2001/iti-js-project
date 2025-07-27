function toggleMode() {
  const toggleBtn = document.getElementById("darkModeToggle");
  document.body.classList.toggle("dark-mode");

  toggleBtn.textContent = document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
  localStorage.setItem("theme", document.body.classList.contains("dark-mode") ? "dark" : "light");
}

window.addEventListener("DOMContentLoaded", () => {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    document.getElementById("darkModeToggle").textContent = "☀️";
  }
});

// function goToSearchPage() {
//   const searchValue = document.getElementById("searchInput").value.toLowerCase();
//   const selectedCategory = document.getElementById("categorySelect").value;

//   localStorage.setItem("searchValue", searchValue);
//   localStorage.setItem("selectedCategory", selectedCategory);

  
//   window.location.href = "products.html";
// }

// window.addEventListener("DOMContentLoaded", () => {
//   const searchValue = localStorage.getItem("searchValue");
//   const selectedCategory = localStorage.getItem("selectedCategory");

//   if (!searchValue && !selectedCategory) return;

//   fetch("fur.json")
//     .then(res => res.json())
//     .then(data => {
//       const container = document.getElementById("resultContainer");
//       container.innerHTML = "";
//       const categoriesToSearch = selectedCategory ? [selectedCategory] : Object.keys(data);

//       for (let category of categoriesToSearch) {
//         data[category].forEach(item => {
//           if (item.name.toLowerCase().includes(searchValue)) {
//             const productHTML = `
//               <div class="product-catergory1">
//                 <div class="product-card1">
//                   <img src="${item.image}" alt="${item.name}">
//                   <p><strong>${item.name}</strong></p>
//                   <p>${item.description.split("\n")[1]}</p>
//                   <p>${item.price}</p>
//                 </div>
//               </div>
//             `;
//             container.innerHTML += productHTML;
//           }
//         });
//       }
//     });
// });
    

