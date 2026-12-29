# Day 2: Arrays, objects and loops

## Arrays

- An ordered list; counting starts at 0
- `push` adds an item to the end
- `length` gives the number of items

## Objects

- Store named values
- Read a value with a dot: `product.price`

## Loops

- `for...of` runs the code once for each item in an array
- To build a total: start at 0, then add inside the loop

## Array methods

- `map`: transforms every item and returns a new array of the same length
- `filter`: returns a new array with only the matching items
- `find`: returns the first matching item, or `undefined`
- `reduce`: combines all items into one value

## My mistake and the fix

- I added the price of every product, including the out-of-stock one (4100)
- Fix: check `product.inStock` before adding (3300)
- Lesson: work out the expected result before running the code

## Interview answer: map vs filter

- `map` changes every item. `filter` keeps only the items that match a condition. Both return a new array.
