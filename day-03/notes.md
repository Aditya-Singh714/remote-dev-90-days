# Day 3: Arrow functions, destructuring and spread

## Arrow functions

A shorter way to write a function.

```js
const double = (n) => n * 2;
```

## Template literals

Use backticks and `${}` to put values inside text.

```js
`${name}: ₹${price}`;
```

## Destructuring

Pulls values out of an object into variables.

```js
const { name, price } = product;
```

## Spread (`...`)

Copies an object or array.

```js
const cheaper = { ...product, price: 1080 }; // new object
const list = [...products, newProduct]; // new array
```

## Shallow copy

Spread copies only the first level. Objects inside are still shared.

```js
const list = [...products];
list[0].price = 1; // also changes products[0]
```

To update one item safely, copy that item too:

```js
const changed = products.map((p) =>
  p.name === "Theme" ? { ...p, price: 1500 } : p,
);
```

## What I practised

- `formatProduct`: destructuring and a template literal
- `applyDiscount`: returns a new object, original unchanged
- `addProduct`: returns a new array without `push`

## Interview answer: why avoid changing the original data?

- (write your answer here)
