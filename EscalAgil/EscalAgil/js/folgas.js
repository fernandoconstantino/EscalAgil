// Import Bootstrap
const bootstrap = window.bootstrap

// Carrega preferência de modo escuro
if (localStorage.getItem("darkMode") === "enabled") {
  document.body.classList.add("dark-mode")
}

// Form Submission
document.getElementById("formFolga").addEventListener("submit", function (e) {
  e.preventDefault()

  const modal = bootstrap.Modal.getInstance(document.getElementById("modalFolga"))
  const tbody = document.getElementById("folgasTableBody")
  const isEditing = this.dataset.editingRow

  const funcionario = document.getElementById("folgaFuncionario").value
  const data = document.getElementById("folgaData").value
  const motivo = document.getElementById("folgaMotivo").value
  const status = document.getElementById("folgaStatus").value

  const dataFormatada = new Date(data).toLocaleDateString("pt-BR")

  if (isEditing) {
    const row = tbody.querySelector(`tr:nth-child(${isEditing})`)
    row.cells[0].textContent = funcionario
    row.cells[1].textContent = dataFormatada
    row.cells[2].textContent = motivo
    row.cells[3].querySelector("select").value = status
    delete this.dataset.editingRow
  } else {
    const newRow = tbody.insertRow()
    newRow.innerHTML = `
            <td>${funcionario}</td>
            <td>${dataFormatada}</td>
            <td>${motivo}</td>
            <td>
                <select class="form-select form-select-sm" style="width: 110px;">
                    <option ${status === "Aprovado" ? "selected" : ""}>Aprovado</option>
                    <option ${status === "Pendente" ? "selected" : ""}>Pendente</option>
                </select>
            </td>
            <td>
                <i class="bi bi-pencil action-icon text-primary me-2" onclick="editFolga(this)"></i>
                <i class="bi bi-trash action-icon text-danger" onclick="deleteFolga(this)"></i>
            </td>
        `
  }

  this.reset()
  modal.hide()
})

function editFolga(icon) {
  const row = icon.closest("tr")
  const cells = row.cells

  document.getElementById("folgaFuncionario").value = cells[0].textContent

  const dataText = cells[1].textContent
  const [dia, mes, ano] = dataText.split("/")
  document.getElementById("folgaData").value = `${ano}-${mes}-${dia}`

  document.getElementById("folgaMotivo").value = cells[2].textContent
  document.getElementById("folgaStatus").value = cells[3].querySelector("select").value

  const form = document.getElementById("formFolga")
  form.dataset.editingRow = row.rowIndex

  const modal = new bootstrap.Modal(document.getElementById("modalFolga"))
  modal.show()
}

function deleteFolga(icon) {
  if (confirm("Tem certeza que deseja excluir esta folga?")) {
    icon.closest("tr").remove()
  }
}
