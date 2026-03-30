var arr = [
  './assets/images/2nd.jpg',
  './assets/images/3rd.jpg',
  './assets/images/4th.jpg',
];

var pee = document.querySelector(".pee");
let img = document.querySelector(".img");
var body = (document.body.style.backgroundColor = "aliceblue");

img.style.height = "20rem";
// img.style.width = '40vw'/

// setTimeout(changeImage, 3000)
var xena = 0;
var mena = 0;
var up = 0;
var down = 5;
var start = setInterval(function () {
  if (xena === 20) {
    clearInterval(start);
  } else {
    xena++;
    img.src = arr[mena];
  }
  if (mena === arr.length - 1) {
    mena = 0;
  } else {
    mena++;
  }
  pee.innerHTML = `${up + 1}/${down}`;
  console.log(up);
  if (up === arr.length - 1) {
    up = 0;
  } else {
    up++;
  }
}, 3000);
