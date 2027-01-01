// Aysnc JS
console.log("A");
setTimeout(() => console.log("B"), 1000);
console.log("C");
// A, C, B

// fetch
async function getUser() {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/users/1",
    );

    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }

    const user = await response.json();
    console.log(user.name); // Leanne Graham
  } catch (error) {
    console.log(error.message);
  }
}

getUser();
