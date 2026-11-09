/* products.js - products page only.
   Gets the product list from loadProducts() in data.js (a fetch/AJAX call), builds
   the table rows with the DOM, and adds search, category filter and sorting. */

const tableBody = document.querySelector("#product-table tbody");
const controls = document.getElementById("product-controls");
const searchBox = document.getElementById("search");
const categoryBox = document.getElementById("category");
const sortBox = document.getElementById("sort");
const countText = document.getElementById("result-count");
const emptyMessage = document.getElementById("no-results");

let allProducts = [];

// Make one table cell. The data-label is what the phone layout shows beside the value.
function makeCell(label, text) {
  const cell = document.createElement("td");
  cell.dataset.label = label;
  cell.textContent = text;
  return cell;
}

// Empty the table and rebuild it from the list it is given
function renderTable(products) {
  tableBody.replaceChildren();

  products.forEach(function (product) {
    const row = document.createElement("tr");
    row.append(
      makeCell("Item", product.name),
      makeCell("Category", product.category),
      makeCell("Sizes", product.sizes),
      makeCell("Price", "R" + product.price)
    );
    tableBody.append(row);
  });

  countText.textContent = "Showing " + products.length + " of " + allProducts.length + " products";
  emptyMessage.hidden = products.length > 0;
}

// Work out which products to show based on the three controls
function updateList() {
  const searchText = searchBox.value.trim().toLowerCase();
  const category = categoryBox.value;
  const sortBy = sortBox.value;

  const shown = allProducts.filter(function (product) {
    const matchesSearch =
      product.name.toLowerCase().includes(searchText) ||
      product.category.toLowerCase().includes(searchText);
    const matchesCategory = category === "all" || product.category === category;
    return matchesSearch && matchesCategory;
  });

  if (sortBy === "price-low") {
    shown.sort(function (a, b) { return a.price - b.price; });
  } else if (sortBy === "price-high") {
    shown.sort(function (a, b) { return b.price - a.price; });
  } else {
    shown.sort(function (a, b) { return a.name.localeCompare(b.name); });
  }

  renderTable(shown);
}

// Start up: load the data, fill the category list, show the controls
async function startProducts() {
  allProducts = await loadProducts();

  // build the category options from the data so they never get out of step with it
  const categories = Array.from(new Set(allProducts.map(function (p) { return p.category; })));
  categories.forEach(function (name) {
    const option = document.createElement("option");
    option.value = name;
    option.textContent = name;
    categoryBox.append(option);
  });

  controls.hidden = false;
  searchBox.addEventListener("input", updateList);
  categoryBox.addEventListener("change", updateList);
  sortBox.addEventListener("change", updateList);
  controls.addEventListener("submit", function (event) {
    event.preventDefault(); // pressing Enter in the search box should not reload the page
  });

  updateList();
}

if (tableBody) {
  startProducts();
}
