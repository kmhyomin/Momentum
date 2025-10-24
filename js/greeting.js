const logInFrom = document.querySelector("#logInFrom");
const logInInput = document.querySelector("#logInFrom input");
const greeting = document.querySelector("#greeting");

const greetings = [
  "Hello,",
  "How are you?",
  "Nice to meet you!",
  "Have a great day!",
  "Take care,",
];
const greetingsNum = greetings[Math.floor(Math.random() * greetings.length)];
// BEGAIN ====================================================

const HIDDENCLASSNAME = "hidden";
const USERNAMEKEY = "userName"; //key

function onLoginSubmit(event) {
  event.preventDefault();
  const username = logInInput.value;
  localStorage.setItem(USERNAMEKEY, username);
  paintGreetings(username);
}
function paintGreetings(username) {
  greeting.innerHTML = `${greetingsNum} ${username}`;
  logInFrom.classList.add(HIDDENCLASSNAME);
  greeting.classList.remove(HIDDENCLASSNAME);
}

const saveUserName = localStorage.getItem(USERNAMEKEY);

if (saveUserName === null) {
  logInFrom.classList.remove(HIDDENCLASSNAME);
  logInFrom.addEventListener("submit", onLoginSubmit);
} else {
  paintGreetings(saveUserName);
}
