// Product data
const products = [
  { name: "Theme", price: 1200, inStock: true },
  { name: "Plugin", price: 800, inStock: false },
  { name: "Hosting", price: 2000, inStock: true },
];

// 1. Format product using destructuring and template literal
function formatProduct(product) {
  const { name, price } = product;

  return `${name}: ₹${price}`;
}

console.log("Formatted Product:");
console.log(formatProduct(products[0]));
// Theme: ₹1200

// 2. Apply discount without changing original object
function applyDiscount(product, percent) {
  const { price } = product;

  return {
    ...product,
    price: price - (price * percent) / 100,
  };
}

const discountedProduct = applyDiscount(products[0], 10);

console.log("\nDiscounted Product:");
console.log(discountedProduct);

console.log("\nOriginal Product:");
console.log(products[0]);
// Original price remains 1200

// 3. Add product without using push
function addProduct(products, newProduct) {
  return [...products, newProduct];
}

const newProduct = {
  name: "SEO Plugin",
  price: 500,
  inStock: true,
};

const updatedProducts = addProduct(products, newProduct);

console.log("\nUpdated Products:");
console.log(updatedProducts);

console.log("\nOriginal Products:");
console.log(products);
// Original array still contains only 3 products
