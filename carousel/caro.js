let slider = document.querySelector('.slider')
let prevBtn = document.querySelector('.first')
let nextBtn = document.querySelector('.second')
let index = 0
let nav = document.querySelector('.nav')

setInterval(()=>{
    if (index < 4){
        index++
    }else{
        index = 0
    }
    slider.style.transform = 'translate(' + (index) * -20 +'%)'
    document.querySelector('.active').classList.remove('active')
    nav.children[index].classList.add('active')

}, 3000)
document.querySelectorAll('.btn').forEach(function (indicator,ind){
   indicator.addEventListener('click', ()=>{
    index = ind
    slider.style.transform = 'translate(' + (index) * -20 +'%)'
    document.querySelector('.nav>.active').classList.remove('active')
    indicator.classList.add('active')
    })
});

nextBtn.addEventListener('click', ()=>{
    if (index < 4){
        index++
    }else if(index === 4){
        index = 0
    }
    slider.style.transform = 'translate(' + (index) * -20 +'%)'
    document.querySelector('.active').classList.remove('active')
    nav.children[index].classList.add('active')

})
prevBtn.addEventListener('click', ()=>{
    if (index > 0){
        index--
    }else if(index === 0){
        index = 4
    }
     document.querySelector('.active').classList.remove('active')
    nav.children[index].classList.add('active')
    slider.style.transform = 'translate(' + (index) * -20 +'%)'

})
