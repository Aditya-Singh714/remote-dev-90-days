# Day 4: Async JavaScript and APIs

## Async code

Some tasks, like server requests, take time. Other code keeps running meanwhile.

## Promises and async/await

- A promise is a result that arrives later
- `await` pauses the `async` function until the promise settles
- An `async` function always returns a promise

## fetch

```js
const response = await fetch(url);

if (!response.ok) {
  throw new Error(`Request failed: ${response.status}`);
}

const data = await response.json();
```

## Error handling

- `fetch` rejects on network failure, but not on 404 or 500
- `response.ok` is true for status 200 to 299
- `try...catch` handles errors thrown inside `try`

## Refactor: one helper

`fetchJson(path)` does the request, checks the status and returns the data, so the steps are not repeated.

## What I learned

Returning `[]` on failure hides the problem: "no data" and "request failed" look the same.

## Interview answers (write in your own words)

- Why check `response.ok`?
  -
- ## Why does `getUserCity` have its own `try...catch`?
