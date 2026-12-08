const btn = document.querySelector("button");
const usernameInp = document.getElementById("username");
const passwordInp = document.getElementById("password");
btn.addEventListener("click", () => {
  const username = usernameInp.value.trim();
  const password = passwordInp.value.trim();
  const isValidUsername = validation(username);
  const isvalidPassword = validation(password);

  if (!isValidUsername && !isvalidPassword) {
    alert("fill both fields");
  } else if (!isValidUsername) {
    alert("fill username fields");
  } else if (!isvalidPassword) {
    alert("fill password fields");
  }else{const info = { username, password };
    localStorage.setItem("admin", JSON.stringify(info));
    let array = []
    localStorage.setItem("users" , array)
    window.location.href = `../userLogin.html`;
  }

  }

  
);
const validation = (input) => {
  return input !== "";
};
