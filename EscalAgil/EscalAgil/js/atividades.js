// Import Bootstrap
const bootstrap = window.bootstrap

// Carrega preferência de modo escuro
if (localStorage.getItem("darkMode") === "enabled") {
  document.body.classList.add("dark-mode")
}

// Form Submission
document.getElementById("formAtividade").addEventListener("submit", function (e) {
  e.preventDefault()

  const modal = bootstrap.Modal.getInstance(document.getElementById("modalAtividade"))
  const tbody = document.getElementById("atividadesTableBody")
  const isEditing = this.dataset.editingRow

  const ordemSAP = document.getElementById("atividadeOrdemSAP").value
  const tipo = document.getElementById("atividadeTipo").value
  const linha = document.getElementById("atividadeLinha").value
  const ilha = document.getElementById("atividadeIlha").value
  const maquina = document.getElementById("atividadeMaquina").value
  const codigo = document.getElementById("atividadeCodigo").value
  const descricao = document.getElementById("atividadeDescricao").value
  const profissional = document.getElementById("atividadeProfissional").value
  const especialidade = document.getElementById("atividadeEspecialidade").value
  const dataProgramada = document.getElementById("atividadeDataProgramada").value
  const horarioInicio = document.getElementById("atividadeHorarioInicio").value
  const horarioFim = document.getElementById("atividadeHorarioFim").value
  const material = document.getElementById("atividadeMaterial").value
  const criticidade = document.getElementById("atividadeCriticidade").value
  const status = document.getElementById("atividadeStatus").value

  const dataFormatada = dataProgramada ? new Date(dataProgramada).toLocaleDateString("pt-BR") : ""

  let badgeClass = "bg-warning"
  if (status === "Concluída") badgeClass = "bg-success"
  else if (status === "Em andamento") badgeClass = "bg-info"

  if (isEditing) {
    const row = tbody.querySelector(`tr:nth-child(${isEditing})`)
    row.cells[0].textContent = ordemSAP
    row.cells[1].textContent = tipo
    row.cells[2].textContent = linha
    row.cells[3].textContent = ilha
    row.cells[4].textContent = maquina
    row.cells[5].textContent = codigo
    row.cells[6].textContent = descricao
    row.cells[7].textContent = profissional
    row.cells[8].textContent = especialidade
    row.cells[9].textContent = dataFormatada
    row.cells[10].textContent = horarioInicio
    row.cells[11].textContent = horarioFim
    row.cells[12].textContent = material
    row.cells[13].textContent = criticidade
    row.cells[14].innerHTML = `<span class="badge ${badgeClass}">${status}</span>`
    delete this.dataset.editingRow
  } else {
    const newRow = tbody.insertRow()
    newRow.innerHTML = `
            <td>${ordemSAP}</td>
            <td>${tipo}</td>
            <td>${linha}</td>
            <td>${ilha}</td>
            <td>${maquina}</td>
            <td>${codigo}</td>
            <td>${descricao}</td>
            <td>${profissional}</td>
            <td>${especialidade}</td>
            <td>${dataFormatada}</td>
            <td>${horarioInicio}</td>
            <td>${horarioFim}</td>
            <td>${material}</td>
            <td>${criticidade}</td>
            <td><span class="badge ${badgeClass}">${status}</span></td>
            <td>
                <i class="bi bi-pencil action-icon text-primary me-2" onclick="editAtividade(this)"></i>
                <i class="bi bi-trash action-icon text-danger" onclick="deleteAtividade(this)"></i>
            </td>
        `
  }

  this.reset()
  modal.hide()
})

function editAtividade(icon) {
  const row = icon.closest("tr")
  const cells = row.cells

  document.getElementById("atividadeOrdemSAP").value = cells[0].textContent
  document.getElementById("atividadeTipo").value = cells[1].textContent
  document.getElementById("atividadeLinha").value = cells[2].textContent
  document.getElementById("atividadeIlha").value = cells[3].textContent
  document.getElementById("atividadeMaquina").value = cells[4].textContent
  document.getElementById("atividadeCodigo").value = cells[5].textContent
  document.getElementById("atividadeDescricao").value = cells[6].textContent
  document.getElementById("atividadeProfissional").value = cells[7].textContent
  document.getElementById("atividadeEspecialidade").value = cells[8].textContent

  const dataText = cells[9].textContent
  if (dataText) {
    const [dia, mes, ano] = dataText.split("/")
    document.getElementById("atividadeDataProgramada").value = `${ano}-${mes}-${dia}`
  }

  document.getElementById("atividadeHorarioInicio").value = cells[10].textContent
  document.getElementById("atividadeHorarioFim").value = cells[11].textContent
  document.getElementById("atividadeMaterial").value = cells[12].textContent
  document.getElementById("atividadeCriticidade").value = cells[13].textContent
  document.getElementById("atividadeStatus").value = cells[14].textContent.trim()

  const form = document.getElementById("formAtividade")
  form.dataset.editingRow = row.rowIndex

  const modal = new bootstrap.Modal(document.getElementById("modalAtividade"))
  modal.show()
}

function deleteAtividade(icon) {
  if (confirm("Tem certeza que deseja excluir esta atividade?")) {
    icon.closest("tr").remove()
  }
}
