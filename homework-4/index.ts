type DeliveryMethod = "pickup" | "courier";

interface Order {
  name: string;
  price: number;
  quantity: number;
  delivery: DeliveryMethod;
  urgent: boolean;
}

function calculateOrder(order: Order) {
  const subtotal = order.price * order.quantity;

  let deliveryCost = 0;
  if (order.delivery === "courier") {
    deliveryCost = 300;
  }

  let urgentCost = 0;
  if (order.urgent) {
    urgentCost = 500;
  }

  const total = subtotal + deliveryCost + urgentCost;
  return { subtotal, deliveryCost, urgentCost, total };
}

function printOrder(order: Order): void {
  const result = calculateOrder(order);
  console.log(
    `${order.name} | подытог: ${result.subtotal} | доставка: ${result.deliveryCost} | срочность: ${result.urgentCost} | итого: ${result.total}`
  );
}

const stickers: Order = {
  name: "Набор стикеров",
  price: 250,
  quantity: 4,
  delivery: "pickup",
  urgent: false
};

const shirt: Order = {
  name: "Футболка",
  price: 1200,
  quantity: 2,
  delivery: "courier",
  urgent: true
};

printOrder(stickers);
printOrder(shirt);
