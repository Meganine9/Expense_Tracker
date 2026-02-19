let expense = [];
function addExpense() {
  let expenseName = document.getElementById("expenseName").value;
  let expenseAmount = document.getElementById("expenseAmount").value;
  let expenseCategory = document.getElementById("expenseCategory").value;

  let newExpense = {
    name: expenseName,
    amount: Number(expenseAmount),
    category: expenseCategory,
  }

  expense.push(newExpense)
  console.log(expense)
  displayTable();
}



function displayTable() {
  let table = document.getElementById("content");
  let html = "";
  for(let i=0;i<expense.length;i++){
  html += `
    <table border="1">
        <tr>
            <th>Expense Name</th>
            <th>Amount</th>
            <th>Category</th>
            <th>Action</th>
        </tr>

        <tr>
            <td>${expense[i].name}</td>
            <td>${expense[i].amount}</td>
            <td>${expense[i].category}</td>
            <td><button onclick="deleteExpense(${i})">Delete</button> <button onclick="editExpense(${i})">Edit</button></td>
        </tr>

       
    </table>
`;
  table.innerHTML = html;
  document.getElementById('expenseName').value=''
  document.getElementById('expenseAmount').value=''
  document.getElementById('expenseCategory').value='SelectOne'
  calulateTotal()
}
}

function deleteExpense(index){
  expense.splice(index,1);
  displayTable();
}

function editExpense(index){
  let newName = prompt('Edit Expense Name', expense[index].name);
  let newAmount = prompt('Edit Expense Amount', expense[index].amount);
  let newCategory = prompt('Edit Expense Category', expense[index].category);

  expense[index] = {
    name: newName,
    amount: newAmount,
    category: newCategory
  }

  displayTable();
}

function calulateTotal(){
  let total= 0
for(i=0;i<expense.length;i++){
  total = total + expense[i].amount
}
let display= document.getElementById("total")
display.innerHTML=`
  <div>
    <p> Total expenses: $${total}
  </div>
`

}