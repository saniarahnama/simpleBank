//INITIAL SETUP

const ul = document.querySelector(".ul");
const template = document.querySelector("template");

//load users
const loadusers = () => {
  ul.innerHTML = "";
  const users = JSON.parse(localStorage.getItem("users"));

  // const usersUsername = users.split(",");

  users.map((username) => {
    const user = localStorage.getItem("user_" + username);
   
    const userBox = document.importNode(template.content, true);
    userBox.querySelector(".userName").textContent = username;
    userBox.querySelector(".amount").textContent = user.inventory || 0;
    userBox.querySelector(".delete").addEventListener("click", (e) => {
      const li = e.target.closest("li");
      li.remove();
      onDelete(username);
    });
    ul.append(userBox);
  });
};

loadusers();

const onDelete = (userName) => {
  localStorage.removeItem("user_" + userName);
  let users = JSON.parse(localStorage.getItem("users"));
  
  users = users.filter((u) => u !== userName);
  
  localStorage.setItem("users", JSON.stringify(users));
};
