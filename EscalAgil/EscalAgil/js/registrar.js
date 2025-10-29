document.getElementById("signupForm").addEventListener("submit", (e) => {
  e.preventDefault()
  alert("Conta criada com sucesso!")
  window.location.href = "login.html"
})
