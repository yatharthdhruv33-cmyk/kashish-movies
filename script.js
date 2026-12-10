
// KASHISH MOVIES

document.addEventListener("DOMContentLoaded", () => {
  console.log("Kashish Movies website loaded successfully!");

  const links = document.querySelectorAll("nav a");

  links.forEach(link => {
    link.addEventListener("click", () => {
      console.log("Navigation:", link.textContent);
    });
  });
});

