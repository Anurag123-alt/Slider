
  
let left = document.getElementById('left')
let right = document.getElementById('right')

let boxes = document.querySelectorAll('.box')
let dotes = document.querySelectorAll('.dot')






right.addEventListener('click', () => {


  leftangle();


})


left.addEventListener('click', () => {
  rightangle();


})


let count = 0;

dotes.forEach((dot, index) => {
  dotes[0].style.background = "#3b0aa4ff"

  dot.addEventListener('click', () => {

    count = index

    dot_fill();



  })

})




function leftangle() {

  if (count < boxes.length - 1) {

    count++
    dot_fill()


  }

}






function rightangle() {

  if (count > 0) {

    count--

    dot_fill();

  }

}




function dot_fill() {

  boxes.forEach((box) => {


    box.style.transform = `translateX(${-(count * box.offsetWidth)}px)`



  })


  dotes.forEach((dot, index) => {


    dot.style.background = "transparent"

    dot.style.transform = `scale(1)`

  })

  dotes[count].style.background = "#3b0aa4ff"
  dotes[count].style.transform = `scale(1.3)`











}




// setInterval(() => {


//   if (count < boxes.length - 1) {

//     count++

//     dot_fill()


//   }

//   else {

//     setInterval(() => {




//       if (count > 0) {

//         count--

//         dot_fill();

//       }
   
      

//     }, 2000);
//   }

// }, 2000);