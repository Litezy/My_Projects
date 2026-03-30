let colors = ["#752913", "#ffec31", "#bb2124", "#ff3b94"];
let container = document.querySelector(".carousel");
let slider = document.querySelector(".slider");
let prevBtn = document.querySelector("#left");
let sectionText = document.querySelector("section>h1");
let nextBtn = document.querySelector("#right");
let index = 0;
sectionText.style.color = "white";
container.style.backgroundColor = colors[0];
setInterval(() => {
  if (index < 3) {
    index++;
    container.style.backgroundColor = colors[index];
    sectionText.style.color = "white";
  } else {
    index = 0;
  }
  container.style.backgroundColor = colors[index];
  document.querySelector(".nav>ul>.active").classList.remove("active");
  eachSlide.children[index].classList.add("active");
  slider.style.transform = "translate(" + index * -25 + "%)";
}, 3000);
let eachSlide = document.querySelector("ul");
document.querySelectorAll("li").forEach(function (indicator, ind) {
  indicator.addEventListener("click", function () {
    index = ind;
    slider.style.transform = "translate(" + ind * -25 + "%)";
    document.querySelector(".nav>ul>.active").classList.remove("active");
    indicator.classList.add("active");
  });
});

prevBtn.addEventListener("click", () => {
  if (index > 0) {
    index--;
  } else {
    index = 0;
  }
  document.querySelector(".nav>ul>.active").classList.remove("active");
  eachSlide.children[index].classList.add("active");
  slider.style.transform = "translate(" + index * -25 + "%)";
});
nextBtn.addEventListener("click", () => {
  if (index < 3) {
    index++;
  } else {
    index = 3;
  }
  document.querySelector(".nav>ul>.active").classList.remove("active");
  eachSlide.children[index].classList.add("active");
  slider.style.transform = "translate(" + index * -25 + "%)";
});

let output = document.querySelector(".time");
let todayTime = new Date();
// let month = todayTime.getMonth() +1;
// let day = todayTime.getDate();
// let year = todayTime.getFullYear();
// let current_date = `${day}/${month}/${year}`

// output.innerHTML = current_date

let hrs = todayTime.getHours();
let mins = todayTime.getMinutes();
let scs = todayTime.getSeconds();
let current_time = `${hrs}:${mins}:${scs}s`;
output.innerHTML = current_time;
