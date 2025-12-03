const expenseForm = document.getElementById('expense-form');
const expenseTableBody = document.querySelector('#expense-table tbody');
const totalDisplay = document.getElementById('total');


let expenses = JSON.parse(localStorage.getItem('expenses')) || [];


function renderExpenses() {
  expenseTableBody.innerHTML = '';
  let total = 0;

  expenses.forEach((expense, index) => {
    const tr = document.createElement('tr');

    
    const formattedAmount = Number(expense.amount).toLocaleString('en-IN', {
      style: 'currency',
      currency: 'INR'
    });

    tr.innerHTML = `
      <td>${expense.name}</td>
      <td>${formattedAmount}</td>
      <td>${expense.date}</td>
      <td>${expense.category}</td>
      <td><button class="delete-btn" onclick="deleteExpense(${index})">Delete</button></td>
    `;

    expenseTableBody.appendChild(tr);

    total += Number(expense.amount);
  });


  totalDisplay.textContent = total.toLocaleString('en-IN', {
    style: 'currency',
    currency: 'INR'
  });

  
  localStorage.setItem('expenses', JSON.stringify(expenses));
}


function deleteExpense(index) {
  expenses.splice(index, 1);
  renderExpenses();
}


expenseForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const newExpense = {
    name: document.getElementById('name').value,
    amount: document.getElementById('amount').value,
    date: document.getElementById('date').value,
    category: document.getElementById('category').value
  };

  expenses.push(newExpense);
  renderExpenses();
  expenseForm.reset();
});


renderExpenses();

function toggleMode() {
  document.body.classList.toggle('dark-mode');
  document.body.classList.toggle('light-mode');
}
