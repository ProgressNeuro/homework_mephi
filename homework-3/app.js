// Готовая защитная механика. Не изменяйте эту функцию.
function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;')
}

function selectAttempts(filter) {
  // TODO: верните все попытки, прошедшие или не прошедшие порог.
  const attempts = window.reportData.attempts

  if (filter === 'all') {
    return attempts
  }
  if (filter === 'passed') {
    return attempts.filter(attempt => attempt.passed === true)
  }
  if (filter === 'failed') {
    return attempts.filter(attempt => attempt.passed === false)
  }

  return []
}

function renderAttempts(attempts) {
  let html = ''
  const questionCount = window.reportData.questionCount

  attempts.forEach((attempt) => {
    const name = escapeHtml(attempt.name)

    html += `<li class="result-item"><span class="result-name">${name}</span> — ${attempt.score} из ${questionCount} (${attempt.percentage}%)</li>`
  })

  const list = document.querySelector('#result-list')
  list.innerHTML = html

  const count = document.querySelector('#result-count')
  const total = window.reportData.attempts.length
  count.textContent = `Показано: ${attempts.length} из ${total}`
}

function startFilter() {
  const form = document.querySelector('#filter-form')
  const select = document.querySelector('#filter')
  const count = document.querySelector('#result-count')
  const list = document.querySelector('#result-list')

  form.addEventListener('submit', (event) => {
    event.preventDefault()

    const attempts = selectAttempts(select.value)
    renderAttempts(attempts, list, count)
  })
}

startFilter()