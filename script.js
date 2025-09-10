// Select elements
const balanceEl = document.getElementById("balance");
const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expense");
const form = document.getElementById("form");
const descEl = document.getElementById("desc");
const amountEl = document.getElementById("amount");
const categoryEl = document.getElementById("category");
const listEl = document.getElementById("list");

// Load from localStorage
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

// Generate unique ID
function generateID() {
  return Math.floor(Math.random() * 100000);
}

// Add transaction
function addTransaction(e) {
  e.preventDefault();

  if (descEl.value.trim() === "" || amountEl.value.trim() === "" || categoryEl.value === "") {
    alert("Please fill out all fields");
    return;
  }

  const transaction = {
    id: generateID(),
    desc: descEl.value,
    amount: +amountEl.value,
    category: categoryEl.value
  };

  transactions.push(transaction);
  updateLocalStorage();
  renderTransactions();
  updateSummary();

  descEl.value = "";
  amountEl.value = "";
  categoryEl.value = "";
}

// Render transactions
function renderTransactions() {
  listEl.innerHTML = "";
  transactions.forEach(tx => {
    const li = document.createElement("li");
    li.classList.add(tx.category === "income" ? "income" : "expense");
    li.innerHTML = `
      ${tx.desc} <span>${tx.amount} PKR</span>
      <button class="delete-btn" onclick="deleteTransaction(${tx.id})">✖</button>
    `;
    listEl.appendChild(li);
  });
}

// Update summary
function updateSummary() {
  const income = transactions
    .filter(tx => tx.category === "income")
    .reduce((sum, tx) => sum + tx.amount, 0);

  const expense = transactions
    .filter(tx => tx.category !== "income")
    .reduce((sum, tx) => sum + tx.amount, 0);

  const balance = income - expense;

  incomeEl.innerText = income;
  expenseEl.innerText = expense;
  balanceEl.innerText = balance;
}

// Delete transaction
function deleteTransaction(id) {
  transactions = transactions.filter(tx => tx.id !== id);
  updateLocalStorage();
  renderTransactions();
  updateSummary();
}

// Update localStorage
function updateLocalStorage() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

// Init
function init() {
  renderTransactions();
  updateSummary();
}

init();
form.addEventListener("submit", addTransaction);
