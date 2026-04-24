// Grab elements
const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const profileCard = document.getElementById("profileCard");
const loading = document.getElementById("loading");
const error = document.getElementById("error");

// Async function to fetch GitHub user data
async function fetchUser(username) {
  try {
    // Show loading, reset error and card
    loading.style.display = "block";
    error.style.display = "none";
    profileCard.innerHTML = "";

    // Fetch data from GitHub API
    const response = await fetch(`https://api.github.com/users/${username}`);

    // If user not found (404), throw error
    if (!response.ok) {
      throw new Error("User Not Found");
    }

    const data = await response.json();

    // Render profile card
    profileCard.innerHTML = `
      <img src="${data.avatar_url}" width="100" alt="Avatar" />
      <h2>${data.name || "No Name Provided"}</h2>
      <p>${data.bio || "No Bio Available"}</p>
      <p>Joined: ${new Date(data.created_at).toDateString()}</p>
      <a href="${data.blog || data.html_url}" target="_blank">Portfolio</a>
    `;
  } catch (err) {
    // Show error message
    error.style.display = "block";
  } finally {
    // Hide loading state
    loading.style.display = "none";
  }
}

// Event listeners
searchBtn.addEventListener("click", () => {
  const username = searchInput.value.trim();
  if (username) {
    fetchUser(username);
  }
});

searchInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    const username = searchInput.value.trim();
    if (username) {
      fetchUser(username);
    }
  }
});
