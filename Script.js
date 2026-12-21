// Abiraraw Chilot Portfolio JavaScript

document.addEventListener("DOMContentLoaded", function () {

  // Smooth navigation
  document.querySelectorAll('nav a').forEach(function(link) {
    link.addEventListener('click', function() {
      console.log("Portfolio navigation clicked");
    });
  });

  // Current year
  const year = document.querySelector("#current-year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Welcome message
  console.log("Welcome to Abiraraw Chilot Portfolio!");

});
