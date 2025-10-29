document.getElementById("loginForm").addEventListener("submit", (e) => {
  e.preventDefault()
  // Redireciona para o dashboard após login
  window.location.href = "dashboard.html"
})
