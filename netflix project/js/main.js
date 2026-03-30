
    // function openAns() {
    //     var answerDiv = document.getElementById("answ-1, answ-2, answ-3, answ-4, answ-5, answ-6");
    //     if (answerDiv.style.display === "none") {
    //         answerDiv.style.display = "block";
    //     } else {
    //         answerDiv.style.display = "none";
    //     }
    // }


    function openAns(answerId) {
        var answerDiv = document.getElementById(answerId);
        if (answerDiv.style.display === "block") {
            answerDiv.style.display = "none";
            
        } else {
            answerDiv.style.display = "block";
            // console.log(answerId)
         
        }
    }

let itag = document.querySelectorAll('.ques1>i')
    itag.style.transform = 'rotate(45deg)'
    itag.style.cursor= 'not-allowed'

