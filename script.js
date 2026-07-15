let input = document.querySelector(".input");
let expenseName = document.querySelector("#expenseName");
let expenseAmount = document.querySelector("#expenseAmount");
let addBtn = document.querySelector("#addBtn");
let tot = document.querySelector("#total");
let amount = document.querySelector("#amount");
let ul = document.querySelector("#expenseList");

let totalAmount = 0;

expenseName.value;
expenseAmount.value;

addBtn.addEventListener("click", () => {
  addList();
  let expense = Number(expenseAmount.value);
  totalAmount += expense;
  amount.innerText = totalAmount;

  expenseName.value = "";
  expenseAmount.value = "";
});

const addList = () => {
  let name = expenseName.value;
  let amounts = expenseAmount.value;

  if (name === "" || amounts === "") {
    alert("Please fill all the fields");
  } else {
    let li = document.createElement("li");
    li.innerHTML = `Expense: ${name} | Amount: ${amounts}`;

    let del = document.createElement("button");
    del.innerText = "Delete";
    del.style.marginLeft = "1rem";
    del.style.backgroundColor = "black";
    del.style.color = "rgb(114, 114, 114)";
    del.style.border = "2px solid orangered";
    del.style.padding = "1rem";
    del.style.borderRadius = "1rem";
    li.append(del);

    del.addEventListener("click", () => {
        let expense = Number(amounts);
totalAmount -= expense;
        amount.innerText = totalAmount;
      li.remove();
    });
    ul.append(li);
  }
};
