const themeToggleBtn = document.querySelector(".theme-toggle");
const body = document.body;

themeToggleBtn.addEventListener("click", () => {
  const isDark = body.classList.toggle("dark-theme");
  body.classList.remove(isDark ? "light-theme" : "dark-theme");
  themeToggleBtn.textContent = isDark ? "Light Mode" : "Dark Mode";
});
