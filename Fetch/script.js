let btn  = document.getElementById("btn");
let data = document.getElementById("data");
btn.addEventListener("click", async function () {
    let response = await fetch("https://jsonplaceholder.typicode.com/users");
    let users = await response.json();
    users.forEach(function(user){
        data.innerHTML += `<p>${user.name}</p>`
    })
})