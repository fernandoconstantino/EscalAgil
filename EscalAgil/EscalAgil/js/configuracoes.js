// Carrega preferência de modo escuro
const darkModeSwitch = document.getElementById("darkModeSwitch")

if (localStorage.getItem("darkMode") === "enabled") {
  document.body.classList.add("dark-mode")
  darkModeSwitch.checked = true
}

// Toggle Dark Mode
darkModeSwitch.addEventListener("change", function () {
  if (this.checked) {
    document.body.classList.add("dark-mode")
    localStorage.setItem("darkMode", "enabled")
  } else {
    document.body.classList.remove("dark-mode")
    localStorage.setItem("darkMode", "disabled")
  }
})
