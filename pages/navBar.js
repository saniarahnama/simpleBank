
const params = new URLSearchParams(window.location.search);
const username = params.get("username");
window.currentUser = username;
console.log(username);

const links = document.querySelectorAll("a");
const content = document.getElementById("app-content");

const routes = {profile:{html: `./profile.html` , js: `./profile.js`} ,
boxes:{html: `./boxes.html` , js: "./boxes.js"},
transactions:{html: `./transactions.html` , js: `./transactions.js`},
makeTransaction: {html: `./makeTransaction.html` , js: `./makeTransaction.js`} }

links.forEach((a) => {
  a.addEventListener("click", (e) => {
    e.preventDefault();
    const page = a.dataset.page;
    loading(page);
  });
});

async function loading(page) {
  const route = routes[page]
  const res = await fetch(route.html);
  content.innerHTML =await res.text();
  loadScript(route.js);
}

function loadScript(src) {
  
  const oldScript = document.querySelector(`script[src="${src}"]`);
  if (oldScript) oldScript.remove();

  
  const script = document.createElement("script");
  script.src = src;
  script.type = "module"; 
  document.body.appendChild(script);
}

loading("profile");
