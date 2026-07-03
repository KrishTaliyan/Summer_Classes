// function addTodo() {

//     let t = document.getElementById("title").value;
//     let d = document.getElementById("desc").value;

//     if (t === "" || d === "") {
//         alert("Please fill all fields");
//         return;
//     }

//     let todo = document.createElement("div");
//     todo.className = "todo";

//     todo.innerHTML = `
//         <h3>${t}</h3>
//         <p>${d}</p>
//         <button class="delete-btn" onclick="deleteTodo(this)">Delete</button>
//     `;

//     document.getElementById("list").appendChild(todo);

//     document.getElementById("title").value = "";
//     document.getElementById("desc").value = "";
// }

// function deleteTodo(button) {
//     button.parentElement.remove();
// }

// console.log('1');
// Promise.resolve().then(() =>console.log('9'));
// console.log('2');
// setTimeout(()=>console.log('3'),3000);
// console.log('4');
// setTimeout(()=>console.log('5'),1000);
// Promise.resolve().then(()=>console.log('8'));
// console.log('6');
// setTimeout(()=>console.log('7'),2000);


//Callback hell

// function one(callback){
//     console.log("1");
//     callback();
// }

// function two(callback){
//     console.log("2");
//     callback();
// }

// function three(callback){
//     console.log("3");
//     callback();
// }

// function four(callback){
//     console.log("4");
//     callback();
// }

// function five(callback){
//     console.log("5");
//     callback();
// }

// function six(callback){
//     console.log("6");
//     callback();
// }

// function seven(callback){
//     console.log("7");
//     callback();
// }

// function eight(callback){
//     console.log("8");
//     callback();
// }

// function nine(callback){
//     console.log("9");
//     callback();
// }

// function ten(){
//     console.log("10");
// }

// one(function () {
//     two(function () {
//         three(function () {
//             four(function () {
//                 five(function () {
//                     six(function () {
//                         seven(function () {
//                             eight(function () {
//                                 nine(function () {
//                                     ten();
//                                 });
//                             });
//                         });
//                     });
//                 });
//             });
//         });
//     });
// });

function getOrderDetails() {
    console.log("Getting Order Details...");

    setTimeout(() => {
        console.log("Order Details Loaded");
    }, 3000);
}

function getProducts() {
    return new Promise((resolve, reject) => {
        let success = true;

        setTimeout(() => {
            if (success) {
                resolve("Products Loaded");
            } else {
                reject("Products Loading Failed");
            }
        }, 2000);
    });
}

function getCategories() {
    return new Promise((resolve, reject) => {
        let success = true;

        setTimeout(() => {
            if (success) {
                resolve("Categories Loaded");
            } else {
                reject("Categories Loading Failed");
            }
        }, 1500);
    });
}

function getOffers() {
    return new Promise((resolve, reject) => {
        let success = true;

        setTimeout(() => {
            if (success) {
                resolve("Offers Loaded");
            } else {
                reject("Offers Loading Failed");
            }
        }, 1000);
    });
}

function getPaymentMethods() {
    return new Promise((resolve, reject) => {
        let success = true;

        setTimeout(() => {
            if (success) {
                resolve("Payment Methods Loaded");
            } else {
                reject("Payment Methods Loading Failed");
            }
        }, 2500);
    });
}


getOrderDetails();

getProducts()
    .then((message) => {
        console.log(message);
        return getCategories();
    })
    .then((message) => {
        console.log(message);
        return getOffers();
    })
    .then((message) => {
        console.log(message);
        return getPaymentMethods();
    })
    .then((message) => {
        console.log(message);
        console.log("All Data Loaded Successfully");
    })
    .catch((error) => {
        console.log(error);
    });


// Promise.all() -->> All must succeed.
// Promise.allSettled()	-->> Wait for everyone (success or failure).
// Promise.race() -->> First to finish wins (success or failure).
// Promise.any() -->> First successful one wins.


function one() {
    return Promise.resolve(console.log("1"));
}

function two() {
    return Promise.resolve(console.log("2"));
}

function three() {
    return Promise.resolve(console.log("3"));
}

function four() {
    return Promise.resolve(console.log("4"));
}

function five() {
    return Promise.resolve(console.log("5"));
}

function six() {
    return Promise.resolve(console.log("6"));
}

function seven() {
    return Promise.resolve(console.log("7"));
}

function eight() {
    return Promise.resolve(console.log("8"));
}

function nine() {
    return Promise.resolve(console.log("9"));
}

function ten() {
    console.log("10");
}

one()
    .then(two)
    .then(three)
    .then(four)
    .then(five)
    .then(six)
    .then(seven)
    .then(eight)
    .then(nine)
    .then(ten);


async function loadUser(){
    await login();
    await fetchData();
    await getOrders();
    await getOrderDetails();
    console.log("9. All data Loaded");
}
loadUser().catch((error) =>{
    console.log(error);
});