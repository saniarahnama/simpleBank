//INITIAL SETUP

const ul = document.querySelector(".ul");
const template = document.querySelector("#box-template");
const addBoxBtn = document.querySelector(".addBoxBtn");
const formAddBox = document.querySelector(".addNewcard");
const divAddBox = document.getElementById("divAdd");

const username = window.currentUser;

// get user info from localStorage
let userInfo = JSON.parse(localStorage.getItem("user_" + username)) || {
  boxes: {},
};
let transactions = { ...userInfo.transactions };
let deposits = [...transactions.deposits];
let withdrawals = [...transactions.withdrawals];
let boxes = { ...userInfo.boxes };
let totalInventory = userInfo.inventory;

// store in localStorage
function saveBoxes() {
  userInfo.transactions = transactions;
  userInfo.boxes = boxes;
  userInfo.inventory = totalInventory;
  localStorage.setItem("user_" + username, JSON.stringify(userInfo));
}

//ADD BOX TO UI

function addBoxToUI(box) {
  const node = document.importNode(template.content, true);
  node.querySelector(".name").textContent = box.name;
  node.querySelector(".inventory").textContent = box.Inventory;

  ul.appendChild(node);
}

// INITIAL LOAD FROM STORAGE

function loadBoxes() {
  Object.values(boxes).forEach(addBoxToUI);
}
loadBoxes();

//   SHOW ADD BOX FORM

addBoxBtn.addEventListener("click", () => {
  divAddBox.classList.add("active");
});

//ADD NEW BOX

formAddBox.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = formAddBox.querySelector("input").value.trim();
  if (!name) return;
  // if (boxes[name]) {
  //   alert("Box with this name already exists!");
  //   return;
  // }

  boxes[name] = { name, Inventory: 0 };
  saveBoxes();
  addBoxToUI(boxes[name]);

  formAddBox.reset();
  divAddBox.classList.remove("active");
});

//EVENT DELEGATION FOR BOXES

ul.addEventListener("click", (e) => {
  const li = e.target.closest(".box");
  if (!li) return;

  const boxName = li.querySelector(".name").textContent;
  const box = boxes[boxName];

  const editPanel = li.querySelector(".editPanel");
  const depositPanel = li.querySelector(".depositPanel");
  const harvestPanel = li.querySelector(".harvestPanel");

  function closeAll() {
    editPanel.classList.remove("active");
    depositPanel.classList.remove("active");
    harvestPanel.classList.remove("active");
  }

  // EDIT
  if (e.target.classList.contains("editBtn")) {
    closeAll();
    editPanel.classList.add("active");
  }

  if (e.target.closest(".editForm")) {
    e.preventDefault();
    const newName = li.querySelector(".newName").value.trim();
    if (!newName || newName === box.name) return;

    boxes[newName] = { ...box, name: newName };
    withdrawals.forEach((withdrawal) => {
      if (withdrawal.source.includes(box.name)) {
        withdrawal.source = withdrawal.source.replace(box.name, newName);
      }
    });
    deposits.forEach((deposit) => {
      if (deposit.source.includes(box.name)) {
        deposit.source = deposit.source.replace(box.name, newName);
      }
    });
    delete boxes[box.name];
    saveBoxes();

    li.querySelector(".name").textContent = newName;
    closeAll();
  }

  // Deposit
  if (e.target.classList.contains("depositBtn")) {
    closeAll();
    depositPanel.classList.add("active");
    depositPanel.querySelector(".totalInventory").textContent = totalInventory;
  }

  if (e.target.closest(".depositForm")) {
    e.preventDefault();
    let span = e.target.closest(".span");
    const amount = Number(li.querySelector(".depositAmount").value.trim());
    if (!amount || amount <= 0) {
      return;
    } else if (amount > totalInventory || totalInventory - amount < 0) {
      span.textContent = "this amouint is more than your inventory";
    } else {
      box.Inventory += amount;
      totalInventory = totalInventory - amount;
      let transaction = { amount: 0, source: "charge" };
      transaction.amount = amount;
      transaction.source = `box${boxName}`;
      withdrawals.push(transaction);
      transactions.withdrawals = withdrawals;
      saveBoxes();

      li.querySelector(".inventory").textContent = box.Inventory;
      closeAll();
    }
  }

  // HARVEST
  if (e.target.classList.contains("harvestBtn")) {
    closeAll();
    harvestPanel.classList.add("active");
    harvestPanel.querySelector(".totalInventory").textContent = totalInventory;
  }

  if (e.target.closest(".harvestForm")) {
    e.preventDefault();
    let span = e.target.closest(".span");
    const amount = Number(li.querySelector(".harvestAmount").value);
    if (!amount || amount <= 0) {
      return;
    } else if (amount > box.Inventory) {
      span.textContent = "this amouint is more than your inventory";
    } else {
      box.Inventory -= amount;
      totalInventory += amount;
      let transaction = { amount: 0, source: "charge" };
      transaction.amount = amount;
      transaction.source = `box${boxName}`;
      deposits.push(transaction);
      transactions.deposits = deposits;

      saveBoxes();

      li.querySelector(".inventory").textContent = box.Inventory;
      closeAll();
    }
  }
});
