// Import Bootstrap
const bootstrap = window.bootstrap

// Carrega preferência de modo escuro
if (localStorage.getItem("darkMode") === "enabled") {
  document.body.classList.add("dark-mode")
}

// Form Submission
document.getElementById("formFuncionario").addEventListener("submit", function (e) {
  e.preventDefault()

  const modal = bootstrap.Modal.getInstance(document.getElementById("modalFuncionario"))
  const tbody = document.getElementById("funcionariosTableBody")
  const isEditing = this.dataset.editingRow

  const nome = document.getElementById("funcNome").value
  const re = document.getElementById("funcRE").value
  const funcao = document.getElementById("funcFuncao").value
  const email = document.getElementById("funcEmail").value

  if (isEditing) {
    const row = tbody.querySelector(`tr:nth-child(${isEditing})`)
    row.cells[0].textContent = nome
    row.cells[1].textContent = re
    row.cells[2].textContent = funcao
    row.cells[3].textContent = email
    delete this.dataset.editingRow
  } else {
    const newRow = tbody.insertRow()
    newRow.innerHTML = `
            <td>${nome}</td>
            <td>${re}</td>
            <td>${funcao}</td>
            <td>${email}</td>
            <td>
                <i class="bi bi-pencil action-icon text-primary me-2" onclick="editFuncionario(this)"></i>
                <i class="bi bi-trash action-icon text-danger" onclick="deleteFuncionario(this)"></i>
            </td>
        `
  }

  this.reset()
  modal.hide()
})

function editFuncionario(icon) {
  const row = icon.closest("tr")
  const cells = row.cells

  document.getElementById("funcNome").value = cells[0].textContent
  document.getElementById("funcRE").value = cells[1].textContent
  document.getElementById("funcFuncao").value = cells[2].textContent
  document.getElementById("funcEmail").value = cells[3].textContent

  const form = document.getElementById("formFuncionario")
  form.dataset.editingRow = row.rowIndex

  const modal = new bootstrap.Modal(document.getElementById("modalFuncionario"))
  modal.show()
}

function deleteFuncionario(icon) {
  if (confirm("Tem certeza que deseja excluir este funcionário?")) {
    icon.closest("tr").remove()
  }
}
