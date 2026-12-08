const signUpbutton = document.getElementById("signUp");
const signInbutton = document.getElementById("signIn");
const signInform = document.getElementById("signInform");
const signUpform = document.getElementById("signUpform");
const signInSubmit = signInform.querySelector("button");
const signUpSubmit = signUpform.querySelector("button");
const divSignIn = document.getElementById("divSignIn");
const divSignUp = document.getElementById("divSignUp");

const admin = JSON.parse(localStorage.getItem("admin"));
if (!admin) {
  window.location.href = `./pages/setAdmin.html`;
} else {
  signUpbutton.addEventListener("click", () => {
    divSignUp.classList.remove("hidden");
    divSignIn.classList.add("hidden");
  });
  signInbutton.addEventListener("click", () => {
    divSignIn.classList.remove("hidden");
    divSignUp.classList.add("hidden");
  });

  function signInValidation() {
    let isValid = true;
    const inputs = signInform.querySelectorAll("input");
    inputs.forEach((input) => {
      const errorSpan = input.nextElementSibling;
      errorSpan.textContent = "";
      if (input.value.trim() === "") {
        errorSpan.textContent = "required";
        isValid = false;
      }
    });
    return isValid;
  }

  signInform.addEventListener("submit", (e) => {
    e.preventDefault();
    if (signInValidation()) {
      const username = signInform
        .querySelector("#userName")
        .value.trim()
        .toLowerCase();
      const password = signInform.querySelector("#passWord").value.trim();

      const stored = localStorage.getItem("user_" + username);

      if (admin.password == password && admin.username == username) {
        window.location.href = `./pages/admin.html`;
      } else {
        if (!stored) {
          alert("user not found");
          return;
        }
        const user = JSON.parse(stored);
        if (user.password === password) {
          window.location.href = `./pages/navBar.html?username=${username}`;
        } else {
          alert("wrong password");
        }
      }
    }
  });

  //get list user's username in localStorage
  const usersinlocalStorage = localStorage.getItem("users");
  let usersIds = [...usersinlocalStorage];

  // sign up

  const regex = {
    name: /^[A-Za-zآ-ی]+(?: [A-Za-zآ-ی]+)*$/,
    email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    phone: /^09\d{9}$/,
    username: /^[a-zA-Z0-9_]{6,16}$/,
    password:
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
  };

  function validateInput(id) {
    const input = signUpform.querySelector(`#${id}`);
    const errorSpan = input.nextElementSibling;
    const value = input.value.trim();
    errorSpan.textContent = "";

    if (value === "") {
      errorSpan.textContent = "Required";
      return false;
    }
    if (input.id == "firstName") {
      if (!regex.name.test(value)) {
        errorSpan.textContent = " Invalid first name";
        return false;
      }
    }

    if (input.id == "lastName") {
      if (!regex.name.test(value)) {
        errorSpan.textContent = "Invalid last name";
        return false;
      }
    }
    if (input.id == "email") {
      if (!regex.email.test(value)) {
        errorSpan.textContent = "Invalid email";
        return false;
      }
    }
    if (input.id == "phone") {
      if (!regex.phone.test(value)) {
        errorSpan.textContent = "Invalid phone";
        return false;
      }
    }
    if (input.id == "username") {
      if (!regex.username.test(value)) {
        errorSpan.textContent =
          "Username must be 6–16 characters (letters/numbers/_)";
        return false;
      }
    }

    if (input.id == "password") {
      if (!regex.password.test(value)) {
        errorSpan.textContent =
          "Weak password (use upper/lowercase, number, special)";
        return false;
      }
    }
    if (input.id == "rePassword") {
      const password = signUpform.querySelector("#password").value;
      if (value != password) {
        errorSpan.textContent = " Passwords don't match";
        return false;
      }
    }
    return true;
  }

  function validateAllInputs() {
    let formIsValid = true;
    const signUpInputs = signUpform.querySelectorAll("input");
    signUpInputs.forEach((input) => {
      const result = validateInput(input.id);
      if (!result) formIsValid = false;
    });
    return formIsValid;
  }

  signUpform.addEventListener("submit", (e) => {
    e.preventDefault();

    if (validateAllInputs()) {
      const userName = signUpform
        .querySelector("#username")
        .value.trim()
        .toLowerCase();
      const userData = {
        firstName: signUpform.querySelector("#firstName").value.trim(),
        lastName: signUpform.querySelector("#lastName").value.trim(),
        email: signUpform.querySelector("#email").value.trim(),
        phone: signUpform.querySelector("#phone").value.trim(),
        username: signUpform.querySelector("#username").value.trim(),
        password: signUpform.querySelector("#password").value.trim(),
        inventory: 0,
        boxes: {},
        transactions: { deposits: [], withdrawals: [] },
      };

      localStorage.setItem("user_" + userName, JSON.stringify(userData));
      usersIds.push(userName);
      console.log(usersIds.toString());
      localStorage.setItem("users", JSON.stringify(usersIds));

      alert(" Done!");
      signUpform.reset();
      signUpform
        .querySelectorAll(".span")
        .forEach((span) => (span.textContent = ""));
    }
  });
}
