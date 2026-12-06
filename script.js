const startingBalanceInput = document.getElementById("starting-balance");
const saveBalanceButton = document.getElementById("save-balance");
const balanceDisplay = document.getElementById("balance");
const totalExpensesDisplay = document.getElementById("total-expenses");

const expenseNameInput = document.getElementById("expense-name");
const expenseAmountInput = document.getElementById("expense-amount");
const addButton = document.getElementById("add-btn");

const expenseList = document.getElementById("expense-list");
const emptyMessage = document.getElementById("empty-message");

// Load saved data from Local Storage
let startingBalance = Number(localStorage.getItem("startingBalance")) || 0;

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

// Format amount into Indian currency
function formatCurrency(amount) {
    return "₹" + amount.toLocaleString("en-IN", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 2
    });
}

// Save starting balance
saveBalanceButton.addEventListener("click", function () {

    const amount = startingBalanceInput.value.trim();

    if (amount === "" || !Number.isFinite(Number(amount)) || Number(amount) < 0) {
        alert("Please enter a valid starting balance.");
        return;
    }

    startingBalance = Number(amount);

    localStorage.setItem("startingBalance", startingBalance);

    startingBalanceInput.value = "";

    updateDashboard();

});

// Add new expense
addButton.addEventListener("click", function () {

    const name = expenseNameInput.value.trim();
    const amount = Number(expenseAmountInput.value);

    if (name === "" || expenseAmountInput.value.trim() === "" ||
        !Number.isFinite(amount) || amount <= 0) {
        alert("Please enter a valid expense name and amount.");
        return;
    }

    const expense = {
        id: Date.now(),
        name: name,
        amount: amount,
        date: new Date().toLocaleDateString("en-IN")
    };

    expenses.push(expense);

    localStorage.setItem("expenses", JSON.stringify(expenses));

    expenseNameInput.value = "";
    expenseAmountInput.value = "";

    updateDashboard();

});

// Delete expense
function deleteExpense(id) {

    expenses = expenses.filter(function (expense) {
        return expense.id !== id;
    });

    localStorage.setItem("expenses", JSON.stringify(expenses));

    updateDashboard();

}

// Update dashboard
function updateDashboard() {

    let totalExpenses = 0;

    expenseList.innerHTML = "";

    expenses.forEach(function (expense) {

        totalExpenses += expense.amount;

        const li = document.createElement("li");

        const info = document.createElement("div");
        info.className = "expense-info";

        const name = document.createElement("span");
        name.textContent = expense.name;

        const date = document.createElement("small");
        date.textContent = expense.date;

        info.appendChild(name);
        info.appendChild(date);

        const amount = document.createElement("span");
        amount.className = "expense-amount";
        amount.textContent = "-" + formatCurrency(expense.amount);

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function () {
            deleteExpense(expense.id);
        });

        li.appendChild(info);
        li.appendChild(amount);
        li.appendChild(deleteButton);

        expenseList.appendChild(li);

    });

    const remainingBalance = startingBalance - totalExpenses;

    balanceDisplay.textContent = formatCurrency(remainingBalance);

    totalExpensesDisplay.textContent = formatCurrency(totalExpenses);

    emptyMessage.style.display = expenses.length === 0 ? "block" : "none";

}

// Display saved data when page opens
updateDashboard();
