// Import Bootstrap
const bootstrap = window.bootstrap

// Carrega preferência de modo escuro
if (localStorage.getItem("darkMode") === "enabled") {
  document.body.classList.add("dark-mode")
}

// Form Submission
document.getElementById("formFerias").addEventListener("submit", function (e) {
  e.preventDefault()

  const modal = bootstrap.Modal.getInstance(document.getElementById("modalFerias"))
  const tbody = document.getElementById("feriasTableBody")
  const isEditing = this.dataset.editingRow

  const funcionario = document.getElementById("feriasFuncionario").value
  const dataInicio = document.getElementById("feriasDataInicio").value
  const dataTermino = document.getElementById("feriasDataTermino").value

  const dataInicioFormatada = new Date(dataInicio).toLocaleDateString("pt-BR")
  const dataTerminoFormatada = new Date(dataTermino).toLocaleDateString("pt-BR")

  const hoje = new Date()
  const inicio = new Date(dataInicio)
  const termino = new Date(dataTermino)

  let status, badgeClass
  if (hoje >= inicio && hoje <= termino) {
    status = "Em andamento"
    badgeClass = "bg-success"
  } else if (hoje < inicio) {
    status = "Programada"
    badgeClass = "bg-primary"
  } else {
    status = "Concluída"
    badgeClass = "bg-secondary"
  }

  if (isEditing) {
    const row = tbody.querySelector(`tr:nth-child(${isEditing})`)
    row.cells[0].textContent = funcionario
    row.cells[1].textContent = dataInicioFormatada
    row.cells[2].textContent = dataTerminoFormatada
    row.cells[3].innerHTML = `<span class="badge ${badgeClass}">${status}</span>`
    delete this.dataset.editingRow
  } else {
    const newRow = tbody.insertRow()
    newRow.innerHTML = `
            <td>${funcionario}</td>
            <td>${dataInicioFormatada}</td>
            <td>${dataTerminoFormatada}</td>
            <td><span class="badge ${badgeClass}">${status}</span></td>
            <td>
                <i class="bi bi-pencil action-icon text-primary me-2" onclick="editFerias(this)"></i>
                <i class="bi bi-trash action-icon text-danger" onclick="deleteFerias(this)"></i>
            </td>
        `
  }

  this.reset()
  modal.hide()
})

function editFerias(icon) {
  const row = icon.closest("tr")
  const cells = row.cells

  document.getElementById("feriasFuncionario").value = cells[0].textContent

  const dataInicioText = cells[1].textContent
  const [diaI, mesI, anoI] = dataInicioText.split("/")
  document.getElementById("feriasDataInicio").value = `${anoI}-${mesI}-${diaI}`

  const dataTerminoText = cells[2].textContent
  const [diaT, mesT, anoT] = dataTerminoText.split("/")
  document.getElementById("feriasDataTermino").value = `${anoT}-${mesT}-${diaT}`

  const form = document.getElementById("formFerias")
  form.dataset.editingRow = row.rowIndex

  const modal = new bootstrap.Modal(document.getElementById("modalFerias"))
  modal.show()
}

function deleteFerias(icon) {
  if (confirm("Tem certeza que deseja excluir estas férias?")) {
    icon.closest("tr").remove()
  }
}
