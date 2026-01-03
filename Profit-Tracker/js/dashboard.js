// Security & Logout Check
if (!sessionStorage.getItem('isLoggedIn')) {
    window.location.href = "login.html";
}

function logout() {
    sessionStorage.removeItem('isLoggedIn');
    window.location.href = "login.html";
}

// User name display 
const userName = localStorage.getItem('storedName') || "Admin";
const userNameElement = document.getElementById('user-name');
if (userNameElement) {
    userNameElement.innerText = userName;
}


// Main Expense Tracker Logic

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];
let myChart;

const formatCurrency = (amount) => {
    const formattedAmount = Math.abs(amount).toFixed(2); 
    return formattedAmount.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};

function updateLocalStorage() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

function generateID() {
    return Math.floor(Math.random() * 100000000);
}

function removeTransaction(id) {
    transactions = transactions.filter(t => t.id !== id);
    updateLocalStorage();
    renderTransactions();
}

// Date and time
function addTransactionDOM(transaction) {
    const list = document.getElementById("history-list");
    if (!list) return;

    const isExpense = transaction.type === "expense";
    const amount = isExpense ? -transaction.amount : transaction.amount;
    const sign = isExpense ? '-' : '+';
    const amountClass = isExpense ? 'minus' : 'plus';

    
    const dateDisplay = transaction.date ? transaction.date : "Date N/A";

    const item = document.createElement('li');

    if (!transaction.id) {
        transaction.id = generateID();
    }

    item.innerHTML = `
        <div class="transaction-item">
            <div class="t-info">
                <h4>${transaction.desc}</h4>
                <small class="t-date"><i class="fa-regular fa-clock"></i> ${dateDisplay}</small>
            </div>
            <div class="t-actions">
                <span class="t-amount ${amountClass}">
                    ${sign}₹${formatCurrency(amount)}
                </span>
                <button class="delete-btn" onclick="removeTransaction(${transaction.id})">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>
        </div>
    `;

    list.appendChild(item);
}

function renderTransactions() {
    const list = document.getElementById("history-list");
    if (list) list.innerHTML = "";

    let totalIncome = 0;
    let totalExpense = 0;

    transactions.slice().reverse().forEach(t => {
        if (t.type === "income") {
            totalIncome += parseFloat(t.amount);
        } else {
            totalExpense += parseFloat(t.amount);
        }
        addTransactionDOM(t);
    });

    const netBalance = totalIncome - totalExpense;

    document.getElementById("total-income").innerText = `₹${formatCurrency(totalIncome)}`;
    document.getElementById("total-expense").innerText = `₹${formatCurrency(totalExpense)}`;
    
    const netBalanceEl = document.getElementById("net-balance");
    netBalanceEl.innerText = `₹${formatCurrency(netBalance)}`;
    netBalanceEl.style.color = netBalance >= 0 ? 'var(--success)' : 'var(--danger)';
    
    drawChart(totalIncome, totalExpense);
}

// Date and time save
function addTransaction() {
    const descInput = document.getElementById("desc");
    const amountInput = document.getElementById("amount");
    const typeInput = document.getElementById("type");

    const desc = descInput.value.trim();
    const amount = parseFloat(amountInput.value);
    const type = typeInput.value;

    if (!desc || isNaN(amount) || amount <= 0) {
        alert("Please enter details correctly.");
        return;
    }

    const now = new Date();
    const formattedDate = now.toLocaleDateString('en-IN', { 
        day: 'numeric', month: 'short', year: 'numeric', 
        hour: '2-digit', minute: '2-digit' 
    });

    const newTransaction = {
        id: generateID(),
        desc: desc,
        amount: amount,
        type: type,
        date: formattedDate
    };

    transactions.push(newTransaction);
    updateLocalStorage();
    renderTransactions();

    descInput.value = "";
    amountInput.value = "";
}

function drawChart(income, expense) {
    const ctx = document.getElementById('chart');
    if (!ctx) return;

    if (myChart) {
        myChart.destroy();
    }

    const successColor = getComputedStyle(document.documentElement).getPropertyValue('--success').trim() || '#10b981';
    const dangerColor = getComputedStyle(document.documentElement).getPropertyValue('--danger').trim() || '#ef4444';

    myChart = new Chart(ctx.getContext('2d'), {
        type: 'bar',
        data: {
            labels: ['Income', 'Expense'],
            datasets: [{
                label: 'Amount (₹)',
                data: [income, expense],
                backgroundColor: [successColor, dangerColor],
                borderColor: [successColor, dangerColor],
                borderWidth: 1,
                borderRadius: 5,
                barThickness: 50,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                title: {
                    display: true,
                    text: 'Financial Overview',
                    font: { size: 14, family: 'Poppins' }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: { display: false },
                    ticks: {
                        callback: function(value) { return '₹' + formatCurrency(value); }
                    }
                },
                x: { grid: { display: false } }
            }
        }
    });
}

renderTransactions();
