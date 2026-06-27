let name=document.querySelector(".name");
let amount=document.querySelector(".amount");
let category=document.querySelector(".expenseCategory");
let date=document.querySelector(".date");
let addButton=document.querySelector(".add");
let expenseList=document.querySelector(".expenseList");
let total=document.querySelector("#total");
let totalExpense=0;
addButton.addEventListener("click",addExpense);
function addExpense(){
    let expensename=name.value;
    let expenseamount=amount.value;
    let expensecategory=category.value;
    let expensedate=date.value;
    if(expensename==""||expenseamount==""||expensedate=="") {
        alert("Please fill all details");
        return;
    }
    let div=document.createElement("div");
    let p1=document.createElement("p");
    p1.textContent="Expense:"+expensename;
    let p2=document.createElement("p");
    p2.textContent="Amount:"+expenseamount;
    let p3=document.createElement("p");
    p3.textContent="Category:"+expensecategory;
    let p4=document.createElement("p");
    p4.textContent="Date:"+expensedate;
    div.appendChild(p1);
    div.appendChild(p2);
    div.appendChild(p3);
    div.appendChild(p4);
    expenseList.appendChild(div);
    totalExpense+=totalExpense+Number(expenseamount);
    total.textContent=totalExpense;
    name.value="";
    amount.value="";
    date.value="";
}