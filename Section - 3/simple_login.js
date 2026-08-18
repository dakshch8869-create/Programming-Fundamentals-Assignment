let username = "admin"
let password = "hello"

if (username === "admin" && password === "12345") {
    console.log("Login successfull");
} else if (username != "admin" && password != "12345") {
    console.log("Invalid username and password");
} else if (username != "admin") {
    console.log("Invalid username");
} else if (password != "12345") {
    console.log("Invalid password");
}

