const params = new URLSearchParams(window.location.search);
const username = window.currentUser;
console.log(username)
let user = JSON.parse(localStorage.getItem("user_" + username));
const changePassword = document.querySelector("a");
const box = document.querySelector("form");
const divPassword = document.getElementById("passwordBox");

const regex = {
  password:
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
};

changePassword.addEventListener("click", (e) => {
  e.preventDefault();
  divPassword.classList.add("active");
  divPassword.classList.remove("hidden");
});
const button = document.querySelector("button");
let debounceTimer;
const Inputes = document.querySelectorAll("input");
Inputes.forEach((input) => {
  input.addEventListener("input", () => {
    clearTimeout(debounceTimer);

    debounceTimer = setTimeout(() => {
      validateInput(input.id);
    }, 800);
  });
});

function validateInput(id) {
  const input = document.querySelector(`#${id}`);
  const errorSpan = input.nextElementSibling;
  const value = input.value.trim();
  errorSpan.textContent = "";

  if (value === "") {
    errorSpan.textContent = "Required";
    return false;
  }
  if (input.id == "password" && value != "") {
    if (!regex.password.test(input.value.trim())) {
      errorSpan.textContent =
        "Weak password (use upper/lowercase, number, special)";
      return false;
    }
  }
  if (input.id == "rePassword" && value != "") {
    const password = document.querySelector("#password").value;
    if (input.value != password) {
      errorSpan.textContent = " Passwords don't match";
      return false;
    }
  }
  return true;
}

function validateAllInputs() {
  let formIsValid = true;
  const Inputs = document.querySelectorAll("input");
  Inputs.forEach((input) => {
    const result = validateInput(input.id);
    if (!result) formIsValid = false;
  });
  button.disabled = !formIsValid;
  return formIsValid;
}

box.addEventListener("submit", (e) => {
  e.preventDefault();

  if (validateAllInputs()) {
    
    const userData = {
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      phone: user.phone,
      username: user.username,
      password: document.querySelector("#password").value.trim(),
      inventory: user.inventory,
      boxes: user.boxes,
      transactions: user.transactions,
      
    };

    localStorage.setItem("user_" + username, JSON.stringify(userData));

    alert(" Done!");
    box.reset();
    box.querySelectorAll(".span").forEach((span) => (span.textContent = ""));
    button.disabled = false;
  } else {
    button.disabled = true;
  }
});

function loadPage() {
  document.querySelector(".firsName ").textContent = user.firstName;
  document.querySelector(".lastName ").textContent = user.lastName;
  document.querySelector(".email ").textContent = user.email;
  document.querySelector(".phone ").textContent = user.phone;
  document.querySelector(".userName ").textContent = user.username;
}
loadPage();
// function changing() {
//     if(Validation()){

//     }

// }
