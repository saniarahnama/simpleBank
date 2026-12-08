const username = window.currentUser;

// get user info from localStorage
let userInfo = JSON.parse(localStorage.getItem("user_" + username));
let transactions = { ...userInfo.transactions };
let deposits = [...transactions.deposits];
let withdrawals = [...transactions.withdrawals];
let totalInventory = userInfo.inventory;

//INITIAL SETUP
const depositsBtn = document.querySelector(".deposits");
const harvestsBtn = document.querySelector(".harvests");
// const allTransactionsBtn = document.querySelector(".allTransactions");
const ul = document.querySelector("ul");
const template = document.getElementById("template");
const title = document.getElementById("title");

// show deposits
const loadDeposits = () => {
  ul.innerHTML = "";
  deposits.forEach((deposit) => {
    const transactionBox = document.importNode(template.content, true);
    transactionBox.querySelector(".origin").textContent = deposit.source;
    transactionBox.querySelector(".amount").textContent = deposit.amount;
    ul.append(transactionBox);
  });
};
loadDeposits();

// show harvest
const loadHarvest = () => {
  ul.innerHTML = "";
  title.innerText= "harvests"
  withdrawals.forEach((withdrawal) => {
    const transactionBox = document.importNode(template.content, true);
    transactionBox.querySelector(".origin").textContent = withdrawal.source;
    transactionBox.querySelector(".amount").textContent = withdrawal.amount;
    ul.append(transactionBox);
  });
};

depositsBtn.addEventListener("click", loadDeposits);
harvestsBtn.addEventListener("click", loadHarvest);
