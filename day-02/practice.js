const products = [
  { name: "Theme", price: 1200, inStock: true },
  { name: "Plugin", price: 800, inStock: false },
  { name: "Template", price: 1500, inStock: true },
  { name: "Extension", price: 600, inStock: true },
];

function getNames(products) {
  return products.map((product) => product.name);
}

function getAvailableProducts(products) {
  return products.filter((product) => product.inStock);
}

function getTotalPrice(products) {
  let total = 0;

  for (const product of products) {
    if (product.inStock) {
      total += product.price;
    }
  }

  return total;
}

console.log("Product Names:");
console.log(getNames(products));

console.log("Available Products:");
console.log(getAvailableProducts(products));

console.log("Total Price of Available Products:");
console.log(getTotalPrice(products)); // 3300
