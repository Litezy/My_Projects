// const users = [
//   {
//     id: 1,
//     username: "mike1",
//     email: "mike@gmail.com",
//     phone: "080807070707",
//   },
//   {
//     id: 2,
//     username: "mike2",
//     email: "mike@gmail.com",
//     phone: "080807070707",
//   },
//   {
//     id: 3,
//     username: "mike3",
//     email: "mike@gmail.com",
//     phone: "080807070707",
//   },
//   {
//     id: 4,
//     username: "mike4",
//     email: "mike@gmail.com",
//     phone: "080807070707",
//   },
// ];
// let container = document.querySelector(".container");

// function runusers(users) {
//   let output = "";
//   users.map((item) => {
//     return (output += `<div class="output">
//     <div>
//     <div>${item.username}</div>
//     <div>${item.email}</div>
//     <div>${item.phone}</div>
//     </div>

//     <div>
//     <button id="${item.id}" onclick={deleteUser(event)} class="delete">delete</button>
//     </div>
//     </div>`);
//   });
//   container.innerHTML = output;
// }
// runusers(users)

// function deleteUser(event) {
//   let id = event.target.id;
//   const findIndex = users.findIndex((element) => element.id === parseInt(id));
//   users.splice(findIndex, 1);
//   runusers(users);
// }
// document.querySelector(".form").addEventListener("submit", (event) => {
//   event.preventDefault();
//   const username = event.target.username.value;
//   const email = event.target.email.value;
//   const phone = event.target.phone.value;
//   const date = new Date()
//   const unique = date.getTime()
//    const newUser = {
//     id: unique,
//     username: username,
//     email: email,
//     phone: phone
//   };

//   users.push(newUser)
//   runusers(users)
//   event.target.username.value = ""
//   event.target.email.value = ""
//   event.target.phone.value = ""

// })

// let input2 = document.querySelector("#input2");
// let input = document.querySelector("#input");
// let p = document.querySelector(".pee");
// let submit = document.querySelector("#input1");
// let guessNum = document.querySelector(".guesses");
// let guess = document.querySelector('.guess')
// let numOfGuess = 0;
// let maxGuess = 3;
// let duration =0
// let formP = document.querySelector(".form-p");
// let random = Math.floor(Math.random() * 10) + 1;

// let gues = `${numOfGuess}/${maxGuess}`
// guessNum.innerHTML = `Number of times Guessed:` + gues


// let form = document.querySelector('form').addEventListener
// ('submit', timer)

// function timer(e){
//   e.preventDefault()
//   if (!isNaN(input.value) && input.value > 0) {
//     let starter = setInterval(timerFunction, 50);
//     if(duration === 10){
//       clearInterval(starter);
//       submit.disabled = false;
//       submit.style.backgroundColor = "rgb(2, 52, 109)";
//      }
//      else{
//        duration++
//        guess.innerHTML = random
   
//      }
//   }
//   else{
//     p.innerHTML = `Pls input a valid number`
//     input.style.border = 'red'
//     setTimeout(()=>{
//       p.innerHTML = '';
//       input.style.border = '';
//     }, 2000)
//   }

// }
// timer()


 
  


    












let secondTog = document.querySelector("#second-tog");
let tog = document.querySelector("#first-tog");
tog.addEventListener("click", function (e) {
  e.preventDefault();
  document.body.classList.toggle("dark-theme");
  secondTog.style.visibility = "visible";
  tog.style.visibility = "hidden";
});
secondTog.addEventListener("click", (e) => {
  e.preventDefault();
  document.body.classList.toggle("dark-theme");
  secondTog.style.visibility = "hidden";
  tog.style.visibility = "visible";
});
