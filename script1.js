function validate(e) {
    e.preventDefault();
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const age = document.getElementById("age").value
    const messagebox = document.getElementById("message");
    let message = "";
    if (email === "") {
        message = "Email is required. ";
    }
    else if (password === "") {
        message = "Password is required. ";
    }
    else if (age === "") {
        message = "Age is required. ";
    }
    else {
        message = "Form submitted successfully!";
    }
    messagebox.textContent = message;

}
document.getElementById("loginForm").onsubmit = validate
document.getElementById("email").oninput = () => validate({ preventDefault: () => { } })
document.getElementById("password").oninput = () => validate({ preventDefault: () => { } })
document.getElementById("age").oninput = () => validate({ preventDefault: () => { } })