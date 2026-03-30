let arr = [
  {
    id: 1,
    username: "john1",
    email: "john1@email.com",
    tel: "0902323338878",
  },
  {
    id: 2,
    username: "john2",
    email: "john2@email.com",
    tel: "0902323338878",
  },
  {
    id: 3,
    username: "john3",
    email: "john3@email.com",
    tel: "0902323338878",
  },
  {
    id: 4,
    username: "john4",
    email: "john1@email.com",
    tel: "0902323338878",
  },
];
let container = document.querySelector(".container");
function runUsers(){
    let output ='';
    arr.map((item)=>{
        return (output += `<div class="output">
        <div>
        <div>${item.username}</div>
        <div>${item.email}</div>
        <div>${item.tel}</div>
        </div>
        <div>
        <button id="${item.id}" class="delete" onclick={deleteFunc(event)}>delete</button>
        </div>
        </div>`)
    })
    container.innerHTML = output
}
runUsers()

function deleteFunc(event){
    let id = event.target.id
    let findIdUser = arr.findIndex((element) => element.id === parseInt(id));
    arr.splice(findIdUser, 1)
 runUsers();
}
document.querySelector('.form').addEventListener('submit', (event)=>{
event.preventDefault()
let username = event.target.username.value
let email = event.target.email.value
let tel = event.target.tel.value
let id = new Date()
let newUserId = id.getTime()

const newuser ={
    id : newUserId,
    username: username,
    email: email,
    tel: tel
   
}
arr.push(newuser)
runUsers()
event.target.username.value = '';
event.target.email.value = '';
event.target.tel.value = '';
console.log(newuser.id)
})
