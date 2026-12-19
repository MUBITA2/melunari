// MELUNARI welcome message
console.log("Welcome to MELUNARI - Music Connects Us!");

// Highlight navigation links when selected
document.querySelectorAll(".navigation a").forEach(link => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".navigation a").forEach(item => {
      item.style.color = "#dddded";
    });

    link.style.color = "#b68cff";
  });
});

// Explore button interaction
const exploreButton = document.querySelector(".explore-btn");

if (exploreButton) {
  exploreButton.addEventListener("click", () => {
    console.log("Welcome to the MELUNARI music world!");
  });
}