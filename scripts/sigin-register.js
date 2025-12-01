const signinBtn = document.getElementById("js-signin");
const registerBtn = document.getElementById("js-register");
const nameInput = document.getElementById("js-name");
const buttonEl = document.getElementById("js-button");

signinBtn.addEventListener("click", () => {
    nameInput.classList.remove("display-name-row")
    signinBtn.classList.add("active");
    registerBtn.classList.remove("active");
    buttonEl.innerText = 'Sign In';
});

registerBtn.addEventListener("click", () => {
    nameInput.classList.add("display-name-row");
    registerBtn.classList.add("active");
    signinBtn.classList.remove("active");
    buttonEl.innerText = 'Create Account';
});