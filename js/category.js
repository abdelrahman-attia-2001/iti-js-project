fetch("fur.json")
  .then(res => res.json())
  .then(json => {
    data = json;
    document.getElementById("searchButton").disabled = false;
  });
function searchProduct() {
  var searchValue = document.getElementById("searchInput").value.toLowerCase();
  var container = document.getElementById("resultContainer");
  var selectedCategory = document.getElementById("categorySelect").value
searchValue==selectedCategory
  container.innerHTML = ""; 
  let found = false;
const categoriesToSearch = selectedCategory ? [selectedCategory] : Object.keys(data);
  for (let category in data) {
    if (selectedCategory && category !== selectedCategory) continue;
    data[category].forEach(item => {
      if (item.name.toLowerCase().includes(searchValue)) {
        found = true;

        const productHTML = `
              
          <div class="product-card1" >
            <img src="${item.image}" alt="${item.name}">
            <p>${item.name}<br>${item.description.split("\n")[1]}</p>
            <p>${item.price}</p>
            </div>
            `;
            
            container.innerHTML += productHTML;
        }
    });
}

  if (!found) {
    container.innerHTML = "<p> Not Found That Prouduct ... </p>";
  }
}


// show products 
let data = {};

fetch("fur.json")
  .then(res => res.json())
  .then(json => {
    data = json;
    showAllProducts();  
  });

function showAllProducts() {
  let container = document.getElementById("resultContainer");
  container.innerHTML = "";

  let allProducts = [
    ...data.sofa,
    ...data.table,
    ...data.chair,
    ...data.bed
  ];

  allProducts.forEach(product => {
    container.innerHTML += `
      <div class="product-card1">
        <img src="${product.image}" alt="${product.name}">
        <p><strong>${product.name}</strong></p>
        <p>${product.description.split("\n")[0]}</p>
        <p>${product.price}</p>
      </div>
    `;
  });
}

document.getElementById("typeSelect").addEventListener("change", function () {
  let selectedType = this.value;

  if (!selectedType) return; 

  let req = new XMLHttpRequest();
  req.open("GET", "fur.json", true);
  req.onreadystatechange = function () {
    if (req.readyState === 4 && req.status === 200) {
      let data = JSON.parse(req.responseText);

      let items = data[selectedType]; 

      if (!items || items.length === 0) {
        document.getElementById("resultContainer").innerHTML = "<p>No items found for this category.</p>";
        return;
      }

      let output = "";
      items.forEach(item => {
        output += `
          <div class="product-card1">
            <img src="${item.image}" alt="${item.name}">
            <p><strong>${item.name}</strong></p>
            <p>${item.description.split("\n")[1]}</p>
            <p>${item.price}</p>
          </div>
        `;
      });

      document.getElementById("resultContainer").innerHTML = output;
    }
  };
  req.send();
});

   


        
document.getElementById("priceSelect").addEventListener("change", function () {
  let selectedRange = this.value;
  if (!selectedRange) return;

  let [min, max] = selectedRange.split("-").map(Number);

  let req = new XMLHttpRequest();
  req.open("GET", "fur.json", true);
  req.onreadystatechange = function () {
    if (req.readyState === 4 && req.status === 200) {
      let data = JSON.parse(req.responseText);
      let allProducts = [
        ...data.sofa,
        ...data.table,
        ...data.chair,
        ...data.bed
      ];

      let filtered = allProducts.filter(product => {
        let price = parseFloat(product.price.replace(/\$/g, ""));
        return price >= min && price <= max;
      });

      let output = "";
      filtered.forEach(product => {
        output += `
          <div class="product-card1">
            <img src="${product.image}" alt="${product.name}">
            <p><strong>${product.name}</strong></p>
            <p>${product.description.split('\n')[0]}</p>
            <p>${product.price}</p>
          </div>
        `;
      });

      document.getElementById("resultContainer").innerHTML = output || "<p>No products found in this price range.</p>";
    }
  };
  req.send();
});


const priceSlider = document.getElementById("priceSlider");
const priceValue = document.getElementById("priceValue");
const resultContainer = document.getElementById("resultContainer");

priceSlider.addEventListener("input", function () {
  const selectedPrice = parseFloat(this.value);
  priceValue.textContent = selectedPrice;


  const req = new XMLHttpRequest();
  req.open("GET", "fur.json", true);
  req.onreadystatechange = function () {
    if (req.readyState === 4 && req.status === 200) {
      const data = JSON.parse(req.responseText);
      const allProducts = [
        ...data.sofa,
        ...data.table,
        ...data.chair,
        ...data.bed
      ];

      
      const matchedProducts = allProducts.filter(product => {
        const price = parseFloat(product.price.replace(/\$/g, ""));
        return price <= selectedPrice;
      });

      
      if (matchedProducts.length === 0) {
        resultContainer.innerHTML = "<p>No product found at this price.</p>";
      } else {
        let output = "";
        matchedProducts.forEach(product => {
          output += `
            <div class="product-card1">
              <img src="${product.image}" alt="${product.name}">
              <p><strong>${product.name}</strong></p>
              <p>${product.description.split('\n')[0]}</p>
              <p>${product.price}</p>
            </div>
          `;
        });
        resultContainer.innerHTML = output;
      }
    }
  };
  req.send();
});



