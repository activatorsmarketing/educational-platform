const userImage = document.getElementById("userImage");
const userName = document.getElementById("userName");
const userEmail = document.getElementById("userEmail");
const userLocation = document.getElementById("userLocation");
const userPhone = document.getElementById("userPhone");
const newUserBtn = document.getElementById("newUserBtn");
const loader = document.getElementById("loader");

async function fetchUser() {
  loader.style.display = "block";
  userImage.hidden = true;

  userName.textContent = "Loading...";
  userEmail.textContent = "Fetching...";
  userLocation.textContent = "Fetching...";
  userPhone.textContent = "Fetching...";

  try {
    const response = await fetch("https://randomuser.me/api/?noinfo");
    const data = await response.json();
    const user = data.results[0];

    loader.style.display = "none";
    userImage.hidden = false;

    userImage.src = user.picture.medium; // faster than large
    userName.textContent = `${user.name.first} ${user.name.last}`;
    userEmail.textContent = user.email;
    userLocation.textContent = `${user.location.city}, ${user.location.country}`;
    userPhone.textContent = user.phone;
  } catch (error) {
    userName.textContent = "Error loading user";
    userEmail.textContent = "N/A";
    userLocation.textContent = "N/A";
    userPhone.textContent = "N/A";
  }
}

newUserBtn.addEventListener("click", fetchUser);

// Initial load
fetchUser();
