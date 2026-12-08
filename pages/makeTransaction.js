const username = window.currentUser;

// get user info from localStorage
let userInfo = JSON.parse(localStorage.getItem("user_" + username));
let transactions = { ...userInfo.transactions };
let deposits = [...transactions.deposits];
let withdrawals = [...transactions.withdrawals];
let totalInventory = userInfo.inventory;



// store in localStorage
function saveUser() {
  userInfo.transactions = transactions;
  userInfo.inventory = totalInventory;
  localStorage.setItem("user_" + username, JSON.stringify(userInfo));
}

//INITIAL SETUP
const ChargePanel = document.querySelector(".chargePanel");
const cardToCardPanel = document.querySelector(".cardToCardPanel");
const harvestPanel = document.querySelector(".harvestPanel");
const totalInventoryTitle = document.querySelector(".inventory");

// totalInventory set
totalInventoryTitle.textContent = totalInventory;

//close all panels
const closeAll = () => {
  ChargePanel.classList.remove("active");
  cardToCardPanel.classList.remove("active");
  harvestPanel.classList.remove("active");
};

//charging panel
const chargeBtn = document.querySelector(".chargeBtn");
const chargeForm = document.querySelector(".chargeForm");

chargeBtn.addEventListener("click", () => {
  closeAll();
  ChargePanel.classList.add("active");
  chargeForm.querySelector(".totalInventory").textContent = totalInventory;
});
chargeForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const amount = Number(document.querySelector(".chargAmount").value);
  if (!amount || amount <= 0) {
    return;
  } else {
    totalInventory = totalInventory + amount;
    let transaction = { amount: 0, source: "charge" };
    transaction.amount = amount;
    deposits.push(transaction);
    transactions.deposits = deposits;
    saveUser();

    totalInventoryTitle.textContent = totalInventory;
    chargeForm.reset();
    closeAll();
  }
});

// harvest
const harvestBtn = document.querySelector(".harvestBtn");
const harvestForm = document.querySelector(".harvestForm");

harvestBtn.addEventListener("click", () => {
  closeAll();
  harvestPanel.classList.add("active");
  harvestForm.querySelector(".totalInventory").textContent = totalInventory;
});
harvestForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const amount = Number(document.querySelector(".harvestAmount").value);
  const span = harvestForm.querySelector(".span");

  if (!amount || amount <= 0) {
    return;
  } else if (totalInventory - amount < 0) {
    span.textContent = "this amouint is more than your inventory";
  } else {
    totalInventory = totalInventory - amount;
    let transaction = { amount: 0, source: "charge" };
    transaction.amount = amount;
    transaction.source = "harvest";
    withdrawals.push(transaction);
    transactions.withdrawals = withdrawals;
    saveUser();

    totalInventoryTitle.textContent = totalInventory;
    harvestForm.reset();
    closeAll();
  }
});

//card to card
const cardToCardBtn = document.querySelector(".cardToCardBtn");
const cardToCardForm = document.querySelector(".cardToCardForm");

cardToCardBtn.addEventListener("click", () => {
  closeAll();
  cardToCardPanel.classList.add("active");
  cardToCardForm.querySelector(".totalInventory").textContent = totalInventory;
  console.log('btn')
});
cardToCardForm.addEventListener("submit", (e) => {
  e.preventDefault();
  console.log('form')
  const amount = Number(
    document.querySelector(".cardToCardAmount").value.trim()
  );
  const originUserName = cardToCardForm
    .querySelector(".originCard")
    .value.trim();
  const spanAmount = cardToCardForm.querySelector(".spanAmount");
  const spanUserName = cardToCardForm.querySelector(".originSpan");

  if (!amount || amount <= 0) {
    return;
  } else if (totalInventory - amount < 0) {
    spanAmount.textContent = "this amouint is more than your inventory";
  } else if (!finduser(originUserName)) {
    spanUserName.textContent = "the user doesnt exist";
  } else {
    totalInventory = totalInventory - amount;
    let transaction = { amount: 0, source: "charge" };
    transaction.amount = amount;
    transaction.source = `card-${originUserName}`;
    withdrawals.push(transaction);
    transactions.withdrawals = withdrawals;
    saveUser();
    depositToOriginUser(originUserName, amount);

    totalInventoryTitle.textContent = totalInventory;
    cardToCardForm.reset();
    closeAll();
  }
});

//return the orgin user info
const finduser = (userName) => {
  return localStorage.getItem("user_" + userName) !== null;
};


// increase the origin carde's introverty
const depositToOriginUser = (userName, amount) => {
  const userInfo = JSON.parse(localStorage.getItem("user_" + userName));
  console.log({'before' : userInfo})
  let transactions = { ...userInfo.transactions };
  let deposits = [...transactions.deposits];
  let transaction = { amount , source: `${username}` };
  deposits.push(transaction);
  transactions.deposits = deposits;
  userInfo.inventory = userInfo.inventory + amount;
  userInfo.transactions = transactions;
  console.log({'after' : userInfo})
  localStorage.setItem("user_" + userName, JSON.stringify(userInfo));
};
