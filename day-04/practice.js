const BASE_URL = "https://jsonplaceholder.typicode.com";

// Shared helper: fetch, check the status, return the data
async function fetchJson(path) {
  const response = await fetch(`${BASE_URL}${path}`);

  if (!response.ok) {
    const error = new Error(`Request failed: ${response.status}`);
    error.status = response.status;
    throw error;
  }

  return response.json();
}

// 1. Get all user names
async function getUserNames() {
  const users = await fetchJson("/users");
  return users.map((user) => user.name);
}

// 2. Get a user's city by ID
async function getUserCity(id) {
  try {
    const user = await fetchJson(`/users/${id}`);
    return user.address.city;
  } catch (error) {
    if (error.status === 404) {
      return "User not found";
    }
    throw error; // let the caller handle other errors
  }
}

// 3. Get post titles by user ID
async function getPostTitles(userId) {
  const posts = await fetchJson(`/posts?userId=${userId}`);
  return posts.map((post) => post.title);
}

async function main() {
  try {
    console.log("User Names:");
    console.log(await getUserNames());

    console.log("\nUser City:");
    console.log(await getUserCity(1));
    console.log(await getUserCity(999));

    console.log("\nPost Titles:");
    console.log(await getPostTitles(1));
  } catch (error) {
    console.log("Error:", error.message);
  }
}

main();
