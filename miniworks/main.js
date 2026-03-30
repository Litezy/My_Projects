let nameInput = document.querySelector('#username')
let p = document.querySelector('.pee')
let email = document.querySelector('#email')
let  btn = document.querySelector('#btn')
// btn.diasbled = false
let contain = document.querySelector('.contain')
let sec = document.querySelector('.sec-p')



nameInput.addEventListener('input',change)
email.addEventListener('input', change)

function change(){
    if(nameInput.value !== '' && email.value.includes ('@') && email.value.includes('.com')){
        // btn.diasbled = false
        btn.style.backgroundColor = 'blue'
        btn.style.cursor = 'pointer'
        btn.style.color = 'white'
        btn.style.border = 'none'
    }
    else{
        // btn.style.backgroundColor = 'grey'
        btn.style.color = 'black'
        btn.diasbled = true;
        
    }
}

btn.addEventListener('click', (e)=>{
    e.preventDefault()
    if (nameInput.value && email.value) {
    contain.style.visibility = 'visible'
    sec.innerHTML = `Hello ${nameInput.value} your email is ${email.value} `
    setTimeout(()=>{
    contain.style.visibility  = 'hidden';
    sec.innerHTML = '';
    btn.style.backgroundColor = 'white'
    nameInput.value = '';
    email.value = '';
    btn.style.color = 'grey';
    btn.style.cursor = 'not-allowed'
    btn.style.border = '1px solid #000'
    }, 5000)
    }
    btn.diasbled = true;
    })








