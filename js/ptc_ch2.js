const LoginForm = document.querySelector("#Login-Form");
const LoginInput = LoginForm.querySelector("input");
const greeting = document.querySelector("#greeting");
const clock = document.querySelector("h2#clock");

// const LoginButton = LoginForm.querySelector("button");

/*
function handleLoginButtonClick() {
    //  LoginInput.placeholder = "What the user is trying to!!!"
    const value = LoginInput.value;
    if (value === "") {
        alert("Please Input Value")
    } else if (value.length > 15) {
        alert("Please string length must be a number")
    }
}

LoginButton.addEventListener("click",handleLoginButtonClick);
*/

const HIDDEN_CLASSNAME = "hidden"
const GETUSERNAME = "username";

function LoginSubmit(event) {
    event.preventDefault();
    LoginForm.classList.add(HIDDEN_CLASSNAME);
    const username = LoginInput.value;
    localStorage.setItem("username", username)
    // console.log(event);
    paintGreeting(username);
    console.log(username);
}

const savedUsername = localStorage.getItem(GETUSERNAME);

function paintGreeting(savedUsername) {
    greeting.classList.remove(HIDDEN_CLASSNAME)
    greeting.innerText = `${"Select " + savedUsername}`
}

if (savedUsername === null) {
    LoginForm.classList.remove(HIDDEN_CLASSNAME)
    LoginForm.addEventListener("submit", LoginSubmit);
} else {
    paintGreeting(savedUsername);
}

function setclockText() {
    let nDate = new Date
    const nHour = String(nDate.getHours())
    const nMinute = String(nDate.getMinutes())
    const nSecond = String(nDate.getSeconds())
    clock.innerText = `${nHour.padStart(2,"0")}:${nMinute.padStart(2,"0")}:${nSecond.padStart(2,"0")}`

}

setInterval(setclockText,1000)
console.log(setclockText)