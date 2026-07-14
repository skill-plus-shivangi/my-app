let nameInput = document.getElementById("nameInput");
let emailInput = document.getElementById("emailInput");

nameInput.addEventListener("change", function () {
    let name = document.getElementById("name");

    name.innerText = nameInput.value; 
});

emailInput.addEventListener("change", function () {
    let email = document.getElementById("email");

    email.innerText = emailInput.value; 
});