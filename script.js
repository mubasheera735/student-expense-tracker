const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");
const list = document.getElementById("list");
const form = document.getElementById("form");
const text = document.getElementById("text");
const amount = document.getElementById("amount");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function addTransaction(e) {
    e.preventDefault();

    const transaction = {
        id: Date.now(),
        text: text.value,
        amount: +amount.value
    };

    transactions.push(transaction);
    updateLocalStorage();
    updateUI();

    text.value = "";
    amount.value = "";
}

form.addEventListener("submit", addTransaction);

function updateUI() {
    list.innerHTML = "";

    transactions.forEach(transaction => {
        const sign = transaction.amount < 0 ? "-" : "+";

        const li = document.createElement("li");
        li.classList.add(transaction.amount < 0 ? "minus" : "plus");

        li.innerHTML = `
            ${transaction.text}
            <span>${sign}₹${Math.abs(transaction.amount)}</span>
            <button class="delete-btn" onclick="deleteTransaction(${transaction.id})">x</button>
        `;

        list.appendChild(li);
    });

    const amounts = transactions.map(t => t.amount);

    const total = amounts.reduce((acc, item) => acc + item, 0).toFixed(2);
    const incomeTotal = amounts.filter(item => item > 0)
        .reduce((acc, item) => acc + item, 0)
        .toFixed(2);
    const expenseTotal = (amounts.filter(item => item < 0)
        .reduce((acc, item) => acc + item, 0) * -1)
        .toFixed(2);

    balance.innerText = `₹${total}`;
    income.innerText = `₹${incomeTotal}`;
    expense.innerText = `₹${expenseTotal}`;
}

function deleteTransaction(id) {
    transactions = transactions.filter(t => t.id !== id);
    updateLocalStorage();
    updateUI();
}

function updateLocalStorage() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

updateUI();
