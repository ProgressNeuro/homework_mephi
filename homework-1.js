
const readline = require('node:readline/promises')

/// Функции для задачи 1
function ticketPrice(category) {
  switch (category) {
    case 1:
      return 300
    case 2:
      return 500
    case 3:
      return 900
    default:
      return 0
  }
}

function maxTickets(budget, price) {
  let count = 0
  while (budget >= price) {
    budget -= price
    count++
  }
  return count
}

function printTicketResult(category, budget) {
  if (category != 1 && category != 2 && category != 3) {
    console.log('неизвестная категория')
  }
  else { 
    const price = ticketPrice(category)
    const maxTicketsCount = maxTickets(budget, price)
    console.log(`Категория ${category}, билет ${price} руб., бюджет ${budget} руб.: можно купить ${maxTicketsCount} шт.`)
  }
}

/// Функции для задачи 2

function deliveryPrice(distance, total) {
  if (total >=3000 || distance <= 3) {
    return 0
  }
  else if (4 <= distance && distance <= 10) {
    return 200
  }
  else if (distance > 10) {
    const price = 200 + ((distance - 10) * 25)
    return price

  }
}

function printDelivery(distance, total) {
    const price = deliveryPrice(distance, total)
    console.log(`Расстояние ${distance} км, заказ ${total} руб.: доставка ${price} руб.`)
  }


/// Функции для задачи 3
function printSteps(height) {
  console.log(`Высота лестницы: ${height}`)
  let stepCount = 0
  for (let i = 1; i <= height; i++) {
    if (i === 4) {
      continue
    }
    else if (i === 11) {
      console.log(`Дальше лестница не построена`)
      break
    }
    else {stepCount++; 
      console.log(`Ступень ${i}`)}
  }
  console.log(`Всего построено: ${stepCount}`)
}





async function main() {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout })

  console.log('Выберите задачу:')
  console.log('1 – билетная касса')
  console.log('2 – доставка заказа')
  console.log('3 – лестница')

  const action = Number(await rl.question('Ваш выбор: '))

  switch (action) {
    case 1: {
      const category = Number(await rl.question('Введите категорию билета от 1 до 3: '))
      const budget = Number(await rl.question('Введите Ваш бюджет: '))
      printTicketResult(category, budget)
      break
    }
    case 2: {
      const distance = Number(await rl.question('Введите расстояние: '))
      const total = Number(await rl.question('Введите сумму заказа: '))
      printDelivery(distance, total)
      break
    }

    case 3: {
      const height = Number(await rl.question('Введите высоту лестницы: '))
      printSteps(height)
      break
    }

    default:
      console.log('такой задачи нет')
  }

  rl.close()
}

main()