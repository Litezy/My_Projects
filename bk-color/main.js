
let colors = ['#FF6633', '#FFB399', '#FF33FF', '#FFFF99', '#00B3E6', 
'#E6B333', '#3366E6', '#999966', '#99FF99', '#B34D4D',
'#80B300', '#809900', '#E6B3B3', '#6680B3', '#66991A', ]
let slider = document.querySelector('.slider')
let container = document.querySelector('.container')
let prevBtn = document.querySelector('.prev')
let nextBtn = document.querySelector('.next')
let index = 0
let parents = document.querySelector('.nav')

// setInterval(()=>{
//     if(index < 4){
//         index++
//     }else{
//         index = 0
//     }
//     document.querySelector('.nav>.btn.active').classList.remove('active')
//     parents.children[index].classList.add('active')
//     slider.style.transform = 'translate(' + (index) * -20 +'%)'
// },3000)
let bot =document.querySelectorAll('.btn').forEach(function(button,ind){
button.addEventListener('click', ()=>{
    index = ind
   document.querySelector('.nav>.btn.active').classList.remove('active')
    button.classList.add('active')
    slider.style.transform = 'translate(' + (ind) * -20 +'%)'
})
})

let prev = document.querySelector('.prev')
let next = document.querySelector('.next')

prev.addEventListener('click',()=>{
    if(index > 0){
        index--
    }else{
        index = 4
    }
    document.querySelector('.nav>.btn.active').classList.remove('active')
    parents.children[index].classList.add('active')
    slider.style.transform = 'translate(' + (index) * -20 +'%)'
})
next.addEventListener('click',()=>{
    if(index < 4){
        index++
    }else{
        index = 0
    }
    document.querySelector('.nav>.btn.active').classList.remove('active')
    parents.children[index].classList.add('active')
    slider.style.transform = 'translate(' + (index) * -20 +'%)'
})













// prevBtn.addEventListener('click',()=>{
//    if(index <= 0){
//     index = colors.length-1
//     container.style.backgroundColor = colors[index]
//    }else{
//     index--
//     container.style.backgroundColor = colors[index]
//    }
// })
//    nextBtn.addEventListener('click', ()=>{
//     if(index >= colors.length-1){
//         index = 0
//         container.style.backgroundColor = colors[index]
//     }    
//     else{
//         index++
//         container.style.backgroundColor = colors[index]
//     }
//     })
   
  
