/* data.js - used by the products page and the enquiry page.
   One place that loads the product list with fetch (AJAX) (MDN Web Docs 2024i). */

// Backup copy of the data. Browsers block fetch() on files opened straight from
// the hard drive (file://), so this keeps the pages working when testing locally.
// On the live site the JSON file is used.
const BACKUP_PRODUCTS = [
  { id: "striker-fg", name: "Striker FG boot", category: "Boots", sizes: "UK 3 to 12", price: 899, stock: 14 },
  { id: "turf-pro", name: "Turf Pro boot", category: "Boots", sizes: "UK 3 to 12", price: 749, stock: 9 },
  { id: "club-home-kit", name: "Club home kit", category: "Team kits", sizes: "S to XXL", price: 450, stock: 30 },
  { id: "junior-kit", name: "Junior kit", category: "Team kits", sizes: "Ages 6 to 14", price: 320, stock: 22 },
  { id: "match-ball", name: "Match ball", category: "Balls", sizes: "Size 5", price: 380, stock: 18 },
  { id: "training-ball", name: "Training ball", category: "Balls", sizes: "Size 3, 4, 5", price: 180, stock: 40 }
];

// Get the products from data/products.json, or the backup if the request fails
async function loadProducts() {
  try {
    const response = await fetch("data/products.json");
    if (!response.ok) {
      throw new Error("Request failed with status " + response.status);
    }
    return await response.json();
  } catch (error) {
    console.warn("Could not load products.json, using backup list.", error);
    return BACKUP_PRODUCTS;
  }
}
