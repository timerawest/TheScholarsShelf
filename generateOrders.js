import fs from "fs";

// -----------------------
// BOOK DATA
// -----------------------
const books = [
  {
    id: "69ed83cad4ff6a0571271ccf",
    title: "A Farewell to Arfs (Chet & Bernie Mystery, Bk. 15)",
    price: 28
  },
  {
    id: "69ed843cd4ff6a0571271cd0",
    title: "A Trial in Three Acts",
    price: 23
  },
  {
    id: "69ed84a6d4ff6a0571271cd1",
    title: "The Ocean Above Me",
    price: 18
  },
  {
    id: "69ed8508d4ff6a0571271cd2",
    title: "Loki's Ring",
    price: 19
  },
  {
    id: "69ed8570d4ff6a0571271cd3",
    title: "A Chalice Argent",
    price: 15
  },
  {
    id: "69ed86b4d4ff6a0571271cd4",
    title: "In the Ghost Shadows",
    price: 29
  }
];

// -----------------------
// CUSTOMERS
// -----------------------
const customers = [
  "ethan.lopez12@gmail.com",
  "charlotte.gonzalez13@gmail.com",
  "james.wilson14@gmail.com",
  "amelia.anderson15@gmail.com",
  "benjamin.thomas16@gmail.com",
  "harper.taylor17@gmail.com",
  "logan.moore18@gmail.com",
  "evelyn.jackson19@gmail.com",
  "alexander.martin20@gmail.com"
];

// -----------------------
// HELPERS
// -----------------------
const random = (arr) => arr[Math.floor(Math.random() * arr.length)];

const randomQty = () => Math.floor(Math.random() * 3) + 1;

// 2–5 items per order
const randomCartSize = () => Math.floor(Math.random() * 4) + 2;

// past year date
const randomDate = () => {
  const now = new Date();
  const daysAgo = Math.floor(Math.random() * 365);
  const date = new Date(now);
  date.setDate(now.getDate() - daysAgo);
  return date;
};

// prevent duplicate books in same cart
const getRandomItems = () => {
  const shuffled = [...books].sort(() => 0.5 - Math.random());
  const count = randomCartSize();

  return shuffled.slice(0, count).map(book => ({
    bookId: book.id,
    title: book.title,
    quantity: randomQty(),
    price: book.price
  }));
};

// -----------------------
// GENERATE ORDERS
// -----------------------
const orders = [];

for (let i = 0; i < 1000; i++) {
  const items = getRandomItems();

  const totalPrice = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const createdAt = randomDate();

  orders.push({
    orderNumber: `ORD-${100000 + i}`,
    customer: {
      username: random(customers)
    },
    items,
    totalPrice,
    status: Math.random() > 0.7 ? "Completed" : "Processing",
    createdAt,
    completedAt:
      Math.random() > 0.7
        ? new Date(createdAt.getTime() + 86400000)
        : null
  });
}

// -----------------------
// SAVE FILE
// -----------------------
fs.writeFileSync("orders.json", JSON.stringify(orders, null, 2));

console.log(" Generated 1000 multi-item orders -> orders.json");