// UI animation logic
var x = document.getElementById("login");
var y = document.getElementById("register");
var z = document.getElementById("btn");
var toggleBtns = document.querySelectorAll('.toggle-btn');

function register() {
    x.style.left = "400px";
    y.style.left = "30px";
    y.style.position = "relative";
    y.style.top = "0";
    x.style.position = "absolute";
    z.style.left = "50%";
    
    toggleBtns[0].style.color = "#64748b";
    toggleBtns[1].style.color = "#4f46e5";
}

function login() {
    x.style.left = "30px";
    y.style.left = "450px";
    y.style.position = "absolute";
    x.style.position = "relative";
    z.style.left = "5px";

    toggleBtns[0].style.color = "#4f46e5";
    toggleBtns[1].style.color = "#64748b";
}

login();


// Backend Logic (No alerts & session storage)

// Sign up function
function submitRegister() {
    const nameInput = document.querySelector('#register input[type="text"]');
    const emailInput = document.querySelector('#register input[type="email"]');
    const passInput = document.querySelector('#register input[type="password"]');

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passInput.value.trim();
    
    if(name === "" || email === "" || password === "") {
        alert("Please fill all details"); 
        return;
    }

    localStorage.setItem('storedName', name);
    localStorage.setItem('storedEmail', email);
    localStorage.setItem('storedPass', password);

    nameInput.value = "";
    emailInput.value = "";
    passInput.value = "";

    login();
}

// Login function
function submitLogin() {
    const emailInput = document.querySelector('#login input[type="email"]').value.trim();
    const passInput = document.querySelector('#login input[type="password"]').value.trim();

    const storedEmail = localStorage.getItem('storedEmail');
    const storedPass = localStorage.getItem('storedPass');

    if (!storedEmail || !storedPass) {
        alert("Account not found. Please Sign Up.");
        return;
    }

    if(emailInput === storedEmail && passInput === storedPass) {
       sessionStorage.setItem('isLoggedIn', 'true'); 
        
        window.location.href = "index.html"; 
    } else {
        alert("Wrong Email or Password!");
    }
}
