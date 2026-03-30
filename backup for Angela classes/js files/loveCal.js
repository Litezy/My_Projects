var female = prompt('what is your name?')
var male = prompt('what is your name also?')
var connect = `Hello, ${female} and ${male}`
var n = Math.random()
 n = n*100
 n = Math.floor(n)+1
if (n > 85){
    window.alert(`${connect} your love score is ${n}% You really love each other, i think you both should marry`)  
} 
else if(n < 85 && n > 74){
 alert(`${connect} your love score is ${n}%, You're almost there!`)
}
else if(n <75 && n > 55){
    alert(`${connect} your love score is ${n}%, Their is a great chance you both can work things out to love each other better`)
} 
else if(n <55 && n >35){
    alert(`${connect} your love score is ${n}%, Is this playing? what type of playing is this?`)
}
else{
    alert(`${connect} your love score is ${n}%, I dont think this union can work`)
}
